<?php
/**
 * CLI-safe UTF-8mb4 schema + seed initializer (supports both MySQL and automatic SQLite fallback).
 * Usage: php seed_db.php
 */
if (php_sapi_name() !== 'cli') {
    http_response_code(403);
    exit('CLI only.');
}

require_once __DIR__ . '/config.php';

$passcode = 'Shagun@2026';

// If MySQL is reachable and database doesn't exist yet, create it cleanly first
if (strtolower((string)DB_DRIVER) !== 'sqlite' && in_array('mysql', PDO::getAvailableDrivers(), true)) {
    try {
        $pdoBase = new PDO(
            sprintf('mysql:host=%s;port=%s;charset=utf8mb4', DB_HOST, DB_PORT),
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_TIMEOUT => 2,
                PDO::MYSQL_ATTR_INIT_COMMAND => 'SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci',
            ]
        );
        $schemaSql = file_get_contents(__DIR__ . '/schema.sql') ?: '';
        foreach (array_filter(array_map('trim', explode(';', $schemaSql))) as $stmtSql) {
            if ($stmtSql !== '' && strpos($stmtSql, '--') !== 0) {
                $pdoBase->exec($stmtSql);
            }
        }
    } catch (Throwable $e) {
        if (strtolower((string)DB_DRIVER) === 'mysql' || SHADI_HAS_LOCAL_CONFIG) {
            throw $e;
        }
        // MySQL not running -> get_pdo() below will seamlessly fall back to SQLite
    }
}

$pdo = get_pdo();
ensure_shadi_schema($pdo);
$count = seed_shadi_demo_cards($pdo, $passcode, false);

echo "Seeded {$count} cards via " . db_driver($pdo) . " (demo host passcode: {$passcode}).\n";
