<?php
declare(strict_types=1);

function config(string $key, string $fallback = ''): string
{
    static $file;
    $path = dirname(__DIR__) . '/.env';
    $file ??= is_file($path) ? parse_ini_file($path, false, INI_SCANNER_RAW) : [];
    return getenv($key) !== false ? getenv($key) : ($file[$key] ?? $fallback);
}

function db(): PDO
{
    static $pdo;
    if (!$pdo) {
        if (!config('DB_PASSWORD')) {
            throw new RuntimeException('Missing database password');
        }
        $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
            config('DB_HOST', '127.0.0.1'), (int) config('DB_PORT', '3306'), config('DB_NAME', 'yatrihub'));
        $pdo = new PDO($dsn, config('DB_USER'), config('DB_PASSWORD'), [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
            Pdo\Mysql::ATTR_MULTI_STATEMENTS => false,
        ]);
    }
    return $pdo;
}

function query(string $sql, array $args = []): PDOStatement
{
    $stmt = db()->prepare($sql);
    $stmt->execute($args);
    return $stmt;
}
