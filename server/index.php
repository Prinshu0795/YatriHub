<?php
declare(strict_types=1);
ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

require __DIR__ . '/database.php';
require __DIR__ . '/http.php';
require __DIR__ . '/account.php';
require __DIR__ . '/trips.php';
require __DIR__ . '/safety.php';

set_exception_handler(function (Throwable $e) {
    error_log(sprintf('%s (%s) in %s:%d', get_class($e), $e->getCode(), basename($e->getFile()), $e->getLine()));
    fail('The service is temporarily unavailable. Please try again.', 503);
});

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'GET' && in_array($path, ['/', '/api/health'], true)) {
    if (!query('SELECT 1 FROM destinations LIMIT 1')->fetchColumn()) fail('No guides available.', 503);
    respond(['service' => 'YatriHub API', 'status' => 'ok']);
}
if ($method === 'GET' && $path === '/api/guides') {
    $guides = query('SELECT guide FROM destinations ORDER BY position')->fetchAll(PDO::FETCH_COLUMN);
    respond(array_map(fn($guide) => json_decode($guide, true, 32, JSON_THROW_ON_ERROR), $guides));
}

if ($method === 'GET' && $path === '/api/prices') prices(priceArea($_GET));
if ($method === 'GET' && $path === '/api/reports' && !isset($_COOKIE[config('APP_ENV')==='local'?'yatri':'__Host-yatri'])) safetyFeed(0);
startSession();
if ($method === 'GET' && $path === '/api/reports') safetyFeed((int)($_SESSION['uid'] ?? 0));
if ($method === 'GET' && $path === '/api/session') respond(sessionData());
$data = $method === 'GET' ? [] : body();
if ($method === 'POST' && in_array($path, ['/api/login', '/api/register'], true)) {
    authenticate($data, $path === '/api/register');
}
$uid = $_SESSION['uid'] ?? null;
if (!$uid || !query('SELECT 1 FROM users WHERE id=?', [$uid])->fetchColumn()) {
    fail('Please sign in again.', 401);
}
if ($method === 'POST' && $path === '/api/logout') leaveAccount($uid);
if ($path === '/api/prices' || str_starts_with($path, '/api/reports')) safetyWrite($path, $method, $data, (int)$uid);
if ($method === 'DELETE' && $path === '/api/account') leaveAccount($uid, $data);
if (preg_match('#^/api/saved/([a-z-]+)$#D', $path, $match)) {
    $slug = destination($match[1]);
    if ($method === 'PUT') {
        $conflict = postgres() ? ' ON CONFLICT DO NOTHING' : ' ON DUPLICATE KEY UPDATE user_id=user_id';
        query('INSERT INTO favourites(user_id, destination) VALUES (?, ?)' . $conflict, [$uid, $slug]);
    } elseif ($method === 'DELETE') {
        query('DELETE FROM favourites WHERE user_id=? AND destination=?', [$uid, $slug]);
    } else fail('Unsupported method.', 405);
    respond(sessionData());
}
if ($method === 'POST' && $path === '/api/trips') writeTrip($uid, null, $data);
if (preg_match('#^/api/trips/([1-9][0-9]{0,17})$#D', $path, $match)) {
    $id = (int) $match[1];
    if ($method === 'PUT') writeTrip($uid, $id, $data);
    if ($method === 'DELETE') {
        $rev = number($data['revision'] ?? null, 'Revision', 2147483647);
        if (!query('DELETE FROM trips WHERE user_id=? AND id=? AND revision=?', [$uid, $id, $rev])->rowCount()) {
            fail('Trip changed or unavailable. Refresh and try again.', 409);
        }
        respond(sessionData());
    }
}
fail('Route not found.', 404);
