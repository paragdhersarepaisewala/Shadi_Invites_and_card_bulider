<?php
/**
 * CLI-safe UTF-8mb4 schema + seed initializer (avoids PowerShell pipe transcoding issues).
 * Usage: php seed_db.php
 */
if (php_sapi_name() !== 'cli') {
    http_response_code(403);
    exit('CLI only.');
}

require_once __DIR__ . '/config.php';

$passcode = 'Shagun@2026';
$pinHash = password_hash($passcode, PASSWORD_BCRYPT);

$pdoBase = new PDO(
    sprintf('mysql:host=%s;port=%s;charset=utf8mb4', DB_HOST, DB_PORT),
    DB_USER,
    DB_PASS,
    [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::MYSQL_ATTR_INIT_COMMAND => 'SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci',
    ]
);

// Execute schema statements cleanly
$schemaSql = file_get_contents(__DIR__ . '/schema.sql');
foreach (array_filter(array_map('trim', explode(';', $schemaSql))) as $stmtSql) {
    if ($stmtSql !== '' && strpos($stmtSql, '--') !== 0) {
        $pdoBase->exec($stmtSql);
    }
}

$pdo = get_pdo();
$colCheck = $pdo->query("SHOW COLUMNS FROM `cards` LIKE 'pin_hash'")->fetch();
if (!$colCheck) {
    $pdo->exec("ALTER TABLE `cards` ADD COLUMN `pin_hash` VARCHAR(255) DEFAULT NULL AFTER `client_pin`");
}

$cards = [
    [
        'slug' => 'aarav-weds-ananya',
        'religion' => 'hindu',
        'card_template' => 'hindu-royal',
        'couple_title' => 'Aarav & Ananya',
        'groom_name' => 'Aarav',
        'bride_name' => 'Ananya',
        'wedding_date' => '12 December 2026',
        'primary_venue' => 'Rajwada Heritage Palace, Udaipur',
        'music_url' => 'assets/music/royal-shehnai.m4a',
        'props' => [
            'auspiciousHeader' => '॥ शुभविवाह ॥',
            'invocationShloka' => "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
            'openingSubtitle' => 'With the Divine Blessings of Lord Ganesha',
            'hostLine' => 'Smt. Meera & Shri Rajesh Sharma cordially invite your gracious presence at the auspicious wedding of',
            'groomName' => 'Aarav',
            'brideName' => 'Ananya',
            'joinWord' => 'weds',
            'groomParents' => 'Son of Smt. Meera & Shri Rajesh Sharma',
            'brideParents' => 'Daughter of Smt. Kavita & Shri Vikram Verma',
            'weddingDate' => '12 December 2026',
            'weddingDay' => 'Saturday',
            'weddingTime' => '07:00 PM Onwards',
            'primaryVenue' => 'Rajwada Heritage Palace',
            'primaryCity' => 'Udaipur, Rajasthan',
            'mapQuery' => 'Taj Lake Palace Udaipur',
            'couplePhoto' => 'samples/couple-sample.png',
            'closingQuote' => 'दो दिलों का मधुर मिलन, सप्तपदी के पावन बंधन में। We cannot wait to celebrate with you!',
            'rsvpTitle' => 'स्नेहीजन • Family Hosts',
            'rsvpNames' => ['Rajesh & Meera Sharma', 'Vikram & Kavita Verma', 'Sharma & Verma Parivar'],
            'functions' => [
                ['name' => 'Shri Ganesh Pujan', 'date' => '10 Dec 2026', 'time' => '11:00 AM', 'venue' => 'Sharma Courtyard, Udaipur', 'dressCode' => 'Traditional Yellow & Ivory'],
                ['name' => 'Marigold Haldi', 'date' => '11 Dec 2026', 'time' => '01:00 PM', 'venue' => 'Lotus Fountain Lawn', 'dressCode' => 'Sunshine Yellow & Floral'],
                ['name' => 'Royal Sangeet Gala', 'date' => '11 Dec 2026', 'time' => '07:30 PM', 'venue' => 'Sheesh Mahal Darbar Hall', 'dressCode' => 'Indo-Western Glam'],
                ['name' => 'Shubh Vivah & Pheras', 'date' => '12 Dec 2026', 'time' => '07:00 PM', 'venue' => 'Rajwada Heritage Palace', 'dressCode' => 'Regal Heritage Ethnic'],
            ],
        ],
        'sample_rsvp' => ['Vikramaditya & Nidhi Singhania', '+91 98102 44120', 'groom', 'yes', 4, ['Marigold Haldi', 'Royal Sangeet Gala', 'Shubh Vivah & Pheras'], 'Thrilled to join the Udaipur celebrations!'],
    ],
    [
        'slug' => 'rohan-weds-meera',
        'religion' => 'hindu',
        'card_template' => 'hindu-crimson',
        'couple_title' => 'Rohan & Meera',
        'groom_name' => 'Rohan',
        'bride_name' => 'Meera',
        'wedding_date' => '14 December 2026',
        'primary_venue' => 'Rambagh Grand Courtyard, Jaipur',
        'music_url' => 'assets/music/mandap-serenade.m4a',
        'props' => [
            'auspiciousHeader' => '॥ शुभ परिणयोत्सव ॥',
            'invocationShloka' => "मंगलम भगवान विष्णुः मंगलम गरुड़ध्वजः ।\nमंगलम पुण्डरीकाक्षः मंगलाय तनो हरिः ॥",
            'openingSubtitle' => 'With the Blessings of Our Ancestors',
            'hostLine' => 'Smt. Sunita & Shri Arvind Rathore request your joyful company at the royal wedding of',
            'groomName' => 'Rohan',
            'brideName' => 'Meera',
            'joinWord' => '&',
            'groomParents' => 'Son of Smt. Sunita & Shri Arvind Rathore',
            'brideParents' => 'Daughter of Smt. Rekha & Shri Mahendra Singhania',
            'weddingDate' => '14 December 2026',
            'weddingDay' => 'Monday',
            'weddingTime' => '07:30 PM Onwards',
            'primaryVenue' => 'Rambagh Grand Courtyard',
            'primaryCity' => 'Jaipur, Rajasthan',
            'mapQuery' => 'Rambagh Palace Jaipur',
            'couplePhoto' => 'samples/couple-sample.png',
            'closingQuote' => 'सप्तपदी के सात वचनों संग जीवन भर का साथ। Join us for an evening of music, silk, and celebration.',
            'rsvpTitle' => 'स्वागतोत्सुक • Hosts',
            'rsvpNames' => ['Rathore Family, Jaipur', 'Singhania Family, Jodhpur'],
            'functions' => [
                ['name' => 'Mehndi Mandap', 'date' => '12 Dec 2026', 'time' => '03:00 PM', 'venue' => 'Kesar Bagh Verandah', 'dressCode' => 'Emerald & Mehndi Hues'],
                ['name' => 'Sangeet Mehfil', 'date' => '13 Dec 2026', 'time' => '08:00 PM', 'venue' => 'Diwan-e-Khas Hall', 'dressCode' => 'Velvet Maroon & Gold'],
                ['name' => 'Baarat & Panigrahan', 'date' => '14 Dec 2026', 'time' => '07:30 PM', 'venue' => 'Rambagh Grand Courtyard', 'dressCode' => 'Royal Crimson & Bandhani'],
            ],
        ],
    ],
    [
        'slug' => 'kabir-weds-tara',
        'religion' => 'hindu',
        'card_template' => 'pastel-garden',
        'couple_title' => 'Kabir & Tara',
        'groom_name' => 'Kabir',
        'bride_name' => 'Tara',
        'wedding_date' => '20 December 2026',
        'primary_venue' => 'Villa Camellia Botanical Gardens, Bengaluru',
        'music_url' => 'assets/music/haldi-festive.m4a',
        'props' => [
            'auspiciousHeader' => '॥ प्रेमः सनातनः ॥',
            'invocationShloka' => "यत्र नार्यस्तु पूज्यन्ते रमन्ते तत्र देवताः ।\nप्रेम और सौहार्द का यह पावन उत्सव ॥",
            'openingSubtitle' => 'A Sunlit Garden Wedding',
            'hostLine' => 'Mrs. Nandini & Mr. Devendra Malhotra invite you to blossom in joy as we celebrate the union of',
            'groomName' => 'Kabir',
            'brideName' => 'Tara',
            'joinWord' => '&',
            'groomParents' => 'Son of Nandini & Devendra Malhotra',
            'brideParents' => 'Daughter of Shalini & Gautam Nair',
            'weddingDate' => '20 December 2026',
            'weddingDay' => 'Sunday',
            'weddingTime' => '11:30 AM Onwards',
            'primaryVenue' => 'Villa Camellia Botanical Gardens',
            'primaryCity' => 'Bengaluru, Karnataka',
            'mapQuery' => 'Lalbagh Botanical Garden Bengaluru',
            'couplePhoto' => 'samples/couple-sample.png',
            'closingQuote' => 'Under soft winter skies and fragrant magnolia trees, celebrate two hearts becoming home.',
            'rsvpTitle' => 'With Warmth & Love',
            'rsvpNames' => ['The Malhotra Family', 'The Nair Family'],
            'functions' => [
                ['name' => 'Pastel Floral Mehndi', 'date' => '19 Dec 2026', 'time' => '01:00 PM', 'venue' => 'Glass Conservatory', 'dressCode' => 'Blush Rose & Mint Pastels'],
                ['name' => 'Twilight Acoustic Sangeet', 'date' => '19 Dec 2026', 'time' => '07:00 PM', 'venue' => 'Wisteria Pergola', 'dressCode' => 'Ivory & Champagne Chic'],
                ['name' => 'Daylight Varmala & Feast', 'date' => '20 Dec 2026', 'time' => '11:30 AM', 'venue' => 'Camellia Lawn', 'dressCode' => 'Floral Organza & Pastel Silk'],
            ],
        ],
    ],
    [
        'slug' => 'arjun-weds-kavya',
        'religion' => 'hindu',
        'card_template' => 'emerald-sangeet',
        'couple_title' => 'Arjun & Kavya',
        'groom_name' => 'Arjun',
        'bride_name' => 'Kavya',
        'wedding_date' => '22 December 2026',
        'primary_venue' => 'Taj Lands End Grand Ballroom, Mumbai',
        'music_url' => 'assets/music/sangeet-celebration.m4a',
        'props' => [
            'auspiciousHeader' => '॥ शुभसंगीतम् ॥',
            'invocationShloka' => 'गीत-संगीत और उत्सव की मधुर बेला में पधारें ।',
            'openingSubtitle' => 'Lights, Rhythm & Midnight Revelry',
            'hostLine' => 'Mr. & Mrs. Deshmukh together with Mr. & Mrs. Iyer invite you to dance under the stars at the wedding celebration of',
            'groomName' => 'Arjun',
            'brideName' => 'Kavya',
            'joinWord' => '&',
            'groomParents' => 'Son of Anjali & Pradeep Deshmukh',
            'brideParents' => 'Daughter of Vidya & Subramanian Iyer',
            'weddingDate' => '22 December 2026',
            'weddingDay' => 'Tuesday',
            'weddingTime' => '08:00 PM Onwards',
            'primaryVenue' => 'Taj Lands End Grand Ballroom',
            'primaryCity' => 'Mumbai, Maharashtra',
            'mapQuery' => 'Taj Lands End Mumbai',
            'couplePhoto' => 'samples/couple-sample.png',
            'closingQuote' => 'From dhol beats to disco lights — bring your dancing shoes and bless Arjun & Kavya!',
            'rsvpTitle' => 'Team Groom & Team Bride',
            'rsvpNames' => ['Deshmukh Family', 'Iyer Family'],
            'functions' => [
                ['name' => 'Sunlit Haldi Poolside', 'date' => '21 Dec 2026', 'time' => '12:00 PM', 'venue' => 'Sea Breeze Deck', 'dressCode' => 'Vibrant Marigold & Resort'],
                ['name' => 'Starlight Sangeet Night', 'date' => '21 Dec 2026', 'time' => '08:30 PM', 'venue' => 'Emerald Ballroom', 'dressCode' => 'Metallic Emerald & Black Tie'],
                ['name' => 'Vivah & Champagne Toast', 'date' => '22 Dec 2026', 'time' => '07:00 PM', 'venue' => 'Seafront Pavilion', 'dressCode' => 'Regal Fusion Couture'],
            ],
        ],
    ],
    [
        'slug' => 'zayd-weds-amina',
        'religion' => 'muslim',
        'card_template' => 'muslim-nikah',
        'couple_title' => 'Zayd & Amina',
        'groom_name' => 'Zayd',
        'bride_name' => 'Amina',
        'wedding_date' => '18 December 2026',
        'primary_venue' => 'Noor Mahal Bagh, Lucknow',
        'music_url' => 'assets/music/nikah-serenade.m4a',
        'props' => [
            'auspiciousHeader' => 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
            'invocationShloka' => 'نکاحِ مسنون و دعوتِ ولیمہ — محبت اور برکت کا خوبصورت آغاز',
            'openingSubtitle' => 'In the Name of Allah, Most Gracious, Most Merciful',
            'hostLine' => 'Mrs. Farida & Mr. Tariq Siddiqui cordially solicit your gracious presence and heartfelt duas at the sacred Nikah of',
            'groomName' => 'Zayd',
            'brideName' => 'Amina',
            'joinWord' => '&',
            'groomParents' => 'Son of Mrs. Farida & Mr. Tariq Siddiqui',
            'brideParents' => 'Daughter of Mrs. Shabana & Mr. Nadeem Qureshi',
            'weddingDate' => '18 December 2026',
            'weddingDay' => 'Friday',
            'weddingTime' => '07:30 PM Onwards',
            'primaryVenue' => 'Noor Mahal Bagh & Pavilion',
            'primaryCity' => 'Lucknow, Uttar Pradesh',
            'mapQuery' => 'Bara Imambara Lucknow',
            'couplePhoto' => 'samples/nikah-couple-sample.png',
            'closingQuote' => 'بارک اللہ لکما وبارک علیکما وجمع بینکما فی خیر — Your presence and duas are our greatest blessing.',
            'rsvpTitle' => 'طالبِ دعا • Talabgar-e-Dua',
            'rsvpNames' => ['Tariq & Farida Siddiqui', 'Nadeem & Shabana Qureshi', 'Siddiqui & Qureshi Families'],
            'functions' => [
                ['name' => 'Rasm-e-Heena & Dholki', 'date' => '16 Dec 2026', 'time' => '05:00 PM', 'venue' => 'Siddiqui Heritage Lawn', 'dressCode' => 'Emerald & Gold Sharara'],
                ['name' => 'Sacred Nikah Ceremony', 'date' => '17 Dec 2026', 'time' => '06:30 PM', 'venue' => 'Royal Jama Pavilion', 'dressCode' => 'Ivory & Gold Sherwani / Lehenga'],
                ['name' => 'Dawat-e-Walima', 'date' => '18 Dec 2026', 'time' => '07:30 PM', 'venue' => 'Noor Mahal Bagh', 'dressCode' => 'Regal Jewel Tones'],
            ],
        ],
        'sample_rsvp' => ['Imran & Sana Mirza', '+91 98390 11223', 'both', 'yes', 3, ['Sacred Nikah Ceremony', 'Dawat-e-Walima'], 'Mubarakbad and heartfelt duas for Zayd & Amina!'],
    ],
    [
        'slug' => 'daniel-weds-grace',
        'religion' => 'christian',
        'card_template' => 'christian-vows',
        'couple_title' => 'Daniel & Grace',
        'groom_name' => 'Daniel',
        'bride_name' => 'Grace',
        'wedding_date' => '19 December 2026',
        'primary_venue' => 'St. Xavier Cathedral & Garden Manor, Goa',
        'music_url' => 'assets/music/chapel-strings.m4a',
        'props' => [
            'auspiciousHeader' => 'I CORINTHIANS 13:4–8',
            'invocationShloka' => 'Love is patient, love is kind. Two souls united by faith, hope, and timeless grace.',
            'openingSubtitle' => 'Together with Their Beloved Families',
            'hostLine' => "Mr. Thomas & Mrs. Mary D'Souza joyfully invite you to share in the sacred vows uniting",
            'groomName' => 'Daniel',
            'brideName' => 'Grace',
            'joinWord' => '&',
            'groomParents' => "Son of Thomas & Mary D'Souza",
            'brideParents' => 'Daughter of Joseph & Elena Fernandes',
            'weddingDate' => '19 December 2026',
            'weddingDay' => 'Saturday',
            'weddingTime' => '04:00 PM Onwards',
            'primaryVenue' => 'St. Xavier Cathedral & Garden Manor',
            'primaryCity' => 'Old Goa, India',
            'mapQuery' => 'Basilica of Bom Jesus Goa',
            'couplePhoto' => 'samples/chapel-couple-sample.png',
            'closingQuote' => 'So they are no longer two, but one flesh. Celebrate love, grace, and our forever after.',
            'rsvpTitle' => 'RSVP • Warmest Regards',
            'rsvpNames' => ["Thomas & Mary D'Souza", 'Joseph & Elena Fernandes'],
            'functions' => [
                ['name' => 'Candlelight Welcome Soiree', 'date' => '18 Dec 2026', 'time' => '06:30 PM', 'venue' => 'Villa Azure Verandah', 'dressCode' => 'Resort Linen & Soft Ivory'],
                ['name' => 'Holy Matrimony & Nuptial Mass', 'date' => '19 Dec 2026', 'time' => '04:00 PM', 'venue' => 'St. Xavier Cathedral', 'dressCode' => 'Formal Suits & Pastel Gowns'],
                ['name' => 'Starlight Champagne Reception', 'date' => '19 Dec 2026', 'time' => '07:30 PM', 'venue' => 'Seaside Glass Manor', 'dressCode' => 'Black Tie & Evening Chic'],
            ],
        ],
        'sample_rsvp' => ['Marcus & Claire Pinto', '+91 98220 77889', 'bride', 'yes', 2, ['Holy Matrimony & Nuptial Mass', 'Starlight Champagne Reception'], 'Cannot wait to celebrate in Old Goa!'],
    ],
];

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

$stmt = $pdo->prepare($sql);

foreach ($cards as $c) {
    $json = json_encode($c['props'], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $stmt->execute([
        $c['slug'],
        '',
        $pinHash,
        $c['religion'],
        $c['card_template'],
        $c['couple_title'],
        $c['groom_name'],
        $c['bride_name'],
        $c['wedding_date'],
        $c['primary_venue'],
        $json,
        $c['music_url'],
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

echo "Seeded " . count($cards) . " clean UTF-8mb4 cards (demo host passcode: {$passcode}).\n";
