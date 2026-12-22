<?php
declare(strict_types=1);

function sessionData(): array
{
    $id = $_SESSION['uid'] ?? null;
    $user = $id ? query('SELECT name, email FROM users WHERE id=?', [$id])->fetch() : null;
    if (!$user) unset($_SESSION['uid']);
    $saved = $user ? query('SELECT destination FROM favourites WHERE user_id=? ORDER BY created_at DESC',
        [$id])->fetchAll(PDO::FETCH_COLUMN) : [];
    $trips = $user ? query('SELECT id, destination, start_date AS start, travellers, daily_budget AS budget,
        itinerary, notes, revision, journey FROM trips WHERE user_id=? ORDER BY start_date DESC, id DESC', [$id])->fetchAll() : [];
    foreach ($trips as &$trip) {
        $trip['itinerary'] = json_decode($trip['itinerary'], true, 16, JSON_THROW_ON_ERROR);
        if ($trip['journey'] === null) {
            unset($trip['journey']);
        } else {
            $trip['journey'] = json_decode($trip['journey'], true, 8, JSON_THROW_ON_ERROR);
            $trip['destination'] = 'india';
        }
    }
    return ['token' => $_SESSION['token'], 'user' => $user ?: null, 'saved' => $saved, 'trips' => $trips];
}

function authenticate(array $data, bool $register): never
{
    throttle();
    $email = strtolower(field($data['email'] ?? null, 'email', 254));
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail('Enter a valid email address.');
    $password = $data['password'] ?? null;
    if (!is_string($password) || strlen($password) > 72 || str_contains($password, "\0") || mb_strlen($password) < 10) {
        fail('Use at least 10 characters and at most 72 bytes for your password.');
    }
    if ($register) {
        $name = field($data['name'] ?? null, 'name', 80);
        try {
            $id = insertId('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
                [$name, $email, password_hash($password, PASSWORD_DEFAULT)]);
        } catch (PDOException $e) {
            if (($e->errorInfo[1] ?? 0) === 1062 || $e->getCode() === '23505') fail('This email is already registered. Try signing in.', 409);
            throw $e;
        }
    } else {
        $user = query('SELECT id, password_hash FROM users WHERE email=?', [$email])->fetch();
        if (!password_verify($password, $user['password_hash'] ?? '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.') || !$user) {
            fail('Email or password is incorrect.', 401);
        }
        $id = $user['id'];
    }
    session_regenerate_id(true);
    $_SESSION = ['uid' => $id, 'token' => bin2hex(random_bytes(32)), 'active' => time()];
    respond(sessionData(), $register ? 201 : 200);
}

function leaveAccount(int $uid, ?array $delete = null): never
{
    if ($delete !== null) {
        throttle();
        $password = $delete['password'] ?? '';
        $hash = query('SELECT password_hash FROM users WHERE id=?', [$uid])->fetchColumn();
        if (!is_string($password) || !password_verify($password, $hash)) fail('Incorrect password.');
        query('DELETE FROM users WHERE id=?', [$uid]);
    }
    $_SESSION = ['token' => bin2hex(random_bytes(32))];
    session_regenerate_id(true);
    respond(sessionData());
}
