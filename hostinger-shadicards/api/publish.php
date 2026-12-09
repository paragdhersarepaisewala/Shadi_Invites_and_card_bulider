<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../config.php';

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

$key = $_SERVER['HTTP_X_PUBLISH_KEY'] ?? ($_POST['publish_key'] ?? '');
if (!hash_equals(PUBLISH_KEY, (string)$key)) {
    http_response_code(403);
    echo json_encode(['ok' => false, 'error' => 'Invalid publish key']);
    exit;
}

try {
    $body = json_decode(file_get_contents('php://input') ?: '', true);
    if (!is_array($body)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Invalid JSON']);
        exit;
    }

    $slug = preg_replace('/[^a-z0-9\-]/', '-', strtolower(trim((string)($body['slug'] ?? ''))));
    $slug = trim((string)$slug, '-');
    if ($slug === '') {
        $slug = 'invite-' . time();
    }

    $rawPin = trim((string)($body['client_pin'] ?? ''));
    if (mb_strlen($rawPin) < 4) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Host passcode must be at least 4 characters.']);
        exit;
    }
    $pinHash = password_hash($rawPin, PASSWORD_BCRYPT);

    $religion = trim((string)($body['religion'] ?? 'hindu'));
    $cardTemplate = trim((string)($body['card_template'] ?? 'hindu-royal'));
    $props = $body['props'] ?? [];
    $groom = trim((string)($props['groomName'] ?? 'Groom'));
    $bride = trim((string)($props['brideName'] ?? 'Bride'));
    $coupleTitle = "$groom & $bride";
    $weddingDate = trim((string)($props['weddingDate'] ?? ''));
    $primaryVenue = trim((string)($props['primaryVenue'] ?? ''));
    $musicUrl = trim((string)($body['music_url'] ?? ''));
    $configJson = json_encode($props, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    $pdo = null;
    try {
        $pdo = get_pdo();
    } catch (PDOException $dbEx) {
        // Auto-create local MySQL database if missing (SQLSTATE 1049)
        if (strpos($dbEx->getMessage(), '1049') === false && stripos($dbEx->getMessage(), 'Unknown database') === false) {
            throw $dbEx;
        }
        $pdoBoot = new PDO(
            sprintf('mysql:host=%s;port=%s;charset=utf8mb4', DB_HOST, DB_PORT),
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci",
            ]
        );
        $pdoBoot->exec(sprintf('CREATE DATABASE IF NOT EXISTS `%s` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci', str_replace('`', '', DB_NAME)));
        $pdo = get_pdo();
    }

    ensure_shadi_schema($pdo);

    upsert_shadi_card($pdo, [
        'slug' => $slug,
        'client_pin' => '',
        'pin_hash' => $pinHash,
        'religion' => $religion,
        'card_template' => $cardTemplate,
        'couple_title' => $coupleTitle,
        'groom_name' => $groom,
        'bride_name' => $bride,
        'wedding_date' => $weddingDate,
        'primary_venue' => $primaryVenue,
        'config_json' => $configJson,
        'music_url' => $musicUrl ?: null,
    ]);

    // Never return raw secret passcode in URLs
    echo json_encode([
        'ok' => true,
        'slug' => $slug,
        'driver' => db_driver($pdo),
        'card_url' => "card.php?c=" . urlencode($slug),
        'dashboard_url' => "dashboard.php?c=" . urlencode($slug),
    ], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => $e->getMessage()]);
}
