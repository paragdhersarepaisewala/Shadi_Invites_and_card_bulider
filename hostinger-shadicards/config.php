<?php
// Shadi Cards Database, UTF-8 & Security Config
// Supports MySQL (Hostinger / Laragon / local MySQL) with automatic local SQLite fallback
// when running on computers without Laragon or MySQL installed.
// Override DB_* constants inside config.local.php for Hostinger production.

mb_internal_encoding('UTF-8');

$localConfig = __DIR__ . '/config.local.php';
define('SHADI_HAS_LOCAL_CONFIG', file_exists($localConfig));
if (SHADI_HAS_LOCAL_CONFIG) {
    require_once $localConfig;
}

if (!defined('DB_DRIVER')) define('DB_DRIVER', getenv('SHADI_DB_DRIVER') ?: 'auto');
if (!defined('DB_HOST')) define('DB_HOST', getenv('SHADI_DB_HOST') ?: '127.0.0.1');
if (!defined('DB_PORT')) define('DB_PORT', getenv('SHADI_DB_PORT') ?: '3306');
if (!defined('DB_NAME')) define('DB_NAME', getenv('SHADI_DB_NAME') ?: 'shadicards');
if (!defined('DB_USER')) define('DB_USER', getenv('SHADI_DB_USER') ?: 'root');
if (!defined('DB_PASS')) define('DB_PASS', getenv('SHADI_DB_PASS') ?: '');
if (!defined('SQLITE_PATH')) define('SQLITE_PATH', getenv('SHADI_SQLITE_PATH') ?: (__DIR__ . '/data/shadicards.sqlite'));
if (!defined('PUBLISH_KEY')) define('PUBLISH_KEY', getenv('SHADI_PUBLISH_KEY') ?: 'shagun-local-publish-key');

require_once __DIR__ . '/includes/demo-cards.php';

function db_driver(PDO $pdo): string {
    return (string)$pdo->getAttribute(PDO::ATTR_DRIVER_NAME);
}

function ensure_shadi_schema(PDO $pdo): void {
    $driver = db_driver($pdo);
    if ($driver === 'sqlite') {
        $pdo->exec(
            "CREATE TABLE IF NOT EXISTS cards (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                client_pin TEXT NOT NULL DEFAULT '',
                pin_hash TEXT DEFAULT NULL,
                religion TEXT NOT NULL DEFAULT 'hindu',
                card_template TEXT NOT NULL DEFAULT 'hindu-royal',
                couple_title TEXT NOT NULL,
                groom_name TEXT NOT NULL,
                bride_name TEXT NOT NULL,
                wedding_date TEXT NOT NULL,
                primary_venue TEXT NOT NULL,
                config_json TEXT NOT NULL,
                video_url TEXT DEFAULT NULL,
                music_url TEXT DEFAULT NULL,
                created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
            )"
        );
        $pdo->exec(
            "CREATE TABLE IF NOT EXISTS rsvps (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                card_id INTEGER NOT NULL,
                guest_name TEXT NOT NULL,
                phone TEXT DEFAULT NULL,
                side TEXT NOT NULL DEFAULT 'both',
                attending TEXT NOT NULL DEFAULT 'yes',
                guest_count INTEGER NOT NULL DEFAULT 1,
                attending_functions TEXT DEFAULT NULL,
                message TEXT DEFAULT NULL,
                created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE
            )"
        );
        $pdo->exec("CREATE INDEX IF NOT EXISTS idx_rsvps_card ON rsvps(card_id)");
        $pdo->exec(
            "CREATE TABLE IF NOT EXISTS login_attempts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                card_id INTEGER NOT NULL,
                ip_hash TEXT NOT NULL,
                attempted_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                succeeded INTEGER NOT NULL DEFAULT 0,
                FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE
            )"
        );
        $pdo->exec("CREATE INDEX IF NOT EXISTS idx_attempts_lookup ON login_attempts(card_id, ip_hash, attempted_at)");
        return;
    }

    $tblCheck = $pdo->query("SHOW TABLES LIKE 'cards'")->fetch();
    if (!$tblCheck && file_exists(__DIR__ . '/schema.sql')) {
        $schemaSql = file_get_contents(__DIR__ . '/schema.sql') ?: '';
        foreach (array_filter(array_map('trim', explode(';', $schemaSql))) as $stmtSql) {
            if ($stmtSql === '' || strpos($stmtSql, '--') === 0) continue;
            if (preg_match('/^(CREATE DATABASE|USE)\b/i', $stmtSql)) continue;
            $pdo->exec($stmtSql);
        }
    }

    $colCheck = $pdo->query("SHOW COLUMNS FROM `cards` LIKE 'pin_hash'")->fetch();
    if (!$colCheck) {
        $pdo->exec("ALTER TABLE `cards` ADD COLUMN `pin_hash` VARCHAR(255) DEFAULT NULL AFTER `client_pin`");
    }

    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS `login_attempts` (
            `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            `card_id` INT UNSIGNED NOT NULL,
            `ip_hash` CHAR(64) NOT NULL,
            `attempted_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            `succeeded` TINYINT(1) NOT NULL DEFAULT 0,
            PRIMARY KEY (`id`),
            KEY `idx_attempts_lookup` (`card_id`, `ip_hash`, `attempted_at`),
            CONSTRAINT `fk_attempts_card` FOREIGN KEY (`card_id`) REFERENCES `cards` (`id`) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );
}

function upsert_shadi_card(PDO $pdo, array $row): void {
    $driver = db_driver($pdo);
    if ($driver === 'sqlite') {
        $sql = 'INSERT INTO cards (slug, client_pin, pin_hash, religion, card_template, couple_title, groom_name, bride_name, wedding_date, primary_venue, config_json, video_url, music_url, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, CURRENT_TIMESTAMP)
                ON CONFLICT(slug) DO UPDATE SET
                  client_pin = excluded.client_pin,
                  pin_hash = excluded.pin_hash,
                  religion = excluded.religion,
                  card_template = excluded.card_template,
                  couple_title = excluded.couple_title,
                  groom_name = excluded.groom_name,
                  bride_name = excluded.bride_name,
                  wedding_date = excluded.wedding_date,
                  primary_venue = excluded.primary_venue,
                  config_json = excluded.config_json,
                  video_url = NULL,
                  music_url = excluded.music_url,
                  updated_at = CURRENT_TIMESTAMP';
    } else {
        $sql = 'INSERT INTO cards (slug, client_pin, pin_hash, religion, card_template, couple_title, groom_name, bride_name, wedding_date, primary_venue, config_json, video_url, music_url)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?)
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
                  video_url = NULL,
                  music_url = VALUES(music_url)';
    }

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        $row['slug'],
        $row['client_pin'] ?? '',
        $row['pin_hash'],
        $row['religion'],
        $row['card_template'],
        $row['couple_title'],
        $row['groom_name'],
        $row['bride_name'],
        $row['wedding_date'],
        $row['primary_venue'],
        $row['config_json'],
        $row['music_url'] ?: null,
    ]);
}

function seed_shadi_demo_cards(PDO $pdo, string $passcode = 'Shagun@2026', bool $onlyIfEmpty = false): int {
    if ($onlyIfEmpty) {
        $existing = (int)$pdo->query('SELECT COUNT(*) FROM cards')->fetchColumn();
        if ($existing > 0) {
            return 0;
        }
    }

    $pinHash = password_hash($passcode, PASSWORD_BCRYPT);
    $cards = shadi_demo_cards();

    foreach ($cards as $c) {
        $json = json_encode($c['props'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        upsert_shadi_card($pdo, [
            'slug' => $c['slug'],
            'client_pin' => '',
            'pin_hash' => $pinHash,
            'religion' => $c['religion'],
            'card_template' => $c['card_template'],
            'couple_title' => $c['couple_title'],
            'groom_name' => $c['groom_name'],
            'bride_name' => $c['bride_name'],
            'wedding_date' => $c['wedding_date'],
            'primary_venue' => $c['primary_venue'],
            'config_json' => $json,
            'music_url' => $c['music_url'],
        ]);

        if (!empty($c['sample_rsvp'])) {
            $idStmt = $pdo->prepare('SELECT id FROM cards WHERE slug = ? LIMIT 1');
            $idStmt->execute([$c['slug']]);
            $cardId = (int)$idStmt->fetchColumn();
            $cntStmt = $pdo->prepare('SELECT COUNT(*) FROM rsvps WHERE card_id = ?');
            $cntStmt->execute([$cardId]);
            if ((int)$cntStmt->fetchColumn() === 0) {
                $r = $c['sample_rsvp'];
                $ins = $pdo->prepare('INSERT INTO rsvps (card_id, guest_name, phone, side, attending, guest_count, attending_functions, message) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
                $ins->execute([$cardId, $r[0], $r[1], $r[2], $r[3], $r[4], json_encode($r[5], JSON_UNESCAPED_UNICODE), $r[6]]);
            }
        }
    }

    return count($cards);
}

function open_sqlite_pdo(): PDO {
    $dir = dirname(SQLITE_PATH);
    if (!is_dir($dir)) {
        mkdir($dir, 0775, true);
    }
    $pdo = new PDO('sqlite:' . SQLITE_PATH, null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    $pdo->exec('PRAGMA foreign_keys = ON;');
    $pdo->exec('PRAGMA busy_timeout = 3000;');
    ensure_shadi_schema($pdo);
    seed_shadi_demo_cards($pdo, 'Shagun@2026', true);
    return $pdo;
}

function open_mysql_pdo(int $timeoutSeconds = 2): PDO {
    $dsn = sprintf('mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4', DB_HOST, DB_PORT, DB_NAME);
    return new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::ATTR_TIMEOUT => $timeoutSeconds,
        PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci",
    ]);
}

function get_pdo(): PDO {
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $driverPref = strtolower((string)DB_DRIVER);
    if ($driverPref === 'sqlite') {
        $pdo = open_sqlite_pdo();
        return $pdo;
    }

    if ($driverPref === 'mysql' || SHADI_HAS_LOCAL_CONFIG) {
        $pdo = open_mysql_pdo(3);
        return $pdo;
    }

    // Auto mode (local dev): use MySQL if available/running, otherwise fall back cleanly to local SQLite
    if (in_array('mysql', PDO::getAvailableDrivers(), true)) {
        try {
            $pdo = open_mysql_pdo(1);
            return $pdo;
        } catch (Throwable $mysqlErr) {
            // Fall through to SQLite when MySQL/Laragon is not installed or not running
        }
    }

    $pdo = open_sqlite_pdo();
    return $pdo;
}

function h(?string $val): string {
    return htmlspecialchars((string)$val, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function start_secure_session(): void {
    if (session_status() === PHP_SESSION_ACTIVE) {
        return;
    }
    $isHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
    ini_set('session.use_strict_mode', '1');
    ini_set('session.use_only_cookies', '1');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    session_start();
}

function send_security_headers(): void {
    header('Content-Type: text/html; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('Referrer-Policy: same-origin');
}
