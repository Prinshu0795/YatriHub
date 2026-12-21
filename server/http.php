<?php
declare(strict_types=1);

function respond(mixed $data = null, int $code = 200): never
{
    http_response_code($code);
    echo json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
    exit;
}

function fail(string $message, int $status = 422): never
{
    respond(['error' => $message], $status);
}

function body(): array
{
    if (!hash_equals($_SESSION['token'], $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '')) {
        fail('Your session has changed. Refresh and try again.', 403);
    }
    if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
        fail('Expected JSON.', 415);
    }
    $raw = file_get_contents('php://input', false, null, 0, 131073);
    if (strlen($raw) > 131072) fail('Request too large.', 413);
    try {
        $data = json_decode($raw, true, 16, JSON_THROW_ON_ERROR);
    } catch (JsonException) {
        fail('Invalid JSON.', 400);
    }
    if (!is_array($data)) fail('Invalid request.', 400);
    return $data;
}

function field(mixed $value, string $label, int $max, bool $required = true): string
{
    if (!is_string($value) || mb_strlen($value) > $max || ($required && trim($value) === '')) {
        fail("Check $label (up to $max characters).");
    }
    return trim($value);
}

function number(mixed $value, string $label, int $max): int
{
    if (!is_int($value) || $value < 1 || $value > $max) fail("$label must be between 1 and $max.");
    return $value;
}

function startSession(): void
{
    $local = config('APP_ENV') === 'local';
    session_name($local ? 'yatri' : '__Host-yatri');
    session_set_cookie_params(['httponly' => true, 'secure' => !$local, 'samesite' => 'Lax', 'path' => '/']);
    session_start(['use_strict_mode' => 1, 'use_only_cookies' => 1, 'gc_maxlifetime' => 7200]);
    if (isset($_SESSION['active']) && time() - $_SESSION['active'] > 7200) {
        $_SESSION = [];
        session_regenerate_id(true);
    }
    $_SESSION['active'] = time();
    $_SESSION['token'] ??= bin2hex(random_bytes(32));
}

function throttle(): void
{
    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $bucket = hash('sha256', $ip . ':' . intdiv(time(), 600));
    $sql = postgres()
        ? "INSERT INTO auth_attempts VALUES (?, 1, NOW() + INTERVAL '10 minutes')
           ON CONFLICT(bucket) DO UPDATE SET hits=auth_attempts.hits+1"
        : 'INSERT INTO auth_attempts VALUES (?, 1, NOW() + INTERVAL 10 MINUTE)
           ON DUPLICATE KEY UPDATE hits=hits+1';
    query($sql, [$bucket]);
    if (random_int(1, 20) === 1) query('DELETE FROM auth_attempts WHERE expires_at < NOW()');
    if (query('SELECT hits FROM auth_attempts WHERE bucket=?', [$bucket])->fetchColumn() > 30) {
        header('Retry-After: 600');
        fail('Too many attempts. Please wait 10 minutes.', 429);
    }
}
