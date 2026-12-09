<?php
header('Content-Type: application/json; charset=utf-8');
require_once __DIR__ . '/../config.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

try {
    $pdo = get_pdo();

    if ($method === 'POST') {
        $raw = file_get_contents('php://input');
        $body = json_decode($raw ?: '', true);
        if (!is_array($body)) {
            $body = $_POST;
        }

        $slug = trim((string)($body['slug'] ?? ''));
        $guestName = trim((string)($body['guest_name'] ?? ''));
        $phone = trim((string)($body['phone'] ?? ''));
        $side = in_array(($body['side'] ?? 'both'), ['groom', 'bride', 'both'], true) ? $body['side'] : 'both';
        $attending = in_array(($body['attending'] ?? 'yes'), ['yes', 'no', 'maybe'], true) ? $body['attending'] : 'yes';
        $guestCount = max(0, min(25, (int)($body['guest_count'] ?? 1)));
        if ($attending === 'no') {
            $guestCount = 0;
        } elseif ($guestCount < 1) {
            $guestCount = 1;
        }
        $fns = $body['attending_functions'] ?? [];
        if (is_array($fns)) {
            $fnsJson = json_encode(array_values(array_map('strval', $fns)), JSON_UNESCAPED_UNICODE);
        } else {
            $fnsJson = (string)$fns;
        }
        $message = trim((string)($body['message'] ?? ''));

        if ($slug === '' || $guestName === '') {
            http_response_code(400);
            echo json_encode(['ok' => false, 'error' => 'Please enter your name.']);
            exit;
        }

        $stmt = $pdo->prepare('SELECT id FROM cards WHERE slug = ? LIMIT 1');
        $stmt->execute([$slug]);
        $card = $stmt->fetch();
        if (!$card) {
            http_response_code(404);
            echo json_encode(['ok' => false, 'error' => 'Invitation card not found.']);
            exit;
        }

        $ins = $pdo->prepare(
            'INSERT INTO rsvps (card_id, guest_name, phone, side, attending, guest_count, attending_functions, message)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $ins->execute([
            $card['id'],
            mb_substr($guestName, 0, 120),
            mb_substr($phone, 0, 40),
            $side,
            $attending,
            $guestCount,
            $fnsJson,
            mb_substr($message, 0, 1000),
        ]);

        echo json_encode([
            'ok' => true,
            'id' => (int)$pdo->lastInsertId(),
            'message' => $attending === 'yes'
                ? 'Thank you! Your attendance has been confirmed.'
                : 'Thank you for letting the family know.',
        ]);
        exit;
    }

    // GET summary (requires slug + pin for private details, or returns public counts)
    $slug = trim((string)($_GET['c'] ?? ''));
    if ($slug === '') {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Missing card slug']);
        exit;
    }

    $stmt = $pdo->prepare('SELECT id, couple_title FROM cards WHERE slug = ? LIMIT 1');
    $stmt->execute([$slug]);
    $card = $stmt->fetch();
    if (!$card) {
        http_response_code(404);
        echo json_encode(['ok' => false, 'error' => 'Card not found']);
        exit;
    }

    $sum = $pdo->prepare(
        "SELECT
            COUNT(*) AS total_responses,
            SUM(CASE WHEN attending='yes' THEN 1 ELSE 0 END) AS confirmed_families,
            COALESCE(SUM(CASE WHEN attending='yes' THEN guest_count ELSE 0 END), 0) AS confirmed_guests
         FROM rsvps WHERE card_id = ?"
    );
    $sum->execute([$card['id']]);
    $stats = $sum->fetch();

    echo json_encode(['ok' => true, 'stats' => $stats]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => $e->getMessage()]);
}
