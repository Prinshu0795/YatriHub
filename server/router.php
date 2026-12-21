<?php
// Development only. Run with the built site as the document root.
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (str_starts_with($path, '/api/')) {
    require __DIR__ . '/index.php';
} elseif (is_file($_SERVER['DOCUMENT_ROOT'] . $path)) {
    return false;
} else {
    readfile($_SERVER['DOCUMENT_ROOT'] . '/index.html');
}
