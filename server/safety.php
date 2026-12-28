<?php
declare(strict_types=1);

// Shared reads are anonymous. Only the signed-in viewer sees their own vote.
function coordinate(mixed $value, int $min, int $max): float
{
    if (!is_numeric($value) || !is_finite((float)$value) || $value < $min || $value > $max) {
        fail('Choose a point in India.');
    }
    return round((float)$value, 4);
}

function priceArea(array $data): string
{
    $area = field($data['area'] ?? null, 'place', 32);
    if (!preg_match('/^[a-z0-9]{2}-[gqy][0-9]{1,18}$/D', $area)) fail('Choose a place from the list.');
    return $area;
}

function safetyFeed(int $viewer): never
{
    $lat = coordinate($_GET['lat'] ?? null, 6, 38);
    $lon = coordinate($_GET['lon'] ?? null, 67, 98);
    $now = time();
    $records = query('SELECT r.id,r.lat,r.lon,r.category,r.detail,r.posted,
        CASE WHEN r.user_id=? THEN 1 ELSE 0 END AS mine,
        SUM(CASE WHEN v.vote=1 THEN 1 ELSE 0 END) AS confirms,
        SUM(CASE WHEN v.vote=-1 THEN 1 ELSE 0 END) AS disputes,
        MAX(CASE WHEN v.user_id=? THEN v.vote ELSE 0 END) AS positive,
        MIN(CASE WHEN v.user_id=? THEN v.vote ELSE 0 END) AS negative
        FROM safety_reports r LEFT JOIN safety_votes v ON v.report_id=r.id
        WHERE r.lat BETWEEN ? AND ? AND r.lon BETWEEN ? AND ? AND r.posted>?
        GROUP BY r.id,r.lat,r.lon,r.category,r.detail,r.posted,r.user_id
        ORDER BY r.posted DESC,r.id DESC LIMIT 500',
        [$viewer,$viewer,$viewer,$lat-.24,$lat+.24,$lon-.3,$lon+.3,$now-60*86400]);
    $reports = [];
    foreach ($records as $row) {
        $km = 111.2 * hypot($lat-$row['lat'], ($lon-$row['lon'])*cos(deg2rad($lat)));
        if ($km > 25) continue;
        $up = (int)$row['confirms'];
        $down = (int)$row['disputes'];
        $age = ($now - (int)$row['posted']) / 86400;
        $score = $up - $down * 2 - (int)floor($age / 14);
        if (($down >= 2 && $down >= $up) || ($age >= 14 && $up <= $down)) continue;
        $reports[] = [
            'id'=>(int)$row['id'], 'lat'=>(float)$row['lat'], 'lon'=>(float)$row['lon'],
            'category'=>$row['category'], 'detail'=>$row['detail'], 'posted'=>(int)$row['posted'],
            'mine'=>(bool)$row['mine'], 'confirms'=>$up, 'disputes'=>$down,
            'vote'=>(int)$row['positive']+(int)$row['negative'], 'score'=>$score,
            'trusted'=>$score >= 2 && $up >= 2, 'km'=>round($km,1),
        ];
    }
    usort($reports, fn($a,$b)=>[$b['score'],$b['posted']] <=> [$a['score'],$a['posted']]);
    respond($reports);
}

function prices(string $area): never
{
    $result = [];
    $rows = query('SELECT item, amount FROM paid_prices WHERE area=? AND posted>? ORDER BY amount',
        [$area,time()-90*86400]);
    foreach ($rows as $r) $result[$r['item']][] = (float)$r['amount'];
    $summary = [];
    foreach ($result as $item=>$samples) {
        $n = count($samples);
        // Suppress individual amounts, and trim extremes for larger crowds.
        $trim = (int)floor($n / 5);
        $kept = array_slice($samples,$trim,$n-2*$trim);
        $summary[$item] = ['count'=>$n, 'average'=>$n < 3 ? null : round(array_sum($kept)/count($kept),2)];
    }
    respond((object)$summary);
}

function safetyWrite(string $path, string $method, array $data, int $uid): never
{
    if ($method==='POST' && $path==='/api/reports') {
        $lat=coordinate($data['lat'] ?? null,6,38);
        $lon=coordinate($data['lon'] ?? null,67,98);
        $category=field($data['category'] ?? null,'category',24);
        if (!in_array($category,['taxi','ticket','detour','guide','payment','other'],true)) fail('Choose a tactic.');
        $detail=field($data['detail'] ?? null,'report',360);
        if (mb_strlen($detail)<15 || preg_match('~(?:https?://|www[.]|@|(?:[0-9][ .-]*){7}|[<>])~iu',$detail)) {
            fail('Describe the tactic in at least 15 characters without contact details, links or markup.');
        }
        db()->beginTransaction();
        query('SELECT id FROM users WHERE id=? FOR UPDATE',[$uid]);
        $recent=query('SELECT detail FROM safety_reports WHERE user_id=? AND posted>?',[$uid,time()-86400])->fetchAll(PDO::FETCH_COLUMN);
        if (count($recent)>=5 || in_array($detail,$recent,true)) fail('Duplicate or daily report limit reached.',429);
        $id=insertId('INSERT INTO safety_reports(user_id,lat,lon,category,detail,posted) VALUES (?,?,?,?,?,?)',
            [$uid,$lat,$lon,$category,$detail,time()]);
        db()->commit();
        respond(['id'=>$id],201);
    }
    if (preg_match('~^/api/reports/([1-9][0-9]{0,17})$~D',$path,$m)) {
        $id=(int)$m[1];
        if ($method==='DELETE') {
            if (!query('DELETE FROM safety_reports WHERE id=? AND user_id=?',[$id,$uid])->rowCount()) fail('Report unavailable.',404);
            respond();
        }
        if ($method==='PUT') {
            $vote=$data['vote'] ?? null;
            if (!in_array($vote,[-1,0,1],true)) fail('Choose a valid vote.');
            db()->beginTransaction();
            $author=query('SELECT user_id FROM safety_reports WHERE id=? AND posted>? FOR UPDATE',[$id,time()-60*86400])->fetchColumn();
            if (!$author) fail('Report unavailable.',404);
            if ((int)$author===$uid) fail('You cannot verify your own report.',403);
            query('DELETE FROM safety_votes WHERE user_id=? AND report_id=?',[$uid,$id]);
            if ($vote) query('INSERT INTO safety_votes(report_id,user_id,vote) VALUES (?,?,?)',[$id,$uid,$vote]);
            db()->commit();
            respond();
        }
    }
    if ($path==='/api/prices' && $method==='PUT') {
        $area=priceArea($data);
        $item=field($data['item'] ?? null,'item',24);
        $limits=['cab'=>[2,500],'guide'=>[50,50000],'magnet'=>[1,5000],'keyring'=>[1,5000]];
        if (!isset($limits[$item])) fail('Choose a supported item.');
        $amount=$data['amount'] ?? null;
        if ((!is_float($amount) && !is_int($amount)) || $amount < $limits[$item][0] || $amount > $limits[$item][1]) {
            fail('Check the amount and unit for this price.');
        }
        db()->beginTransaction();
        query('SELECT id FROM users WHERE id=? FOR UPDATE',[$uid]);
        if ((int)query('SELECT COUNT(*) FROM paid_prices WHERE user_id=? AND posted>?',[$uid,time()-86400])->fetchColumn()>=15)
            fail('Daily price contribution limit reached.',429);
        query('DELETE FROM paid_prices WHERE user_id=? AND area=? AND item=?',[$uid,$area,$item]);
        query('INSERT INTO paid_prices (user_id,area,item,amount,posted) VALUES (?,?,?,?,?)',[$uid,$area,$item,round($amount,2),time()]);
        db()->commit();
        prices($area);
    }
    fail('Unsupported request.',405);
}
