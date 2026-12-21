<?php
declare(strict_types=1);

if (PHP_SAPI !== 'cli') exit(1);
require __DIR__ . '/database.php';
if (postgres()) {
    fwrite(STDERR, "Use server/postgres.sql and the PostgreSQL seed script instead.\n");
    exit(1);
}
foreach (explode(';', file_get_contents(__DIR__ . '/schema.sql')) as $sql) {
    if (trim($sql)) db()->exec($sql);
}
$catalog = json_decode(file_get_contents(__DIR__ . '/guides.json'), true, 32, JSON_THROW_ON_ERROR);
db()->beginTransaction();
foreach ($catalog as $position => $guide) {
    query('INSERT INTO destinations(slug, position, guide) VALUES (?, ?, ?) AS incoming
           ON DUPLICATE KEY UPDATE position=incoming.position, guide=incoming.guide',
           [$guide['slug'], $position, json_encode($guide, JSON_THROW_ON_ERROR)]);
}
db()->commit();
echo count($catalog) . " guides installed.\n";
