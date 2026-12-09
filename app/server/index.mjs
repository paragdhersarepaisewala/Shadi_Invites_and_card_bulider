import express from "express";
import multer from "multer";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(APP_ROOT, "..");
const PROJECT_ROOT = path.join(REPO_ROOT, "raea-studio", "projects", "shadi-invites");
const TEMPLATES_DIR = path.join(PROJECT_ROOT, "templates");
const ASSETS_DIR = path.join(PROJECT_ROOT, "assets");
const UPLOADS_DIR = path.join(ASSETS_DIR, "uploads");
const OUT_DIR = path.join(PROJECT_ROOT, "out", "web-renders");
const SAMPLES_DIR = path.join(PROJECT_ROOT, "out", "samples");
const EXPORT_DIR = path.join(PROJECT_ROOT, "out", "hostinger-exports");
const DRAFT_FILE = path.join(PROJECT_ROOT, "out", "studio-draft.json");
const PORTAL_DIR = path.join(REPO_ROOT, "hostinger-shadicards");
const LARAGON_DIR = "C:\\laragon\\www\\shadicards";
const DEFAULT_PORTAL_URL = "http://127.0.0.1:8085";
const COMFY_URL = process.env.COMFYUI_URL || "http://127.0.0.1:8188";
const PORT = Number(process.env.PORT || 3088);

let managedPhpChild = null;

function syncDirRecursive(srcDir, dstDir) {
  if (!fs.existsSync(srcDir)) return;
  fs.mkdirSync(dstDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name === "config.local.php") continue;
    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      syncDirRecursive(srcPath, dstPath);
    } else if (entry.isFile()) {
      let needsCopy = !fs.existsSync(dstPath);
      if (!needsCopy) {
        const sStat = fs.statSync(srcPath);
        const dStat = fs.statSync(dstPath);
        needsCopy = sStat.size !== dStat.size || sStat.mtimeMs > dStat.mtimeMs + 1000;
      }
      if (needsCopy) {
        fs.copyFileSync(srcPath, dstPath);
      }
    }
  }
}

function syncPortalFiles() {
  try {
    if (fs.existsSync(PORTAL_DIR) && fs.existsSync("C:\\laragon\\www")) {
      syncDirRecursive(PORTAL_DIR, LARAGON_DIR);
    }
  } catch (err) {
    console.warn("Portal sync warning:", err instanceof Error ? err.message : err);
  }
}

function findPhpBinary() {
  if (process.env.PHP_BIN && fs.existsSync(process.env.PHP_BIN)) return process.env.PHP_BIN;
  if (process.platform === "win32") {
    const laragonPhpRoot = "C:\\laragon\\bin\\php";
    if (fs.existsSync(laragonPhpRoot)) {
      const dirs = fs
        .readdirSync(laragonPhpRoot, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => path.join(laragonPhpRoot, d.name, "php.exe"))
        .filter((p) => fs.existsSync(p))
        .sort()
        .reverse();
      if (dirs.length > 0) return dirs[0];
    }
    const commonWinPaths = [
      "C:\\xampp\\php\\php.exe",
      "C:\\php\\php.exe",
      process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, "Programs", "php", "php.exe") : "",
      process.env.USERPROFILE ? path.join(process.env.USERPROFILE, "scoop", "apps", "php", "current", "php.exe") : "",
    ].filter(Boolean);
    for (const p of commonWinPaths) {
      if (fs.existsSync(p)) return p;
    }
  }
  return "php";
}

function normalizePortalUrl(rawUrl) {
  let u = String(rawUrl || DEFAULT_PORTAL_URL).trim();
  if (!u) return DEFAULT_PORTAL_URL;
  if (!/^https?:\/\//i.test(u)) {
    u = `http://${u}`;
  }
  u = u.split(/[?#]/)[0];
  u = u.replace(/\/(api\/(publish|rsvp)\.php|card\.php|dashboard\.php|index\.php)$/i, "");
  return u.replace(/\/+$/, "");
}

async function probePortal(baseUrl) {
  try {
    const r = await fetch(`${baseUrl}/api/rsvp.php`, { signal: AbortSignal.timeout(1500) });
    const data = await r.json().catch(() => null);
    if (data && typeof data === "object") {
      // HTTP 400 "Missing card slug" means PHP + MySQL connected cleanly
      const dbOk = r.status !== 500;
      return { reachable: true, dbOk, error: dbOk ? null : data.error || "MySQL error" };
    }
    return { reachable: r.status < 500, dbOk: r.status < 500, error: r.ok ? null : `HTTP ${r.status}` };
  } catch (err) {
    return { reachable: false, dbOk: false, error: err instanceof Error ? err.message : "Unreachable" };
  }
}

async function ensureLocalPhpPortal() {
  const probe = await probePortal(DEFAULT_PORTAL_URL);
  if (probe.reachable) return { started: true, alreadyRunning: true };
  if (!fs.existsSync(PORTAL_DIR)) return { started: false, error: "hostinger-shadicards folder missing" };

  const phpBin = findPhpBinary();
  const routerPath = path.join(PORTAL_DIR, "router.php");
  const args = fs.existsSync(routerPath)
    ? ["-S", "127.0.0.1:8085", "-t", PORTAL_DIR, routerPath]
    : ["-S", "127.0.0.1:8085", "-t", PORTAL_DIR];

  let spawnErr = null;
  try {
    if (!managedPhpChild || managedPhpChild.killed || managedPhpChild.exitCode !== null) {
      managedPhpChild = spawn(phpBin, args, { cwd: PORTAL_DIR, windowsHide: true, stdio: "ignore" });
      managedPhpChild.on("error", (err) => {
        spawnErr = err;
      });
    }
    for (let i = 0; i < 12; i++) {
      if (spawnErr) {
        return {
          started: false,
          error: `PHP CLI not found (${spawnErr.message}). Install PHP 8+ on PATH or set PHP_BIN.`,
        };
      }
      await new Promise((r) => setTimeout(r, 200));
      const p = await probePortal(DEFAULT_PORTAL_URL);
      if (p.reachable) return { started: true, alreadyRunning: false };
    }
    return { started: false, error: "Local PHP server did not respond on 127.0.0.1:8085" };
  } catch (err) {
    return { started: false, error: err instanceof Error ? err.message : "Failed to launch PHP" };
  }
}

for (const dir of [UPLOADS_DIR, OUT_DIR, SAMPLES_DIR, EXPORT_DIR, path.dirname(DRAFT_FILE)]) {
  fs.mkdirSync(dir, { recursive: true });
}

function readDraft() {
  if (!fs.existsSync(DRAFT_FILE)) return null;
  try {
    return JSON.parse(fs.readFileSync(DRAFT_FILE, "utf8"));
  } catch {
    return null;
  }
}

function writeDraft(payload) {
  const existing = readDraft() || {};
  const merged = {
    ...existing,
    ...payload,
    updatedAt: new Date().toISOString(),
  };
  fs.writeFileSync(DRAFT_FILE, JSON.stringify(merged, null, 2), "utf8");
  return merged;
}

const DEFAULT_PROPS = {
  templateId: "royal-courtyard",
  auspiciousHeader: "॥ शुभविवाह ॥",
  invocationShloka:
    "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  openingSubtitle: "Together with their families",
  hostLine:
    "Smt. Meera & Shri Rajesh Sharma request the honour of your presence at the auspicious wedding of",
  groomName: "Aarav",
  groomTitle: "Ayushman",
  groomParents: "S/o Smt. Meera & Shri Rajesh Sharma",
  brideName: "Ananya",
  brideTitle: "Ayushmati",
  brideParents: "D/o Smt. Kavita & Shri Vikram Verma",
  joinWord: "&",
  monogram: "AA",
  weddingDate: "12 December 2026",
  weddingDay: "Saturday",
  weddingTime: "07:00 PM Onwards",
  primaryVenue: "Rajwada Heritage Palace",
  primaryCity: "Udaipur, Rajasthan",
  functions: [
    {
      id: "ganesh-pujan",
      name: "Shri Ganesh Pujan",
      subtitle: "Auspicious Beginning",
      date: "10 December 2026",
      day: "Thursday",
      time: "11:00 AM",
      venue: "Sharma Residence",
      city: "Udaipur",
      dressCode: "Traditional Ethnic",
      theme: "courtyard",
    },
    {
      id: "haldi",
      name: "Sun Kissed Haldi",
      subtitle: "Phoolon Ki Holi",
      date: "11 December 2026",
      day: "Friday",
      time: "01:00 PM Onwards",
      venue: "Courtyard Lawn, Rajwada Palace",
      city: "Udaipur",
      dressCode: "Shades of Yellow",
      theme: "haldi",
    },
    {
      id: "sangeet",
      name: "Sangeet & Cocktail",
      subtitle: "An Evening of Music & Dance",
      date: "11 December 2026",
      day: "Friday",
      time: "07:30 PM Onwards",
      venue: "Starlight Darbar Hall",
      city: "Udaipur",
      dressCode: "Indo-Western Glam",
      theme: "sangeet",
    },
    {
      id: "wedding",
      name: "Shubh Vivah & Reception",
      subtitle: "Varmala, Pheras & Dinner",
      date: "12 December 2026",
      day: "Saturday",
      time: "07:00 PM Onwards",
      venue: "Rajwada Heritage Palace",
      city: "Udaipur, Rajasthan",
      dressCode: "Grace & Your Beautiful Smile",
      theme: "mandap",
    },
  ],
  closingQuote:
    "We can't wait to celebrate, laugh, dance, and make the prettiest memories with you all!",
  rsvpTitle: "RSVP • स्नेहीजन",
  rsvpNames: [
    "Rajesh & Meera Sharma",
    "Vikram & Kavita Verma",
    "Rohan, Priya & Entire Family",
  ],
  couplePhoto: "samples/couple-sample.png",
  groomPhoto: "samples/groom-sample.png",
  bridePhoto: "samples/bride-sample.png",
  crestImage: "indian/ganesha-mandala.png",
  musicTrack: "music/royal-shehnai.m4a",
};

const CURATED_MUSIC = [
  {
    id: "royal-shehnai",
    path: "music/royal-shehnai.m4a",
    title: "Royal Shehnai & Santoor",
    mood: "Classic Auspicious • 92 BPM",
    duration: "50s",
  },
  {
    id: "haldi-festive",
    path: "music/haldi-festive.m4a",
    title: "Festive Haldi Dholak & Flute",
    mood: "Joyful Folk • 112 BPM",
    duration: "50s",
  },
  {
    id: "sangeet-celebration",
    path: "music/sangeet-celebration.m4a",
    title: "Sangeet Celebration Groove",
    mood: "Upbeat Dance • 122 BPM",
    duration: "50s",
  },
  {
    id: "mandap-serenade",
    path: "music/mandap-serenade.m4a",
    title: "Romantic Mandap Sitar & Bansuri",
    mood: "Soulful & Regal • 84 BPM",
    duration: "50s",
  },
  {
    id: "nikah-serenade",
    path: "music/nikah-serenade.m4a",
    title: "Nikah Oud, Santoor & Flute",
    mood: "Mughal Crescent • 82 BPM",
    duration: "50s",
  },
  {
    id: "chapel-strings",
    path: "music/chapel-strings.m4a",
    title: "Chapel Strings & Harp Processional",
    mood: "Romantic Cathedral • 78 BPM",
    duration: "50s",
  },
];

function discoverTemplates() {
  if (!fs.existsSync(TEMPLATES_DIR)) return [];
  const entries = fs.readdirSync(TEMPLATES_DIR, { withFileTypes: true });
  const templates = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const metaPath = path.join(TEMPLATES_DIR, entry.name, "template.json");
    const editPath = path.join(TEMPLATES_DIR, entry.name, "edit.tsx");
    if (fs.existsSync(metaPath) && fs.existsSync(editPath)) {
      try {
        const meta = JSON.parse(fs.readFileSync(metaPath, "utf8"));
        templates.push({
          ...meta,
          id: meta.id || entry.name,
          entry: meta.entry || `templates/${entry.name}/edit.tsx`,
        });
      } catch (err) {
        console.error(`Failed reading template ${entry.name}:`, err.message);
      }
    }
  }
  return templates;
}

const uploadStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || "").toLowerCase() || ".png";
    const base = path
      .basename(file.originalname || "asset", ext)
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .slice(0, 32);
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

const upload = multer({
  storage: uploadStorage,
  limits: { fileSize: 50 * 1024 * 1024 },
});

const jobs = new Map();

function runExec(cmd, args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { cwd, windowsHide: true });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => (stdout += d.toString()));
    child.stderr.on("data", (d) => (stderr += d.toString()));
    child.on("error", reject);
    child.on("close", (code) => resolve({ code, stdout, stderr }));
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "10mb" }));

  // Serve media, rendered videos, and sample showcase videos
  app.use("/media", express.static(ASSETS_DIR));
  app.use("/renders", express.static(OUT_DIR));
  app.use("/samples", express.static(SAMPLES_DIR));

  // Sample showcase videos per template
  app.get("/api/samples", (_req, res) => {
    const tpls = discoverTemplates();
    const samples = tpls.map((t) => {
      const mp4 = path.join(SAMPLES_DIR, `${t.id}.mp4`);
      const sheet = path.join(SAMPLES_DIR, `${t.id}_sheet.jpg`);
      const exists = fs.existsSync(mp4);
      return {
        id: t.id,
        name: t.name,
        exists,
        sizeBytes: exists ? fs.statSync(mp4).size : 0,
        videoUrl: exists ? `/samples/${t.id}.mp4` : null,
        sheetUrl: fs.existsSync(sheet) ? `/samples/${t.id}_sheet.jpg` : null,
      };
    });
    res.json({ samples });
  });

  // Health & ComfyUI check
  app.get("/api/health", async (_req, res) => {
    let comfyOnline = false;
    try {
      const r = await fetch(`${COMFY_URL}/system_stats`, { signal: AbortSignal.timeout(1500) });
      comfyOnline = r.ok;
    } catch {
      comfyOnline = false;
    }
    res.json({ ok: true, comfyOnline, projectRoot: PROJECT_ROOT });
  });

  // Auto-discovered templates + saved draft (if any)
  app.get("/api/templates", (_req, res) => {
    res.json({
      templates: discoverTemplates(),
      defaultProps: DEFAULT_PROPS,
      savedDraft: readDraft(),
    });
  });

  // Explicit Draft Persistence (keeps last text & images across exports/reloads)
  app.get("/api/draft", (_req, res) => {
    res.json({ ok: true, draft: readDraft() });
  });

  app.post("/api/draft", (req, res) => {
    try {
      const body = req.body || {};
      const draft = writeDraft(body);
      res.json({ ok: true, draft });
    } catch (err) {
      res.status(500).json({ ok: false, error: err instanceof Error ? err.message : "Failed to save draft" });
    }
  });

  app.delete("/api/draft", (_req, res) => {
    try {
      if (fs.existsSync(DRAFT_FILE)) fs.unlinkSync(DRAFT_FILE);
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ ok: false, error: err instanceof Error ? err.message : "Failed to clear draft" });
    }
  });

  // Assets (Indian motifs, sample portraits, user uploads + converted vector/cutout history)
  app.get("/api/assets", (_req, res) => {
    const listDir = (sub, newestFirst = false) => {
      const full = path.join(ASSETS_DIR, sub);
      if (!fs.existsSync(full)) return [];
      const items = fs
        .readdirSync(full)
        .filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
        .map((f) => {
          const st = fs.statSync(path.join(full, f));
          const kind =
            sub === "uploads"
              ? f.startsWith("vector-")
                ? "vector"
                : f.startsWith("cutout-")
                ? "cutout"
                : "photo"
              : sub === "samples"
              ? "sample"
              : "motif";
          return {
            name: f,
            path: `${sub}/${f}`,
            url: `/media/${sub}/${f}`,
            kind,
            mtimeMs: st.mtimeMs,
            updatedAt: new Date(st.mtimeMs).toISOString(),
          };
        });
      if (newestFirst) {
        items.sort((a, b) => b.mtimeMs - a.mtimeMs);
      }
      return items.map(({ mtimeMs, ...rest }) => rest);
    };
    res.json({
      indian: listDir("indian"),
      samples: listDir("samples"),
      uploads: listDir("uploads", true),
    });
  });

  // Music tracks
  app.get("/api/music", (_req, res) => {
    const uploaded = fs.existsSync(UPLOADS_DIR)
      ? fs
          .readdirSync(UPLOADS_DIR)
          .filter((f) => /\.(mp3|m4a|wav|aac|flac|ogg)$/i.test(f))
          .map((f) => ({
            id: `upload-${f}`,
            path: `uploads/${f}`,
            title: f.replace(/^\d+-/, ""),
            mood: "Custom Uploaded Audio",
            duration: "Custom",
            url: `/media/uploads/${f}`,
          }))
      : [];
    res.json({
      tracks: [
        ...CURATED_MUSIC.map((t) => ({ ...t, url: `/media/${t.path}` })),
        ...uploaded,
      ],
    });
  });

  // File upload (images or custom music)
  app.post("/api/upload", upload.single("file"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });
    const relPath = `uploads/${req.file.filename}`;
    res.json({
      path: relPath,
      url: `/media/${relPath}`,
      filename: req.file.filename,
      size: req.file.size,
    });
  });

  // One-click ComfyUI BiRefNet background removal for uploaded photos
  app.post("/api/remove-bg", async (req, res) => {
    try {
      const { assetPath } = req.body || {};
      if (!assetPath || typeof assetPath !== "string") {
        return res.status(400).json({ error: "Missing assetPath" });
      }
      const absInput = path.resolve(ASSETS_DIR, assetPath);
      if (!absInput.startsWith(ASSETS_DIR) || !fs.existsSync(absInput)) {
        return res.status(404).json({ error: "Asset file not found" });
      }

      // 1. Upload image to ComfyUI /upload/image
      const fileBuf = fs.readFileSync(absInput);
      const form = new FormData();
      form.append(
        "image",
        new Blob([fileBuf], { type: "image/png" }),
        path.basename(absInput)
      );
      form.append("overwrite", "true");

      const upResp = await fetch(`${COMFY_URL}/upload/image`, {
        method: "POST",
        body: form,
      });
      if (!upResp.ok) {
        return res.status(502).json({ error: "ComfyUI upload failed" });
      }
      const upJson = await upResp.json();
      const comfyFilename = upJson.name;

      // 2. Submit LoadImage -> PixaromaRemoveBackground -> SaveImage
      const prefix = `shadi_cutout_${Date.now()}`;
      const promptGraph = {
        "1": {
          class_type: "LoadImage",
          inputs: { image: comfyFilename },
        },
        "2": {
          class_type: "PixaromaRemoveBackground",
          inputs: { image: ["1", 0], model: "birefnet.safetensors" },
        },
        "3": {
          class_type: "SaveImage",
          inputs: { images: ["2", 0], filename_prefix: prefix },
        },
      };

      const qResp = await fetch(`${COMFY_URL}/prompt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: promptGraph }),
      });
      if (!qResp.ok) {
        return res.status(502).json({ error: "ComfyUI prompt failed" });
      }
      const { prompt_id: pid } = await qResp.json();

      // 3. Poll history up to 45s
      let outItem = null;
      for (let i = 0; i < 90; i++) {
        await new Promise((r) => setTimeout(r, 500));
        const hResp = await fetch(`${COMFY_URL}/history/${pid}`);
        if (!hResp.ok) continue;
        const hJson = await hResp.json();
        if (hJson[pid]?.outputs?.["3"]?.images?.[0]) {
          outItem = hJson[pid].outputs["3"].images[0];
          break;
        }
        if (hJson[pid]?.status?.status_str === "error") {
          return res.status(500).json({ error: "ComfyUI BiRefNet error" });
        }
      }
      if (!outItem) {
        return res.status(504).json({ error: "ComfyUI background removal timed out" });
      }

      // 4. Download cutout PNG into assets/uploads/
      const qs = new URLSearchParams({
        filename: outItem.filename,
        subfolder: outItem.subfolder || "",
        type: outItem.type || "output",
      });
      const imgResp = await fetch(`${COMFY_URL}/view?${qs}`);
      const outBuf = Buffer.from(await imgResp.arrayBuffer());
      const outName = `cutout-${Date.now()}.png`;
      const outPath = path.join(UPLOADS_DIR, outName);
      fs.writeFileSync(outPath, outBuf);

      res.json({
        path: `uploads/${outName}`,
        url: `/media/uploads/${outName}`,
      });
    } catch (err) {
      res.status(503).json({
        error: `ComfyUI unavailable (${err.message}). Make sure ComfyUI is running on ${COMFY_URL}.`,
      });
    }
  });

  // One-click ComfyUI Flux2-Klein Vector-Art Stylization workflow for uploaded wedding portraits
  app.post("/api/stylize-photo", async (req, res) => {
    try {
      const { assetPath, style = "royal-indian", removeBg = true } = req.body || {};
      if (!assetPath || typeof assetPath !== "string") {
        return res.status(400).json({ error: "Missing assetPath" });
      }
      const absInput = path.resolve(ASSETS_DIR, assetPath);
      if (!absInput.startsWith(ASSETS_DIR) || !fs.existsSync(absInput)) {
        return res.status(404).json({ error: "Asset file not found" });
      }

      const stylePrompts = {
        "royal-indian":
          "Convert the person or couple in this reference photo into a bespoke luxury Indian royal flat vector and warm gouache wedding illustration preserving their exact facial identity, features, expression, hairstyle, pose, and attire cleanly isolated on a flat pure solid white #FFFFFF studio background, crisp editorial ink outlines, rich warm gold filigree highlights, smooth clean vector colors, no text, no watermark",
        "nikah-mughal":
          "Convert the person or couple in this reference photo into a luxury Mughal emerald and ivory filigree editorial vector wedding illustration preserving their exact facial identity, features, expression, pose, and ceremonial outfits cleanly isolated on a flat pure solid white #FFFFFF studio background, crisp vector linework, antique gold accents, no text, no watermark",
        "chapel-botanical":
          "Convert the person or couple in this reference photo into a romantic fine-art botanical watercolor and crisp ink vector wedding illustration preserving their exact facial identity, features, expression, pose, and formal wedding attire cleanly isolated on a flat pure solid white #FFFFFF studio background, soft luminous warmth, no text, no watermark",
      };
      const promptText = stylePrompts[style] || stylePrompts["royal-indian"];

      // 1. Upload input image to ComfyUI /upload/image
      const fileBuf = fs.readFileSync(absInput);
      const form = new FormData();
      form.append("image", new Blob([fileBuf], { type: "image/png" }), path.basename(absInput));
      form.append("overwrite", "true");
      const upResp = await fetch(`${COMFY_URL}/upload/image`, { method: "POST", body: form });
      if (!upResp.ok) return res.status(502).json({ error: "ComfyUI image upload failed" });
      const { name: comfyFilename } = await upResp.json();

      // 2. Identity-preserving Flux2-Klein ReferenceLatent style-transfer graph
      const seed = Math.floor(Math.random() * 9000000) + 100000;
      const prefix = `shadi_vector_${Date.now()}`;
      const promptGraph = {
        "1": { class_type: "LoadImage", inputs: { image: comfyFilename } },
        "2": {
          class_type: "ImageScaleToTotalPixels",
          inputs: { image: ["1", 0], upscale_method: "lanczos", megapixels: 0.85, resolution_steps: 16 },
        },
        "3": { class_type: "GetImageSize", inputs: { image: ["2", 0] } },
        "10": { class_type: "UNETLoader", inputs: { unet_name: "flux-2-klein-9b-fp8mixed.safetensors", weight_dtype: "default" } },
        "11": { class_type: "CLIPLoader", inputs: { clip_name: "qwen_3_8b_fp8mixed.safetensors", type: "flux2", device: "default" } },
        "12": { class_type: "VAELoader", inputs: { vae_name: "flux2-vae.safetensors" } },
        "13": { class_type: "VAEEncode", inputs: { pixels: ["2", 0], vae: ["12", 0] } },
        "14": { class_type: "CLIPTextEncode", inputs: { text: promptText, clip: ["11", 0] } },
        "15": { class_type: "ReferenceLatent", inputs: { conditioning: ["14", 0], latent: ["13", 0] } },
        "16": { class_type: "ConditioningZeroOut", inputs: { conditioning: ["14", 0] } },
        "17": { class_type: "EmptyFlux2LatentImage", inputs: { width: ["3", 0], height: ["3", 1], batch_size: 1 } },
        "18": { class_type: "KSamplerSelect", inputs: { sampler_name: "euler" } },
        "19": { class_type: "Flux2Scheduler", inputs: { steps: 8, width: ["3", 0], height: ["3", 1] } },
        "20": { class_type: "CFGGuider", inputs: { cfg: 1.0, model: ["10", 0], positive: ["15", 0], negative: ["16", 0] } },
        "21": { class_type: "RandomNoise", inputs: { noise_seed: seed } },
        "22": {
          class_type: "SamplerCustomAdvanced",
          inputs: { noise: ["21", 0], guider: ["20", 0], sampler: ["18", 0], sigmas: ["19", 0], latent_image: ["17", 0] },
        },
        "23": { class_type: "VAEDecode", inputs: { samples: ["22", 0], vae: ["12", 0] } },
      };

      if (removeBg) {
        promptGraph["24"] = {
          class_type: "PixaromaRemoveBackground",
          inputs: { image: ["23", 0], model: "birefnet.safetensors" },
        };
        promptGraph["25"] = { class_type: "SaveImage", inputs: { images: ["24", 0], filename_prefix: prefix } };
      } else {
        promptGraph["25"] = { class_type: "SaveImage", inputs: { images: ["23", 0], filename_prefix: prefix } };
      }

      const qResp = await fetch(`${COMFY_URL}/prompt`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: promptGraph }),
      });
      if (!qResp.ok) {
        const errTxt = await qResp.text();
        return res.status(502).json({ error: `ComfyUI prompt failed: ${errTxt}` });
      }
      const { prompt_id: pid } = await qResp.json();

      let outItem = null;
      for (let i = 0; i < 180; i++) {
        await new Promise((r) => setTimeout(r, 500));
        const hResp = await fetch(`${COMFY_URL}/history/${pid}`);
        if (!hResp.ok) continue;
        const hJson = await hResp.json();
        if (hJson[pid]?.outputs?.["25"]?.images?.[0]) {
          outItem = hJson[pid].outputs["25"].images[0];
          break;
        }
        if (hJson[pid]?.status?.status_str === "error") {
          return res.status(500).json({ error: "ComfyUI vector stylization failed" });
        }
      }
      if (!outItem) return res.status(504).json({ error: "ComfyUI stylization timed out" });

      const qs = new URLSearchParams({
        filename: outItem.filename,
        subfolder: outItem.subfolder || "",
        type: outItem.type || "output",
      });
      const imgResp = await fetch(`${COMFY_URL}/view?${qs}`);
      const outBuf = Buffer.from(await imgResp.arrayBuffer());
      const outName = `vector-${Date.now()}.png`;
      fs.writeFileSync(path.join(UPLOADS_DIR, outName), outBuf);

      res.json({ path: `uploads/${outName}`, url: `/media/uploads/${outName}`, style });
    } catch (err) {
      res.status(503).json({
        error: `ComfyUI stylize unavailable (${err.message}). Ensure ComfyUI is running on ${COMFY_URL}.`,
      });
    }
  });

  // Trigger raea GPU render
  app.post("/api/render", (req, res) => {
    const { templateId, props, quality = "high" } = req.body || {};
    const templates = discoverTemplates();
    const tpl = templates.find((t) => t.id === templateId);
    if (!tpl) {
      return res.status(404).json({ error: `Unknown template: ${templateId}` });
    }

    const jobId = `invite-${Date.now()}`;
    const mergedProps = { ...DEFAULT_PROPS, ...(props || {}), templateId: tpl.id };
    writeDraft({ form: mergedProps, selectedTemplateId: tpl.id });
    const propsFile = path.join(OUT_DIR, `${jobId}.props.json`);
    const rawMp4 = path.join(OUT_DIR, `${jobId}.raw.mp4`);
    const finalMp4 = path.join(OUT_DIR, `${jobId}.mp4`);
    const shareMp4 = path.join(OUT_DIR, `${jobId}-whatsapp.mp4`);
    const metaFile = path.join(OUT_DIR, `${jobId}.meta.json`);

    fs.writeFileSync(propsFile, JSON.stringify(mergedProps, null, 2));

    const totalFrames = Math.round((tpl.durationSeconds || 36) * (tpl.fps || 30));
    const job = {
      id: jobId,
      templateId: tpl.id,
      templateName: tpl.name,
      coupleTitle: `${mergedProps.groomName} & ${mergedProps.brideName}`,
      weddingDate: mergedProps.weddingDate,
      status: "rendering",
      progress: 2,
      totalFrames,
      logs: [`Starting raea GPU render for ${tpl.name}...`],
      startedAt: Date.now(),
      finishedAt: null,
      videoUrl: null,
      shareUrl: null,
      error: null,
    };
    jobs.set(jobId, job);

    const args = [
      "render",
      tpl.entry,
      "--props",
      propsFile,
      "-o",
      rawMp4,
      "--quality",
      quality === "master" ? "master" : quality === "draft" ? "draft" : "high",
      "--despite",
      "loudness",
      "User-selected music mix",
    ];

    const child = spawn("raea", args, { cwd: PROJECT_ROOT, windowsHide: true });

    const pushLog = (chunk) => {
      const lines = chunk
        .toString()
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      for (const line of lines) {
        job.logs.push(line);
        if (job.logs.length > 80) job.logs.shift();
        const m = line.match(/(\d+)\s*\/\s*(\d+)/);
        if (m) {
          const cur = Number(m[1]);
          const tot = Number(m[2]) || totalFrames;
          job.progress = Math.min(88, Math.max(5, Math.round((cur / tot) * 85)));
        }
      }
    };

    child.stdout.on("data", pushLog);
    child.stderr.on("data", pushLog);

    child.on("error", (err) => {
      job.status = "failed";
      job.error = err.message;
      job.finishedAt = Date.now();
    });

    child.on("close", async (code) => {
      if (!fs.existsSync(rawMp4)) {
        job.status = "failed";
        job.error = `raea exited with code ${code} and produced no MP4`;
        job.finishedAt = Date.now();
        return;
      }

      job.progress = 90;
      job.logs.push("Optimizing H.264 + AAC faststart for WhatsApp & web playback...");

      try {
        // Remux video + encode AAC audio for universal playback (WhatsApp, iOS, Safari, Chrome)
        await runExec(
          "ffmpeg",
          [
            "-y",
            "-i",
            rawMp4,
            "-c:v",
            "copy",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-movflags",
            "+faststart",
            finalMp4,
          ],
          PROJECT_ROOT
        );

        job.progress = 95;
        // Generate compact WhatsApp-friendly 720p share copy (H.264 + AAC faststart)
        const shareRaw = path.join(OUT_DIR, `${jobId}-share.raw.mp4`);
        await runExec(
          "raea",
          ["media", "share", finalMp4, "-o", shareRaw, "--kbps", "2400", "--height", "1280"],
          PROJECT_ROOT
        );
        if (fs.existsSync(shareRaw)) {
          await runExec(
            "ffmpeg",
            ["-y", "-i", shareRaw, "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", shareMp4],
            PROJECT_ROOT
          );
          try {
            fs.unlinkSync(shareRaw);
          } catch {}
        }

        try {
          fs.unlinkSync(rawMp4);
        } catch {}

        job.status = "completed";
        job.progress = 100;
        job.finishedAt = Date.now();
        job.videoUrl = `/renders/${jobId}.mp4`;
        job.shareUrl = fs.existsSync(shareMp4) ? `/renders/${jobId}-whatsapp.mp4` : job.videoUrl;
        job.logs.push("Done! Invitation video is ready.");

        fs.writeFileSync(
          metaFile,
          JSON.stringify(
            {
              id: job.id,
              templateId: job.templateId,
              templateName: job.templateName,
              coupleTitle: job.coupleTitle,
              weddingDate: job.weddingDate,
              createdAt: new Date(job.startedAt).toISOString(),
              durationMs: job.finishedAt - job.startedAt,
              videoUrl: job.videoUrl,
              shareUrl: job.shareUrl,
            },
            null,
            2
          )
        );
      } catch (err) {
        job.status = "failed";
        job.error = err.message;
        job.finishedAt = Date.now();
      }
    });

    res.json({ jobId });
  });

  app.get("/api/render/:jobId", (req, res) => {
    const job = jobs.get(req.params.jobId);
    if (!job) return res.status(404).json({ error: "Render job not found" });
    res.json(job);
  });

  // Check (and optionally auto-start) the PHP Shadi Cards portal
  app.get("/api/portal-health", async (req, res) => {
    const rawUrl = typeof req.query.url === "string" ? req.query.url : DEFAULT_PORTAL_URL;
    let cleanUrl = normalizePortalUrl(rawUrl);
    const isLocal8085 = /^https?:\/\/(127\.0\.0\.1|localhost):8085$/i.test(cleanUrl);
    if (isLocal8085) {
      cleanUrl = DEFAULT_PORTAL_URL;
      if (req.query.autoStart !== "0") {
        syncPortalFiles();
        await ensureLocalPhpPortal();
      }
    }
    const status = await probePortal(cleanUrl);
    res.json({ ok: status.reachable && status.dbOk, portalUrl: cleanUrl, ...status });
  });

  // Publish / Export Online Shadi Card (Web-only responsive HTML/PHP + MySQL; decoupled from Video MP4s)
  app.post("/api/export-card", async (req, res) => {
    try {
      const {
        slug: rawSlug,
        clientPin = "",
        religion = "hindu",
        cardTemplate = "hindu-royal",
        props = DEFAULT_PROPS,
        portalUrl: rawPortalUrl = DEFAULT_PORTAL_URL,
        publishKey = process.env.SHADI_PUBLISH_KEY || "shagun-local-publish-key",
      } = req.body || {};

      const pin = String(clientPin || "").trim();
      if (pin.length < 4) {
        return res.status(400).json({ ok: false, error: "Host passcode must be at least 4 characters." });
      }

      let cleanPortalUrl = normalizePortalUrl(rawPortalUrl);
      const isLocal8085 = /^https?:\/\/(127\.0\.0\.1|localhost):8085$/i.test(cleanPortalUrl);
      if (isLocal8085) {
        cleanPortalUrl = DEFAULT_PORTAL_URL;
      }

      const baseSlug =
        String(rawSlug || "")
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "") ||
        `${props.groomName || "groom"}-weds-${props.brideName || "bride"}`
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
      const slug = baseSlug || `invite-${Date.now()}`;
      writeDraft({
        form: props,
        pubCardStyle: cardTemplate,
        pubReligion: religion,
        pubSlug: slug,
        pubPortalUrl: cleanPortalUrl,
      });

      // Keep Laragon directory synced with hostinger-shadicards & stage uploaded assets
      syncPortalFiles();
      const pkgDir = path.join(EXPORT_DIR, slug);
      fs.mkdirSync(path.join(pkgDir, "assets", "uploads"), { recursive: true });

      // Copy custom uploaded / ComfyUI vector-art images & audio referenced in props if under assets/uploads/
      for (const slot of ["couplePhoto", "groomPhoto", "bridePhoto", "crestImage", "musicTrack"]) {
        const val = props?.[slot];
        if (typeof val === "string" && val.startsWith("uploads/")) {
          const srcAsset = path.join(ASSETS_DIR, val);
          if (fs.existsSync(srcAsset)) {
            const pkgDst = path.join(pkgDir, "assets", val);
            fs.mkdirSync(path.dirname(pkgDst), { recursive: true });
            fs.copyFileSync(srcAsset, pkgDst);
            for (const rootTarget of [PORTAL_DIR, LARAGON_DIR]) {
              if (fs.existsSync(rootTarget)) {
                const dstAsset = path.join(rootTarget, "assets", val);
                fs.mkdirSync(path.dirname(dstAsset), { recursive: true });
                fs.copyFileSync(srcAsset, dstAsset);
              }
            }
          }
        }
      }

      const musicRelUrl = props?.musicTrack ? `assets/${String(props.musicTrack).replace(/^\/+/, "")}` : "";
      const escSql = (v) => `'${String(v ?? "").replace(/\\/g, "\\\\").replace(/'/g, "''")}'`;
      const coupleTitle = `${props.groomName || "Groom"} & ${props.brideName || "Bride"}`;
      const cfgJson = JSON.stringify(props);

      const sqlContent = `SET NAMES utf8mb4;
USE \`shadicards\`;
INSERT INTO \`cards\` (\`slug\`, \`client_pin\`, \`religion\`, \`card_template\`, \`couple_title\`, \`groom_name\`, \`bride_name\`, \`wedding_date\`, \`primary_venue\`, \`config_json\`, \`video_url\`, \`music_url\`)
VALUES (
  ${escSql(slug)},
  ${escSql(pin)},
  ${escSql(religion)},
  ${escSql(cardTemplate)},
  ${escSql(coupleTitle)},
  ${escSql(props.groomName || "Groom")},
  ${escSql(props.brideName || "Bride")},
  ${escSql(props.weddingDate || "")},
  ${escSql(props.primaryVenue || "")},
  ${escSql(cfgJson)},
  NULL,
  ${musicRelUrl ? escSql(musicRelUrl) : "NULL"}
)
ON DUPLICATE KEY UPDATE
  \`client_pin\` = VALUES(\`client_pin\`),
  \`religion\` = VALUES(\`religion\`),
  \`card_template\` = VALUES(\`card_template\`),
  \`couple_title\` = VALUES(\`couple_title\`),
  \`groom_name\` = VALUES(\`groom_name\`),
  \`bride_name\` = VALUES(\`bride_name\`),
  \`wedding_date\` = VALUES(\`wedding_date\`),
  \`primary_venue\` = VALUES(\`primary_venue\`),
  \`config_json\` = VALUES(\`config_json\`),
  \`video_url\` = NULL,
  \`music_url\` = VALUES(\`music_url\`);
`;

      const sqlFile = path.join(pkgDir, `seed-${slug}.sql`);
      fs.writeFileSync(sqlFile, sqlContent, "utf8");
      fs.writeFileSync(path.join(pkgDir, "card-export.json"), JSON.stringify({ slug, religion, cardTemplate, props, musicRelUrl }, null, 2));

      if (isLocal8085) {
        await ensureLocalPhpPortal();
      }

      const publishPayload = JSON.stringify({
        slug,
        client_pin: pin,
        religion,
        card_template: cardTemplate,
        props,
        music_url: musicRelUrl,
      });

      const tryPublish = async (targetBase) => {
        const endpoint = `${targetBase}/api/publish.php`;
        const pubRes = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Publish-Key": publishKey,
          },
          body: publishPayload,
          signal: AbortSignal.timeout(5000),
        });
        const pubJson = await pubRes.json().catch(() => null);
        if (pubRes.ok && pubJson?.ok) {
          return { ok: true, base: targetBase, error: null };
        }
        return { ok: false, base: targetBase, error: pubJson?.error || `Portal returned HTTP ${pubRes.status}` };
      };

      let publishedLive = false;
      let portalError = null;
      let activePortalBase = cleanPortalUrl;

      const candidateUrls = [cleanPortalUrl];
      if (isLocal8085) {
        candidateUrls.push("http://localhost/shadicards", "http://shadicards.test");
      }

      for (const candidate of candidateUrls) {
        try {
          const attempt = await tryPublish(candidate);
          if (attempt.ok) {
            publishedLive = true;
            activePortalBase = attempt.base;
            portalError = null;
            break;
          }
          if (!portalError) portalError = attempt.error;
        } catch (err) {
          if (!portalError) {
            portalError = err instanceof Error ? err.message : "Could not reach PHP portal";
          }
        }
      }

      const cardUrl = `${activePortalBase}/card.php?c=${encodeURIComponent(slug)}`;
      const dashboardUrl = `${activePortalBase}/dashboard.php?c=${encodeURIComponent(slug)}`;
      const portalHomeUrl = `${activePortalBase}/index.php`;

      res.json({
        ok: true,
        slug,
        exportDir: pkgDir,
        sqlFile,
        sqlContent,
        publishedLive,
        portalError,
        portalUrl: activePortalBase,
        portalHomeUrl,
        cardUrl,
        dashboardUrl,
      });
    } catch (err) {
      res.status(500).json({ ok: false, error: err instanceof Error ? err.message : "Export failed" });
    }
  });

  app.get("/api/renders", (_req, res) => {
    if (!fs.existsSync(OUT_DIR)) return res.json({ renders: [] });
    const metas = fs
      .readdirSync(OUT_DIR)
      .filter((f) => f.endsWith(".meta.json"))
      .map((f) => {
        try {
          return JSON.parse(fs.readFileSync(path.join(OUT_DIR, f), "utf8"));
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
    res.json({ renders: metas });
  });

  // Frontend: Vite middleware in dev, static dist in production
  if (process.env.NODE_ENV === "production" || process.argv.includes("--prod")) {
    const distDir = path.join(APP_ROOT, "dist");
    app.use(express.static(distDir));
    app.get("/{*path}", (_req, res) => res.sendFile(path.join(distDir, "index.html")));
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      root: APP_ROOT,
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  syncPortalFiles();
  ensureLocalPhpPortal().then((st) => {
    if (st.started) {
      console.log(`PHP Shadi Cards Portal ready at ${DEFAULT_PORTAL_URL}`);
    }
  });

  app.listen(PORT, () => {
    console.log(`Shagun Studio running at http://localhost:${PORT}`);
  });
}

startServer();
