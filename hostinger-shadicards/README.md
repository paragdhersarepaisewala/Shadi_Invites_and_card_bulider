# Shadi Cards Online Portal (Hostinger PHP + MySQL)

This folder (`hostinger-shadicards/`) is the **only part meant to be uploaded online**. The video generator (`Shagun Studio`) runs 100% offline on your Windows PC.

## 1. Hostinger Setup (Production)
1. In Hostinger **hPanel -> Databases -> MySQL Databases**, create a database and user.
2. Open **phpMyAdmin** and import `schema.sql` (and optionally `seed.sql` for sample cards).
3. Rename or create `config.local.php` next to `config.php`:
   ```php
   <?php
   define('DB_HOST', 'localhost');
   define('DB_NAME', 'u123456_shadicards');
   define('DB_USER', 'u123456_admin');
   define('DB_PASS', 'YOUR_STRONG_PASSWORD');
   define('PUBLISH_KEY', 'YOUR_SECRET_STUDIO_KEY');
   ```
4. Upload the entire contents of `hostinger-shadicards/` (including `assets/`, `api/`, `card.php`, `dashboard.php`, `index.php`) into `public_html/shadicards/` via File Manager or SFTP.
5. Share `https://yourdomain.com/shadicards/card.php?c=your-couple-slug` on WhatsApp.
6. Share `https://yourdomain.com/shadicards/dashboard.php?c=your-couple-slug` with your client along with their **Client PIN**.

## 2. Local Testing (Any Machine — No Laragon Required)
1. Start the built-in PHP server inside `hostinger-shadicards/`:
   ```sh
   php -S 127.0.0.1:8085 router.php
   ```
2. If MySQL is running on `127.0.0.1:3306`, it uses MySQL (`php seed_db.php` or `schema.sql` + `seed.sql`).
3. If MySQL/Laragon is **not** installed or running, `config.php` automatically falls back to a local SQLite database (`data/shadicards.sqlite`) and seeds the 6 sample cards on first load.
4. *(Optional Laragon)*: If Laragon is installed at `C:\laragon\www`, Shagun Studio automatically syncs `hostinger-shadicards/` to `C:\laragon\www\shadicards`.
