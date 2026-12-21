<?php
declare(strict_types=1);

function destination(mixed $value): string
{
    $slug = field($value, 'destination', 40);
    if (query('SELECT slug FROM destinations WHERE slug=?', [$slug])->fetchColumn() !== $slug) {
        fail('Unknown destination.', 404);
    }
    return $slug;
}

function writeTrip(int $uid, ?int $id, array $data): never
{
    $start = field($data['start'] ?? null, 'start date', 10);
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $start);
    if (!$date || $date->format('Y-m-d') !== $start || $start < '1900-01-01' || $start > '2100-12-31') {
        fail('Enter a valid start date.');
    }
    $plan = $data['itinerary'] ?? null;
    if (!is_array($plan) || !array_is_list($plan) || count($plan) < 1 || count($plan) > 14) {
        fail('Plan between 1 and 14 days.');
    }
    foreach ($plan as $day => $activities) {
        if (!is_array($activities) || !array_is_list($activities) || count($activities) > 10) {
            fail('Use up to 10 stops per day.');
        }
        $plan[$day] = array_map(fn($stop) => field($stop, 'stop', 120), $activities);
    }
    $values = [
        destination($data['destination'] ?? null), $start,
        number($data['travellers'] ?? null, 'Travellers', 20),
        number($data['budget'] ?? null, 'Daily budget', 1000000),
        json_encode($plan, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE),
        field($data['notes'] ?? '', 'notes', 4000, false), $uid,
    ];
    if ($id === null) {
        db()->beginTransaction();
        query('SELECT id FROM users WHERE id=? FOR UPDATE', [$uid]);
        if (query('SELECT COUNT(*) FROM trips WHERE user_id=?', [$uid])->fetchColumn() >= 100) {
            db()->rollBack();
            fail('You can keep 100 trips. Delete an old trip first.');
        }
        query('INSERT INTO trips (destination, start_date, travellers, daily_budget, itinerary, notes, user_id)
               VALUES (?, ?, ?, ?, ?, ?, ?)', $values);
        $id = (int) db()->lastInsertId();
        db()->commit();
        respond(['id' => $id], 201);
    }
    $revision = number($data['revision'] ?? null, 'Revision', 2147483647);
    $result = query('UPDATE trips SET destination=?, start_date=?, travellers=?, daily_budget=?, itinerary=?,
        notes=?, revision=revision+1 WHERE user_id=? AND id=? AND revision=?', [...$values, $id, $revision]);
    if (!$result->rowCount()) fail('Trip changed or no longer available. Refresh and try again.', 409);
    respond(['id' => $id]);
}
