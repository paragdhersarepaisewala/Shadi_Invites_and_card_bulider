# Shagun Studio — Shadi Invites & Interactive Card Builder

A full-stack Indian wedding ("Shadi") invitation studio with two integrated publishing tracks:

1. **9:16 Animated Video Invitations** — React + TypeScript motion-graphics templates rendered on GPU via **raea** and optimized with **FFmpeg** for WhatsApp, Instagram Reels, and YouTube Shorts (`1080x1920`).
2. **Interactive Web Shadi Cards & RSVP Portal** — Responsive **PHP** digital invitation cards with animated cultural openings (jharokha gates, velvet theatre curtains, wax-seal envelopes, mashrabiya lattice doors, gate-fold booklets), background music, add-to-calendar links, guest RSVP submission, and PIN-protected host attendance dashboards (`hostinger-shadicards/`). Runs **out of the box with zero Laragon or MySQL setup** (uses automatic local SQLite fallback when MySQL is not running), and uses **MySQL** seamlessly on Hostinger or when local MySQL is active.
3. **Optional Local AI Photo Processing** — One-click background removal (**ComfyUI** + BiRefNet) and identity-preserving wedding vector portrait stylization (**ComfyUI** + Flux2-Klein).

---

## Project Structure

```text
.
├── app/                                  # React + Vite frontend & Express backend (port 3088)
│   ├── server/index.mjs                  # Studio API: templates, uploads, ComfyUI, raea render, portal publish
│   ├── src/                              # Studio editor UI & live preview
│   └── package.json
├── raea-studio/                          # raea monorepo workspace
│   └── projects/shadi-invites/
│       ├── templates/                    # 7 animated 9:16 video templates (template.json + edit.tsx)
│       ├── components/                   # Shared Indian motifs & TypeScript types
│       └── assets/                       # Indian artwork, fonts, music (.m4a/.wav/raw), samples & uploads
├── hostinger-shadicards/                 # Standalone PHP web card & RSVP portal (MySQL or auto-SQLite)
│   ├── api/                              # publish.php & rsvp.php JSON endpoints
│   ├── templates/                        # PHP card templates (Hindu, Muslim Nikah, Christian Vows)
│   ├── schema.sql                        # MySQL schema (cards, rsvps, login_attempts)
│   ├── seed.sql / seed_db.php            # Sample cards & CLI seeder (MySQL + SQLite)
│   └── config.php                        # DB & publish key config (auto-detects MySQL vs SQLite)
└── start-studio.bat                      # Windows one-click launcher (auto-installs npm deps)
```

---

## Prerequisites

### Required (Core Studio UI)
- **Node.js** v18+ (tested with v25.x) and **npm**

### Required for 9:16 Video Rendering
- **raea CLI** (`raea` available on `PATH`) — renders the TSX motion compositions
- **FFmpeg** (`ffmpeg` available on `PATH`) — remuxes H.264 + AAC `+faststart` and WhatsApp-ready share copies

### Required for Interactive Web Cards & RSVP Portal
- **PHP 8+** (`php` on `PATH`, or set `PHP_BIN`; auto-detects standard Windows PHP paths and Laragon if present)
- **No Laragon or MySQL required locally:** If MySQL is not running on `127.0.0.1:3306`, the portal automatically creates and seeds a local SQLite database (`hostinger-shadicards/data/shadicards.sqlite`) with 6 demo cards (demo host passcode: `Shagun@2026`).
- If **MySQL / MariaDB** *is* running locally (Laragon, XAMPP, Docker, etc.), it automatically uses MySQL instead.

### Optional (AI Photo Cutout & Vector Portrait Stylization)
- **ComfyUI** running locally on `http://127.0.0.1:8188` (configurable via `COMFYUI_URL`) with:
  - `PixaromaRemoveBackground` node + `birefnet.safetensors` for one-click **Remove BG**
  - Flux2-Klein workflow models (`flux-2-klein-9b-fp8mixed.safetensors`, `qwen_3_8b_fp8mixed.safetensors`, `flux2-vae.safetensors`) for **Vector Stylize**

---

## Installation

1. **Clone the repository:**
   ```sh
   git clone https://github.com/paragdhersarepaisewala/Shadi_Invites_and_card_bulider.git
   cd Shadi_Invites_and_card_bulider
   ```

2. **Install Studio dependencies:**
   ```sh
   cd app
   npm install
   ```

3. **(Optional) Pre-seed the database manually:**
   When using local SQLite (default when no MySQL is running), the 6 sample cards are seeded automatically on first load. If you want to initialize MySQL (or re-seed manually), run:
   ```sh
   cd ../hostinger-shadicards
   php seed_db.php
   ```
   *(Demo host dashboard passcode for seeded cards: `Shagun@2026`.)*

---

## Running the App

### Development Mode

**Windows (one-click):**
Double-click `start-studio.bat` in the repository root. It installs `app/node_modules` automatically if missing, starts the server, and opens `http://localhost:3088`.

**Cross-platform (Windows / macOS / Linux):**
```sh
cd app
npm run dev
```
Then open **http://localhost:3088** in your browser.

In dev mode, the Express server (`app/server/index.mjs`) serves:
- The Vite React Studio UI on `http://localhost:3088`
- Media, templates, render jobs, and ComfyUI endpoints under `/api/*`
- Auto-started local PHP Shadi Cards Portal on `http://127.0.0.1:8085` (when `php` is installed)

### Production Build (Studio App)

```sh
cd app
npm run build
npm start
```

### Standalone PHP Web Portal (Without Studio)

You can also run the web cards portal directly on any computer with PHP 8+ (no Laragon or MySQL needed):
```sh
cd hostinger-shadicards
php -S 127.0.0.1:8085 router.php
```
Open **http://127.0.0.1:8085** to browse published cards, submit guest RSVPs, or log in to `dashboard.php?c=<slug>`.

---

## Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3088` | Port for Shagun Studio Express + Vite server |
| `COMFYUI_URL` | `http://127.0.0.1:8188` | Local ComfyUI API endpoint |
| `PHP_BIN` | Auto-detected (`PATH`, standard Windows paths, or Laragon) | Path to PHP CLI binary |
| `SHADI_DB_DRIVER` | `auto` | `auto` (MySQL if running, else SQLite), `mysql`, or `sqlite` |
| `SHADI_SQLITE_PATH` | `hostinger-shadicards/data/shadicards.sqlite` | SQLite database file path when using SQLite |
| `SHADI_DB_HOST` | `127.0.0.1` | MySQL host for `hostinger-shadicards` |
| `SHADI_DB_PORT` | `3306` | MySQL port |
| `SHADI_DB_NAME` | `shadicards` | MySQL database name |
| `SHADI_DB_USER` | `root` | MySQL username |
| `SHADI_DB_PASS` | `""` | MySQL password |
| `SHADI_PUBLISH_KEY` | `shagun-local-publish-key` | Shared key (`X-Publish-Key`) between Studio and `api/publish.php` |

---

## Included Templates & Styles

### Animated Video Templates (`raea-studio/projects/shadi-invites/templates/`)
- `royal-courtyard` — **Royal Courtyard • शुभविवाह** (36s, 9:16)
- `crimson-scroll` — **Rajwada Crimson Scroll** (36s, 9:16)
- `heritage-utsav` — **Heritage Palace • Multi-Function Suite** (48s, 9:16)
- `pastel-floral-garden` — **Pastel Rose & Ivory Garden** (36s, 9:16)
- `emerald-sangeet-glam` — **Emerald & Gold Royal Sangeet** (36s, 9:16)
- `nikah-royal-crescent` — **Nikah Royal Crescent • نكاح** (36s, 9:16)
- `christian-ivory-vows` — **Chapel Ivory Vows • Holy Matrimony** (36s, 9:16)

### Interactive Web Card Styles (`hostinger-shadicards/templates/`)
- **Hindu:** `hindu-royal` (Palace Courtyard Gates), `hindu-crimson` (Rajwada Silk Theatre), `pastel-garden` (Blush Botanical Envelope), `emerald-sangeet` (Starlight Sangeet Gala)
- **Muslim:** `muslim-nikah` (Mughal Emerald Mashrabiya), `muslim-ivory` (Pearl Marble Sanctuary)
- **Christian:** `christian-vows` (Cathedral Gate-Fold), `christian-rose` (Blush Manor Chapel)

---

## Deploying the Web Portal to Hostinger

Only `hostinger-shadicards/` needs to be uploaded to web hosting (the video studio runs locally):

1. Create a MySQL database & user in Hostinger **hPanel -> Databases -> MySQL Databases**.
2. Import `hostinger-shadicards/schema.sql` (and optionally `seed.sql`) via **phpMyAdmin**.
3. Create `hostinger-shadicards/config.local.php` (gitignored):
   ```php
   <?php
   define('DB_HOST', 'localhost');
   define('DB_NAME', 'u123456_shadicards');
   define('DB_USER', 'u123456_admin');
   define('DB_PASS', 'YOUR_STRONG_PASSWORD');
   define('PUBLISH_KEY', 'YOUR_SECRET_STUDIO_KEY');
   ```
4. Upload the contents of `hostinger-shadicards/` to `public_html/shadicards/` (or your domain root).
5. In Shagun Studio, enter your live Portal URL and Publish Key to publish cards directly online.

---

## Adding New Video Templates

Drop a new folder inside `raea-studio/projects/shadi-invites/templates/<template-id>/` containing `template.json` and `edit.tsx` (reusing components in `components/IndianMotifs.tsx` and `components/Types.ts`). See [templates/README.md](raea-studio/projects/shadi-invites/templates/README.md) for the schema. Click **Reload Templates** in the web app — no server restart required.
