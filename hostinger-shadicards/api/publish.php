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
        // Auto-create local database if missing (SQLSTATE 1049)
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

    // Ensure tables exist even on a fresh database
    $tblCheck = $pdo->query("SHOW TABLES LIKE 'cards'")->fetch();
    if (!$tblCheck && file_exists(__DIR__ . '/../schema.sql')) {
        $schemaSql = file_get_contents(__DIR__ . '/../schema.sql') ?: '';
        foreach (array_filter(array_map('trim', explode(';', $schemaSql))) as $stmtSql) {
            if ($stmtSql === '' || strpos($stmtSql, '--') === 0) continue;
            if (preg_match('/^(CREATE DATABASE|USE)\b/i', $stmtSql)) continue;
            $pdo->exec($stmtSql);
        }
    }

    // Ensure pin_hash column exists even on older databases
    $colCheck = $pdo->query("SHOW COLUMNS FROM `cards` LIKE 'pin_hash'")->fetch();
    if (!$colCheck) {
        $pdo->exec("ALTER TABLE `cards` ADD COLUMN `pin_hash` VARCHAR(255) DEFAULT NULL AFTER `client_pin`");
    }

    $stmt = $pdo->prepare(
        'INSERT INTO cards (slug, client_pin, pin_hash, religion, card_template, couple_title, groom_name, bride_name, wedding_date, primary_venue, config_json, music_url)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           client_pin = VALUES(client_pin),
           pin_hash = VALUES(pin_hash),
           religion = VALUES(religion),
           card_template = VALUES(card_template),
           couple_title = VALUES(couple_title),
           groom_name = VALUES(groom_name),
           bride_name = VALUES(bride_name),
           wedding_date = VALUES(wedding_date),
           primary_venue = VALUES(primary_venue),
           config_json = VALUES(config_json),
           music_url = VALUES(music_url)'
    );
    $stmt->execute([
        $slug,
        '',
        $pinHash,
        $religion,
        $cardTemplate,
        $coupleTitle,
        $groom,
        $bride,
        $weddingDate,
        $primaryVenue,
        $configJson,
        $musicUrl ?: null,
    ]);

    // Never return raw secret passcode in URLs
    echo json_encode([
        'ok' => true,
        'slug' => $slug,
        'card_url' => "card.php?c=" . urlencode($slug),
        'dashboard_url' => "dashboard.php?c=" . urlencode($slug),
    ], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => $e->getMessage()]);
}
