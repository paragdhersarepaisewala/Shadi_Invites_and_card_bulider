<?php
// Pure PHP helper functions for Web Shadi Cards (loaded prior to template HTML output)

function shadi_safe_asset(string $path, string $fallback): string {
    $clean = ltrim(str_replace(['..', '\\'], ['', '/'], trim($path)), '/');
    if ($clean === '') {
        return $fallback;
    }
    if (strpos($clean, 'assets/') !== 0) {
        $clean = 'assets/' . $clean;
    }
    if (preg_match('/\.(mp4|webm|mov)$/i', $clean)) {
        return $fallback;
    }
    return $clean;
}

function shadi_maps_url(array $p, array $card): string {
    $query = trim((string)($p['mapQuery'] ?? ''));
    if ($query === '') {
        $venue = trim((string)($p['primaryVenue'] ?? $card['primary_venue'] ?? ''));
        $city = trim((string)($p['primaryCity'] ?? ''));
        $query = trim($venue . ($city !== '' ? ', ' . $city : ''));
    }
    return 'https://www.google.com/maps/search/?api=1&query=' . rawurlencode($query ?: 'India');
}

function shadi_detect_rtl(string $text): bool {
    return (bool)preg_match('/[\x{0600}-\x{06FF}\x{0750}-\x{077F}\x{FB50}-\x{FDFF}\x{FE70}-\x{FEFF}]/u', $text);
}
