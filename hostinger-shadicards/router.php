<?php
// Local PHP built-in server router (serves static files and clean slug URLs)
$uriPath = urldecode(parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/');
$docRoot = __DIR__;
$realDocRoot = realpath($docRoot);
$fullPath = realpath($docRoot . $uriPath);

if ($uriPath !== '/' && $fullPath !== false && $realDocRoot !== false && strpos($fullPath, $realDocRoot) === 0 && is_file($fullPath)) {
    return false;
}

$trimmed = trim($uriPath, '/');
if ($trimmed === 'favicon.ico') {
    http_response_code(204);
    return true;
}
if ($trimmed === '' || $trimmed === 'index.php') {
    require $docRoot . '/index.php';
    return true;
}

if (preg_match('#^card/([a-zA-Z0-9_-]+)$#', $trimmed, $m)) {
    header('Location: /card.php?c=' . urlencode($m[1]), true, 302);
    return true;
}

if (preg_match('#^dashboard/([a-zA-Z0-9_-]+)$#', $trimmed, $m)) {
    header('Location: /dashboard.php?c=' . urlencode($m[1]), true, 302);
    return true;
}

// Trailing slash on clean slug: redirect to canonical /<slug> so relative assets/ resolve cleanly
if (substr($uriPath, -1) === '/' && preg_match('#^([a-z0-9][a-z0-9-]*)$#', $trimmed, $m)) {
    header('Location: /' . $m[1], true, 302);
    return true;
}

if (preg_match('#^([a-z0-9][a-z0-9-]*)$#', $trimmed, $m)) {
    $_GET['c'] = $m[1];
    require $docRoot . '/card.php';
    return true;
}

http_response_code(404);
require $docRoot . '/card.php';
