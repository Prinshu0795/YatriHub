<?php
declare(strict_types=1);

function config(string $key, string $fallback = ''): string
{
    static $file;
    $path = dirname(__DIR__) . '/.env';
    $file ??= is_file($path) ? parse_ini_file($path, false, INI_SCANNER_RAW) : [];
    return getenv($key) !== false ? getenv($key) : ($file[$key] ?? $fallback);
}

function postgres(): bool
{
    return config('DB_DRIVER', 'mysql') === 'pgsql';
}

function db(): PDO
{
    static $pdo;
    if (!$pdo) {
        if (!config('DB_PASSWORD')) {
            throw new RuntimeException('Missing database password');
        }
        $options = [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ];
        if (postgres()) {
            $dsn = sprintf('pgsql:host=%s;port=%d;dbname=%s;sslmode=verify-full;sslrootcert=%s;connect_timeout=8',
                config('DB_HOST'), (int) config('DB_PORT','5432'), config('DB_NAME','postgres'),
                config('DB_CA','/etc/ssl/certs/ca-certificates.crt'));
        } else {
            $dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4',
                config('DB_HOST', '127.0.0.1'), (int) config('DB_PORT', '3306'), config('DB_NAME', 'yatrihub'));
            $options[Pdo\Mysql::ATTR_MULTI_STATEMENTS] = false;
        }
        try {
            $pdo = new PDO($dsn, config('DB_USER'), config('DB_PASSWORD'), $options);
        } catch (PDOException $e) {
            // Classify driver errors without logging DSNs, usernames, or credentials.
            $message = strtolower($e->getMessage());
            foreach (['tenant or user not found', 'certificate verify failed', 'ssl error',
                      'password authentication failed', 'could not translate host name',
                      'timeout expired', 'connection refused', 'permission denied',
                      'no pg_hba.conf entry', 'circuit breaker', 'authentication failed',
                      'invalid connection option', 'does not match host name'] as $reason) {
                if (str_contains($message, $reason)) {
                    error_log('Database connection failed: ' . $reason);
                    break;
                }
            }
            throw $e;
        }
        if (postgres()) $pdo->exec('SET search_path TO yatrihub, pg_catalog');
    }
    return $pdo;
}

function insertId(string $sql, array $values): int
{
    $stmt = query($sql . (postgres() ? ' RETURNING id' : ''), $values);
    return (int) (postgres() ? $stmt->fetchColumn() : db()->lastInsertId());
}

function query(string $sql, array $args = []): PDOStatement
{
    $stmt = db()->prepare($sql);
    $stmt->execute($args);
    return $stmt;
}
