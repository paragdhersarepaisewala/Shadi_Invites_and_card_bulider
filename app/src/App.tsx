import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Download,
  ExternalLink,
  Film,
  FolderPlus,
  Globe,
  Heart,
  Image as ImageIcon,
  Loader2,
  Music,
  Play,
  PlayCircle,
  Plus,
  RefreshCw,
  Scissors,
  Sparkles,
  Square,
  Trash2,
  Upload,
  Users,
  Video,
  Wand2,
  X,
} from "lucide-react";
import { LivePreview } from "./components/LivePreview";
import {
  ExportCardResult,
  FunctionItem,
  FunctionTheme,
  InvitationProps,
  MusicTrack,
  RenderJob,
  SampleVideoMeta,
  SavedRender,
  TemplateMeta,
} from "./types";

type EditorTab = "couple" | "photos" | "functions" | "music";
type StudioTrack = "video" | "webcard";
type PhotoSlot = "couplePhoto" | "groomPhoto" | "bridePhoto";
type AssetFilter = "all" | "vector" | "cutout" | "photo" | "sample";

interface SavedAssetItem {
  name: string;
  path: string;
  url: string;
  kind?: string;
  updatedAt?: string;
}

interface StudioDraft {
  form?: InvitationProps;
  selectedTemplateId?: string;
  studioTrack?: StudioTrack;
  pubCardStyle?: string;
  pubReligion?: "hindu" | "muslim" | "christian";
  pubSlug?: string;
  pubPortalUrl?: string;
}

const DRAFT_STORAGE_KEY = "shagun_studio_draft_v1";

function readLocalDraft(): StudioDraft | null {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StudioDraft) : null;
  } catch {
    return null;
  }
}

const WEB_CARD_STYLES: Array<{
  id: string;
  name: string;
  religion: "hindu" | "muslim" | "christian";
  openingStyle: string;
  tagline: string;
  colors: string[];
  cover: string;
}> = [
  {
    id: "hindu-royal",
    name: "Palace Courtyard Gates",
    religion: "hindu",
    openingStyle: "3D Carved Jharokha Doors",
    tagline: "Marigold U-toran, sandstone courtyard & vertical ceremony timeline",
    colors: ["#7a1421", "#d4a644", "#fbf4e6"],
    cover: "indian/bg-palace-courtyard.png",
  },
  {
    id: "hindu-crimson",
    name: "Rajwada Silk Theatre",
    religion: "hindu",
    openingStyle: "Velvet Split Stage Curtains",
    tagline: "Deep burgundy damask, golden couple medallion & interactive Utsav tabs",
    colors: ["#4b0711", "#f3ce74", "#26040a"],
    cover: "indian/bg-crimson-damask.png",
  },
  {
    id: "pastel-garden",
    name: "Blush Botanical Envelope",
    religion: "hindu",
    openingStyle: "Wax Seal Envelope Unfold",
    tagline: "Asymmetrical split rose garden hero & boutique magnolia cards",
    colors: ["#8c2f47", "#f3d2d2", "#fdf5f3"],
    cover: "indian/bg-pastel-rose-garden.png",
  },
  {
    id: "emerald-sangeet",
    name: "Starlight Sangeet Gala",
    religion: "hindu",
    openingStyle: "Sparkling Night Curtain",
    tagline: "Swinging disco ball & lanterns with starlight lineup cards",
    colors: ["#0d3a2d", "#f7d577", "#071915"],
    cover: "indian/bg-starry-sangeet.png",
  },
  {
    id: "muslim-nikah",
    name: "Mughal Emerald Mashrabiya",
    religion: "muslim",
    openingStyle: "3D Geometric Lattice Doors",
    tagline: "Arabic & Urdu RTL calligraphy, marble Mihrab & Nikah/Walima schedule",
    colors: ["#08251d", "#f3cf74", "#0d362b"],
    cover: "indian/bg-nikah-emerald.png",
  },
  {
    id: "muslim-ivory",
    name: "Pearl Marble Sanctuary",
    religion: "muslim",
    openingStyle: "Mashrabiya Ivory Arch Doors",
    tagline: "Sunlit pearl sanctuary with crisp Arabic/Urdu RTL calligraphy",
    colors: ["#133227", "#b88628", "#f7f3ea"],
    cover: "indian/bg-nikah-ivory.png",
  },
  {
    id: "christian-vows",
    name: "Cathedral Gate-Fold",
    religion: "christian",
    openingStyle: "3D Linen Gate-Fold Booklet",
    tagline: "Stained-glass sunbeams, drawn wedding rings & Order of Service",
    colors: ["#3a4f3b", "#b98f3a", "#f8f5ef"],
    cover: "indian/bg-chapel-stained-glass.png",
  },
  {
    id: "christian-rose",
    name: "Blush Manor Chapel",
    religion: "christian",
    openingStyle: "Rose Gate-Fold Booklet",
    tagline: "Soft blush chapel florals, arched couple frame & sanctuary itinerary",
    colors: ["#7f2438", "#b98f3a", "#fbf3f2"],
    cover: "indian/bg-pastel-rose-garden.png",
  },
];

const HEADER_PRESETS = [
  "॥ शुभविवाह ॥",
  "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
  "I CORINTHIANS 13:4–8",
  "॥ श्री गणेशाय नमः ॥",
  "Save The Date",
];

const RELIGION_PRESETS: Record<
  "hindu" | "muslim" | "christian",
  { label: string; templateId: string; cardTemplate: string; patch: Partial<InvitationProps> }
> = {
  hindu: {
    label: "Hindu Royal",
    templateId: "royal-courtyard",
    cardTemplate: "hindu-royal",
    patch: {
      auspiciousHeader: "॥ शुभविवाह ॥",
      invocationShloka: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।\nनिर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
      openingSubtitle: "Together with their families",
      hostLine: "Smt. Meera & Shri Rajesh Sharma request the honour of your presence at the auspicious wedding of",
      groomName: "Aarav",
      groomTitle: "Ayushman",
      groomParents: "S/o Smt. Meera & Shri Rajesh Sharma",
      brideName: "Ananya",
      brideTitle: "Ayushmati",
      brideParents: "D/o Smt. Kavita & Shri Vikram Verma",
      couplePhoto: "samples/couple-sample.png",
      crestImage: "indian/ganesha-mandala.png",
      musicTrack: "music/royal-shehnai.m4a",
      rsvpTitle: "RSVP • स्नेहीजन",
    },
  },
  muslim: {
    label: "Muslim Nikah",
    templateId: "nikah-royal-crescent",
    cardTemplate: "muslim-nikah",
    patch: {
      auspiciousHeader: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
      invocationShloka: "In the Name of Allah, the Most Gracious, the Most Merciful.\nAnd He created you in pairs with love and tranquillity.",
      openingSubtitle: "With the Blessings of Almighty Allah",
      hostLine: "Mrs. Farida & Mr. Tariq Siddiqui cordially invite you to grace the sacred Nikah ceremony of",
      groomName: "Zayd",
      groomTitle: "Janab",
      groomParents: "S/o Mrs. Farida & Mr. Tariq Siddiqui",
      brideName: "Amina",
      brideTitle: "Mohtarma",
      brideParents: "D/o Mrs. Shabana & Mr. Nadeem Qureshi",
      couplePhoto: "samples/nikah-couple-sample.png",
      crestImage: "indian/nikah-crescent-crest.png",
      musicTrack: "music/nikah-serenade.m4a",
      primaryVenue: "Noor Mahal Bagh & Pavilion",
      primaryCity: "Lucknow, Uttar Pradesh",
      rsvpTitle: "RSVP • Talabgar-e-Dua",
    },
  },
  christian: {
    label: "Christian Vows",
    templateId: "christian-ivory-vows",
    cardTemplate: "christian-vows",
    patch: {
      auspiciousHeader: "I CORINTHIANS 13:4–8",
      invocationShloka: "Love is patient, love is kind.\nTwo hearts united in grace, faith, and eternal devotion.",
      openingSubtitle: "Together with Their Families",
      hostLine: "Mr. Thomas & Mrs. Mary D'Souza joyfully invite you to witness the sacred vows uniting",
      groomName: "Daniel",
      groomTitle: "Mr.",
      groomParents: "S/o Mr. Thomas & Mrs. Mary D'Souza",
      brideName: "Grace",
      brideTitle: "Miss",
      brideParents: "D/o Mr. Joseph & Mrs. Elena Fernandes",
      couplePhoto: "samples/chapel-couple-sample.png",
      crestImage: "indian/chapel-cross-crest.png",
      musicTrack: "music/chapel-strings.m4a",
      primaryVenue: "St. Xavier Cathedral & Garden Manor",
      primaryCity: "Goa, India",
      rsvpTitle: "RSVP • With Love",
    },
  },
};

const THEME_OPTIONS: { value: FunctionTheme; label: string }[] = [
  { value: "courtyard", label: "Palace Courtyard (Day)" },
  { value: "haldi", label: "Sun-Kissed Haldi (Turmeric)" },
  { value: "sangeet", label: "Midnight Sangeet (Disco & Lights)" },
  { value: "mandap", label: "Jharokha Mandap (Wedding)" },
  { value: "sunset", label: "Sunset Floral Canopy" },
  { value: "crimson", label: "Royal Crimson Silk" },
  { value: "vidaai", label: "Mangal Prasthan (Vidaai)" },
  { value: "starry", label: "Starry Night Reception" },
];

export default function App() {
  const initialDraftRef = useRef<StudioDraft | null>(readLocalDraft());
  const hasHydratedRef = useRef<boolean>(Boolean(initialDraftRef.current?.form));

  const [templates, setTemplates] = useState<TemplateMeta[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    initialDraftRef.current?.selectedTemplateId || "royal-courtyard"
  );
  const [form, setForm] = useState<InvitationProps | null>(initialDraftRef.current?.form || null);
  const [defaultPropsFallback, setDefaultPropsFallback] = useState<InvitationProps | null>(null);
  const [musicTracks, setMusicTracks] = useState<MusicTrack[]>([]);
  const [crestOptions, setCrestOptions] = useState<SavedAssetItem[]>([]);
  const [uploadedAssets, setUploadedAssets] = useState<SavedAssetItem[]>([]);
  const [sampleAssets, setSampleAssets] = useState<SavedAssetItem[]>([]);
  const [activeAssetSlot, setActiveAssetSlot] = useState<PhotoSlot>("couplePhoto");
  const [assetFilter, setAssetFilter] = useState<AssetFilter>("all");
  const [comfyOnline, setComfyOnline] = useState(false);

  const [tab, setTab] = useState<EditorTab>("couple");
  const [quality, setQuality] = useState<"high" | "master">("high");
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);
  const [cuttingSlot, setCuttingSlot] = useState<string | null>(null);
  const [stylizingSlot, setStylizingSlot] = useState<string | null>(null);
  const [vectorStyle, setVectorStyle] = useState<"royal-indian" | "nikah-mughal" | "chapel-botanical">("royal-indian");
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  // Audio sample preview in Music tab
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const sampleAudioRef = useRef<HTMLAudioElement | null>(null);

  // Render state
  const [renderJob, setRenderJob] = useState<RenderJob | null>(null);
  const [savedRenders, setSavedRenders] = useState<SavedRender[]>([]);
  const [sampleVideos, setSampleVideos] = useState<Record<string, SampleVideoMeta>>({});
  const [previewSample, setPreviewSample] = useState<SampleVideoMeta | null>(null);
  const [showGallery, setShowGallery] = useState(false);
  const [showTemplateHelp, setShowTemplateHelp] = useState(false);

  // Online Shadi Card Publisher (Hostinger PHP + MySQL / Laragon)
  const [studioTrack, setStudioTrack] = useState<StudioTrack>(
    initialDraftRef.current?.studioTrack || "video"
  );
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [pubSlug, setPubSlug] = useState(initialDraftRef.current?.pubSlug || "");
  const [pubPin, setPubPin] = useState("Shagun@26");
  const [pubReligion, setPubReligion] = useState<"hindu" | "muslim" | "christian">(
    initialDraftRef.current?.pubReligion || "hindu"
  );
  const [pubCardStyle, setPubCardStyle] = useState(
    initialDraftRef.current?.pubCardStyle || "hindu-royal"
  );
  const [pubPortalUrl, setPubPortalUrl] = useState(
    initialDraftRef.current?.pubPortalUrl || "http://127.0.0.1:8085"
  );
  const [exportingCard, setExportingCard] = useState(false);
  const [exportResult, setExportResult] = useState<ExportCardResult | null>(null);
  const [portalStatus, setPortalStatus] = useState<{
    checking: boolean;
    ok: boolean;
    error: string | null;
  }>({ checking: false, ok: false, error: null });

  const checkPortalHealth = async (targetUrl: string) => {
    setPortalStatus({ checking: true, ok: false, error: null });
    try {
      const r = await fetch(`/api/portal-health?url=${encodeURIComponent(targetUrl)}&autoStart=1`);
      const data = await r.json();
      setPortalStatus({
        checking: false,
        ok: Boolean(data.ok),
        error: data.ok ? null : data.error || "PHP portal unreachable",
      });
    } catch (err) {
      setPortalStatus({
        checking: false,
        ok: false,
        error: err instanceof Error ? err.message : "Could not check portal",
      });
    }
  };

  const showToast = (kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    setTimeout(() => setToast(null), 4500);
  };

  const refreshAssets = async () => {
    try {
      const assetRes = await fetch("/api/assets").then((r) => r.json());
      const crests = (assetRes.indian || []).filter((a: SavedAssetItem) =>
        /ganesha|kalash|diya|namaste|peacock|crescent|cross|lotus/i.test(a.name)
      );
      setCrestOptions(crests);
      setUploadedAssets(assetRes.uploads || []);
      setSampleAssets(assetRes.samples || []);
    } catch {}
  };

  const loadAll = async () => {
    try {
      const [tplRes, musicRes, assetRes, healthRes, rendersRes, samplesRes] = await Promise.all([
        fetch("/api/templates").then((r) => r.json()),
        fetch("/api/music").then((r) => r.json()),
        fetch("/api/assets").then((r) => r.json()),
        fetch("/api/health").then((r) => r.json()),
        fetch("/api/renders").then((r) => r.json()),
        fetch("/api/samples").then((r) => r.json()),
      ]);
      setTemplates(tplRes.templates || []);
      if (tplRes.defaultProps) {
        setDefaultPropsFallback(tplRes.defaultProps);
      }

      if (!hasHydratedRef.current) {
        const diskDraft = tplRes.savedDraft as StudioDraft | null;
        if (diskDraft?.form) {
          setForm(diskDraft.form);
          if (diskDraft.selectedTemplateId) setSelectedTemplateId(diskDraft.selectedTemplateId);
          if (diskDraft.studioTrack) setStudioTrack(diskDraft.studioTrack);
          if (diskDraft.pubCardStyle) setPubCardStyle(diskDraft.pubCardStyle);
          if (diskDraft.pubReligion) setPubReligion(diskDraft.pubReligion);
          if (diskDraft.pubSlug) setPubSlug(diskDraft.pubSlug);
          if (diskDraft.pubPortalUrl) setPubPortalUrl(diskDraft.pubPortalUrl);
          hasHydratedRef.current = true;
        } else if (tplRes.defaultProps) {
          setForm(tplRes.defaultProps);
          hasHydratedRef.current = true;
        }
      }

      if (tplRes.templates?.length && !tplRes.templates.some((t: TemplateMeta) => t.id === selectedTemplateId)) {
        setSelectedTemplateId(tplRes.templates[0].id);
      }
      setMusicTracks(musicRes.tracks || []);
      const crests = (assetRes.indian || []).filter((a: SavedAssetItem) =>
        /ganesha|kalash|diya|namaste|peacock|crescent|cross|lotus/i.test(a.name)
      );
      setCrestOptions(crests);
      setUploadedAssets(assetRes.uploads || []);
      setSampleAssets(assetRes.samples || []);
      setComfyOnline(Boolean(healthRes.comfyOnline));
      setSavedRenders(rendersRes.renders || []);
      const sMap: Record<string, SampleVideoMeta> = {};
      for (const s of samplesRes.samples || []) {
        sMap[s.id] = s;
      }
      setSampleVideos(sMap);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  // Automatically persist current entries across exports, reloads & browser restarts
  useEffect(() => {
    if (!form) return;
    const payload: StudioDraft = {
      form,
      selectedTemplateId,
      studioTrack,
      pubCardStyle,
      pubReligion,
      pubSlug,
      pubPortalUrl,
    };
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
    } catch {}
    const timer = setTimeout(() => {
      fetch("/api/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});
    }, 450);
    return () => clearTimeout(timer);
  }, [form, selectedTemplateId, studioTrack, pubCardStyle, pubReligion, pubSlug, pubPortalUrl]);

  const resetDraftToSample = async () => {
    if (!defaultPropsFallback) return;
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      await fetch("/api/draft", { method: "DELETE" });
    } catch {}
    setForm(defaultPropsFallback);
    setSelectedTemplateId(defaultPropsFallback.templateId || "royal-courtyard");
    setPubReligion("hindu");
    setPubCardStyle("hindu-royal");
    setPubSlug("");
    showToast("ok", "Reset all fields back to default sample.");
  };

  // Poll active render job
  useEffect(() => {
    if (!renderJob || renderJob.status !== "rendering") return;
    const timer = setInterval(async () => {
      try {
        const res = await fetch(`/api/render/${renderJob.id}`);
        if (!res.ok) return;
        const data: RenderJob = await res.json();
        setRenderJob(data);
        if (data.status === "completed") {
          showToast("ok", "Invitation video generated in HD!");
          const rList = await fetch("/api/renders").then((r) => r.json());
          setSavedRenders(rList.renders || []);
        } else if (data.status === "failed") {
          showToast("err", data.error || "Render failed");
        }
      } catch {}
    }, 900);
    return () => clearInterval(timer);
  }, [renderJob?.id, renderJob?.status]);

  const handleSelectTemplate = (tpl: TemplateMeta) => {
    setSelectedTemplateId(tpl.id);
    if (form && tpl.recommendedMusic) {
      setForm({ ...form, templateId: tpl.id, musicTrack: tpl.recommendedMusic });
    }
  };

  const handleSelectWebCardStyle = (style: (typeof WEB_CARD_STYLES)[number]) => {
    setPubCardStyle(style.id);
    setPubReligion(style.religion);
  };

  const applyReligionPreset = (key: "hindu" | "muslim" | "christian") => {
    if (!form) return;
    const preset = RELIGION_PRESETS[key];
    setSelectedTemplateId(preset.templateId);
    setPubReligion(key);
    setPubCardStyle(preset.cardTemplate);
    setForm({ ...form, ...preset.patch, templateId: preset.templateId });
    showToast("ok", `Loaded ${preset.label} preset! Customize names or render immediately.`);
  };

  const openPublishModal = () => {
    if (!form) return;
    const defaultSlug = `${form.groomName}-weds-${form.brideName}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    setPubSlug(defaultSlug);
    setExportResult(null);
    setShowPublishModal(true);
    void checkPortalHealth(pubPortalUrl);
  };

  const handleExportOnlineCard = async () => {
    if (!form) return;
    if (pubPin.trim().length < 4) {
      showToast("err", "Host passcode must be at least 4 characters.");
      return;
    }
    setExportingCard(true);
    try {
      const res = await fetch("/api/export-card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: pubSlug,
          clientPin: pubPin.trim(),
          religion: pubReligion,
          cardTemplate: pubCardStyle,
          props: form,
          portalUrl: pubPortalUrl,
        }),
      });
      const data: ExportCardResult = await res.json();
      if (!res.ok || !data.ok) throw new Error((data as unknown as { error?: string }).error || "Export failed");
      if (data.portalUrl && data.portalUrl !== pubPortalUrl) {
        setPubPortalUrl(data.portalUrl);
      }
      setPortalStatus({
        checking: false,
        ok: Boolean(data.publishedLive),
        error: data.publishedLive ? null : data.portalError,
      });
      setExportResult(data);
      showToast(
        data.publishedLive ? "ok" : "err",
        data.publishedLive
          ? "Published online! Card & Client RSVP Dashboard are live."
          : `Saved SQL offline — live publish failed: ${data.portalError || "PHP portal unreachable"}`
      );
    } catch (err: unknown) {
      showToast("err", err instanceof Error ? err.message : "Export failed");
    } finally {
      setExportingCard(false);
    }
  };

  const updateField = <K extends keyof InvitationProps>(key: K, val: InvitationProps[K]) => {
    if (!form) return;
    setForm({ ...form, [key]: val });
  };

  const handleUploadImage = async (
    slot: "couplePhoto" | "groomPhoto" | "bridePhoto" | "crestImage",
    file: File
  ) => {
    setUploadingSlot(slot);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      updateField(slot, data.path);
      await refreshAssets();
      showToast("ok", "Photo uploaded! Use 'Remove BG' or 'Vector Art', or pick it anytime from Saved Library.");
    } catch (err: unknown) {
      showToast("err", err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleRemoveBg = async (slot: "couplePhoto" | "groomPhoto" | "bridePhoto" | "crestImage") => {
    if (!form) return;
    const currentPath = form[slot];
    if (!currentPath) return;
    setCuttingSlot(slot);
    try {
      const res = await fetch("/api/remove-bg", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assetPath: currentPath }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Background removal failed");
      updateField(slot, data.path);
      await refreshAssets();
      showToast("ok", "Clean transparent cutout created & saved to your gallery!");
    } catch (err: unknown) {
      showToast("err", err instanceof Error ? err.message : "Cutout failed");
    } finally {
      setCuttingSlot(null);
    }
  };

  const handleStylizePhoto = async (slot: "couplePhoto" | "groomPhoto" | "bridePhoto") => {
    if (!form) return;
    const currentPath = form[slot];
    if (!currentPath) return;
    setStylizingSlot(slot);
    try {
      const res = await fetch("/api/stylize-photo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assetPath: currentPath, style: vectorStyle, removeBg: true }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Vector stylization failed");
      updateField(slot, data.path);
      await refreshAssets();
      showToast("ok", "Converted photo to vector illustration & saved to your gallery!");
    } catch (err: unknown) {
      showToast("err", err instanceof Error ? err.message : "Stylization failed");
    } finally {
      setStylizingSlot(null);
    }
  };

  const handleUploadMusic = async (file: File) => {
    setUploadingSlot("musicTrack");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Audio upload failed");
      const mRes = await fetch("/api/music").then((r) => r.json());
      setMusicTracks(mRes.tracks || []);
      updateField("musicTrack", data.path);
      showToast("ok", "Custom wedding music added!");
    } catch (err: unknown) {
      showToast("err", err instanceof Error ? err.message : "Audio upload failed");
    } finally {
      setUploadingSlot(null);
    }
  };

  const toggleSampleTrack = (track: MusicTrack) => {
    if (!sampleAudioRef.current) return;
    if (playingTrackId === track.id) {
      sampleAudioRef.current.pause();
      setPlayingTrackId(null);
    } else {
      sampleAudioRef.current.src = track.url;
      sampleAudioRef.current.play().catch(() => {});
      setPlayingTrackId(track.id);
    }
  };

  const addFunction = () => {
    if (!form) return;
    const nextFn: FunctionItem = {
      id: `fn-${Date.now()}`,
      name: "Mehendi Ceremony",
      subtitle: "Henna & Folk Songs",
      date: form.weddingDate,
      day: form.weddingDay,
      time: "04:00 PM Onwards",
      venue: form.primaryVenue,
      city: form.primaryCity,
      dressCode: "Emerald Green",
      theme: "courtyard",
    };
    updateField("functions", [...form.functions, nextFn]);
  };

  const updateFn = (idx: number, patch: Partial<FunctionItem>) => {
    if (!form) return;
    const next = form.functions.map((fn, i) => (i === idx ? { ...fn, ...patch } : fn));
    updateField("functions", next);
  };

  const moveFn = (idx: number, dir: -1 | 1) => {
    if (!form) return;
    const target = idx + dir;
    if (target < 0 || target >= form.functions.length) return;
    const next = [...form.functions];
    [next[idx], next[target]] = [next[target], next[idx]];
    updateField("functions", next);
  };

  const removeFn = (idx: number) => {
    if (!form) return;
    updateField(
      "functions",
      form.functions.filter((_, i) => i !== idx)
    );
  };

  const handleRender = async () => {
    if (!form) return;
    try {
      const res = await fetch("/api/render", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateId: selectedTemplateId,
          props: form,
          quality,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not start render");
      setRenderJob({
        id: data.jobId,
        templateId: selectedTemplateId,
        templateName: templates.find((t) => t.id === selectedTemplateId)?.name || selectedTemplateId,
        coupleTitle: `${form.groomName} & ${form.brideName}`,
        weddingDate: form.weddingDate,
        status: "rendering",
        progress: 3,
        logs: ["Queued raea GPU render..."],
        videoUrl: null,
        shareUrl: null,
        error: null,
      });
    } catch (err: unknown) {
      showToast("err", err instanceof Error ? err.message : "Failed to start render");
    }
  };

  if (!form) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fbf6ee] text-[#5b0d15]">
        <Loader2 className="w-8 h-8 animate-spin mr-3" />
        <span className="font-cormorant text-2xl font-bold">Loading Shagun Studio...</span>
      </div>
    );
  }

  const activeTemplate = templates.find((t) => t.id === selectedTemplateId);

  return (
    <div className="min-h-screen bg-[#fbf6ee] text-[#2a1510]">
      <audio ref={sampleAudioRef} onEnded={() => setPlayingTrackId(null)} />

      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium shadow-xl border ${
            toast.kind === "ok"
              ? "bg-[#2a1510] text-[#fce7b2] border-[#d4a843]"
              : "bg-[#7a1421] text-white border-red-300"
          }`}
        >
          {toast.kind === "ok" ? <CheckCircle2 className="w-4 h-4 text-[#f5cb6c]" /> : null}
          {toast.text}
        </div>
      )}

      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#e8d9be] bg-[#fffaf1]/95 backdrop-blur">
        <div className="max-w-[1440px] mx-auto px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7a1421] to-[#4a0810] border border-[#d4a843] flex items-center justify-center text-[#f7d47c] shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-cinzel text-lg sm:text-xl font-bold tracking-wide text-[#5b0d15]">
                Shagun Studio
              </h1>
              <p className="text-xs text-[#735135]">
                Automated Indian Shadi Invitation Generator • Powered by raea GPU & ComfyUI
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium border ${
                comfyOnline
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                  : "bg-amber-50 text-amber-800 border-amber-200"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  comfyOnline ? "bg-emerald-500" : "bg-amber-500"
                }`}
              />
              {comfyOnline ? "ComfyUI Cutout Ready" : "ComfyUI Offline"}
            </span>

            <button
              type="button"
              onClick={() => loadAll()}
              title="Refresh discovered templates"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcc7a4] bg-white hover:bg-[#faf0df] px-3 py-1.5 text-xs font-semibold text-[#5b0d15] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reload Templates
            </button>

            <button
              type="button"
              onClick={() => setShowTemplateHelp(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcc7a4] bg-white hover:bg-[#faf0df] px-3 py-1.5 text-xs font-semibold text-[#5b0d15] cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              Add Template
            </button>

            <button
              type="button"
              onClick={() => setShowGallery(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#7a1421] hover:bg-[#5b0d15] px-3.5 py-1.5 text-xs font-semibold text-[#fde8b2] shadow-sm cursor-pointer"
            >
              <Film className="w-3.5 h-3.5" />
              Generated Invites ({savedRenders.length})
            </button>

            <a
              href={`${pubPortalUrl.replace(/\/+$/, "")}/index.php`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c9963b] bg-[#fff9ec] hover:bg-[#f6e8cd] px-3 py-1.5 text-xs font-semibold text-[#5b0d15]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Shadi Cards Portal
            </a>
          </div>
        </div>
      </header>

      {/* Main Studio Grid */}
      <main className="max-w-[1440px] mx-auto px-5 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Templates + Guided Form */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          {/* Step 1: Separated Video Invitations vs Online Web Shadi Cards */}
          <section className="rounded-2xl border border-[#e5d4b7] bg-white p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#b37b1d]">
                  Step 1 • Two Independent Formats
                </span>
                <h2 className="font-cormorant text-2xl font-bold text-[#5b0d15]">
                  {studioTrack === "video"
                    ? "Animated Video Templates (Offline MP4)"
                    : "Online Web Shadi Card Templates (Responsive Website + RSVP)"}
                </h2>
              </div>

              <div className="inline-flex rounded-xl border border-[#dcc7a4] bg-[#fbf5e9] p-1">
                <button
                  type="button"
                  onClick={() => setStudioTrack("video")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    studioTrack === "video"
                      ? "bg-[#7a1421] text-[#fde8b2] shadow-xs"
                      : "text-[#6e4e34] hover:text-[#5b0d15]"
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  Video Invitations
                </button>
                <button
                  type="button"
                  onClick={() => setStudioTrack("webcard")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                    studioTrack === "webcard"
                      ? "bg-[#7a1421] text-[#fde8b2] shadow-xs"
                      : "text-[#6e4e34] hover:text-[#5b0d15]"
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  Online Web Shadi Cards
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 pb-3 border-b border-[#f2e7d2]">
              <p className="text-xs text-[#6e4e34]">
                {studioTrack === "video"
                  ? "Renders 1080×1920 vertical animated reels offline with raea GPU."
                  : "Publishes a dedicated interactive scrolling webpage (no embedded video) with background music & online guest RSVP."}
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-[#735135] mr-1">Load Cultural Sample:</span>
                {(Object.keys(RELIGION_PRESETS) as Array<"hindu" | "muslim" | "christian">).map((rk) => (
                  <button
                    key={rk}
                    type="button"
                    onClick={() => applyReligionPreset(rk)}
                    className="rounded-full border border-[#d9c198] bg-[#fffaf0] hover:bg-[#f6e8cd] px-2.5 py-1 text-[11px] font-semibold text-[#5b0d15] cursor-pointer"
                  >
                    {RELIGION_PRESETS[rk].label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={resetDraftToSample}
                  title="Clear saved draft and revert to default sample text"
                  className="rounded-full border border-[#e5b8b8] bg-white hover:bg-[#fff0f0] px-2.5 py-1 text-[11px] font-semibold text-[#7a1421] cursor-pointer"
                >
                  Reset Draft
                </button>
              </div>
            </div>

            {studioTrack === "video" ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {templates.map((tpl) => {
                const active = tpl.id === selectedTemplateId;
                const sample = sampleVideos[tpl.id];
                return (
                  <div
                    key={tpl.id}
                    onClick={() => handleSelectTemplate(tpl)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") handleSelectTemplate(tpl);
                    }}
                    className={`group text-left rounded-xl border p-3 transition cursor-pointer flex flex-col ${
                      active
                        ? "border-[#7a1421] bg-[#fff8ed] ring-2 ring-[#d4a843]/60 shadow-sm"
                        : "border-[#e6d7be] bg-[#fffdf9] hover:border-[#c9963b]"
                    }`}
                  >
                    <div className="relative h-28 w-full rounded-lg overflow-hidden bg-[#5b0d15] mb-2.5">
                      <img
                        src={`/media/${tpl.previewCover}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        alt={tpl.name}
                      />
                      <div className="absolute top-2 right-2 rounded-full bg-black/65 text-[#fde8b2] text-[10px] font-semibold px-2 py-0.5">
                        {tpl.durationSeconds}s • 9:16
                      </div>
                    </div>
                    <div className="font-cormorant text-base font-bold text-[#5b0d15] leading-snug">
                      {tpl.name}
                    </div>
                    <div className="text-[11px] text-[#6e4e34] mt-0.5 line-clamp-2">
                      {tpl.tagline}
                    </div>
                    <div className="mt-auto pt-2.5 flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1">
                        {(tpl.palette || []).slice(0, 4).map((hex, i) => (
                          <span
                            key={i}
                            className="w-3 h-3 rounded-full border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        {sample?.exists && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewSample(sample);
                            }}
                            className="inline-flex items-center gap-1 rounded-full bg-[#7a1421]/10 hover:bg-[#7a1421]/20 px-2 py-0.5 text-[10px] font-semibold text-[#7a1421] cursor-pointer"
                          >
                            <PlayCircle className="w-3 h-3" />
                            Sample
                          </button>
                        )}
                        <span className="text-[10px] font-semibold text-[#9a6a1a]">
                          {active ? "Selected" : "Select"}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {WEB_CARD_STYLES.map((style) => {
                  const active = style.id === pubCardStyle;
                  return (
                    <div
                      key={style.id}
                      onClick={() => handleSelectWebCardStyle(style)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") handleSelectWebCardStyle(style);
                      }}
                      className={`group text-left rounded-xl border p-3 transition cursor-pointer flex flex-col ${
                        active
                          ? "border-[#7a1421] bg-[#fff8ed] ring-2 ring-[#d4a843]/60 shadow-sm"
                          : "border-[#e6d7be] bg-[#fffdf9] hover:border-[#c9963b]"
                      }`}
                    >
                      <div className="relative h-24 w-full rounded-lg overflow-hidden bg-[#2b140d] mb-2.5">
                        <img
                          src={`/media/${style.cover}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                          alt={style.name}
                        />
                        <div className="absolute top-2 right-2 rounded-full bg-black/70 text-[#fde8b2] text-[9.5px] font-semibold px-2 py-0.5 uppercase">
                          {style.religion}
                        </div>
                      </div>
                      <div className="font-cormorant text-base font-bold text-[#5b0d15] leading-snug">
                        {style.name}
                      </div>
                      <div className="text-[10px] font-semibold text-[#9a6a1a] mt-0.5">
                        {style.openingStyle}
                      </div>
                      <div className="text-[11px] text-[#6e4e34] mt-1 line-clamp-2">
                        {style.tagline}
                      </div>
                      <div className="mt-auto pt-2.5 flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1">
                          {style.colors.map((hex, idx) => (
                            <span
                              key={idx}
                              className="w-3 h-3 rounded-full border border-black/15"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] font-semibold text-[#9a6a1a]">
                          {active ? "Selected Web Style" : "Use Style"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Step 2: Customize Details */}
          <section className="rounded-2xl border border-[#e5d4b7] bg-white shadow-xs overflow-hidden">
            <div className="border-b border-[#efe3cd] px-5 pt-4 pb-0 flex flex-wrap items-center justify-between gap-2 bg-[#fffcf6]">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#b37b1d]">
                  Step 2
                </span>
                <h2 className="font-cormorant text-2xl font-bold text-[#5b0d15] pb-2">
                  Add Photos, Functions & Wedding Details
                </h2>
              </div>

              <div className="flex flex-wrap gap-1">
                {[
                  { id: "couple", label: "Couple & Blessings", icon: Heart },
                  { id: "photos", label: "Photos & Cutouts", icon: ImageIcon },
                  { id: "functions", label: "Functions & Venues", icon: Users },
                  { id: "music", label: "Music & RSVP", icon: Music },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id as EditorTab)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-t-xl border-b-2 transition cursor-pointer ${
                      tab === id
                        ? "border-[#7a1421] text-[#7a1421] bg-white"
                        : "border-transparent text-[#7a5b3e] hover:text-[#5b0d15]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5">
              {/* TAB 1: COUPLE & BLESSINGS */}
              {tab === "couple" && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-[#eadcc4] bg-[#fffcf7] p-4 space-y-3">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#7a1421]">
                        Groom Details (वर)
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[11px] font-medium text-[#6e4e34] mb-1">
                            Title
                          </label>
                          <input
                            value={form.groomTitle || ""}
                            onChange={(e) => updateField("groomTitle", e.target.value)}
                            placeholder="Ayushman / Adv."
                            className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-sm"
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-[11px] font-medium text-[#6e4e34] mb-1">
                            Groom Name
                          </label>
                          <input
                            value={form.groomName}
                            onChange={(e) => updateField("groomName", e.target.value)}
                            className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-sm font-semibold"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-[#6e4e34] mb-1">
                          Parents / Lineage
                        </label>
                        <input
                          value={form.groomParents}
                          onChange={(e) => updateField("groomParents", e.target.value)}
                          className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-sm"
                        />
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#eadcc4] bg-[#fffcf7] p-4 space-y-3">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#7a1421]">
                        Bride Details (वधू)
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[11px] font-medium text-[#6e4e34] mb-1">
                            Title
                          </label>
                          <input
                            value={form.brideTitle || ""}
                            onChange={(e) => updateField("brideTitle", e.target.value)}
                            placeholder="Ayushmati / Dr."
                            className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-sm"
                          />
                        </div>
                        <div className="col-span-2">
                          <label className="block text-[11px] font-medium text-[#6e4e34] mb-1">
                            Bride Name
                          </label>
                          <input
                            value={form.brideName}
                            onChange={(e) => updateField("brideName", e.target.value)}
                            className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-sm font-semibold"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-[#6e4e34] mb-1">
                          Parents / Lineage
                        </label>
                        <input
                          value={form.brideParents}
                          onChange={(e) => updateField("brideParents", e.target.value)}
                          className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                        Auspicious Header
                      </label>
                      <input
                        value={form.auspiciousHeader}
                        onChange={(e) => updateField("auspiciousHeader", e.target.value)}
                        className="w-full rounded-lg border border-[#dcc7a4] px-3 py-2 text-sm"
                      />
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {HEADER_PRESETS.map((h) => (
                          <button
                            key={h}
                            type="button"
                            onClick={() => updateField("auspiciousHeader", h)}
                            className="text-[10px] px-2 py-0.5 rounded bg-[#f4ead8] hover:bg-[#e7d6b7] text-[#5b0d15] cursor-pointer"
                          >
                            {h}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                        Join Word (& / संग / With)
                      </label>
                      <input
                        value={form.joinWord}
                        onChange={(e) => updateField("joinWord", e.target.value)}
                        className="w-full rounded-lg border border-[#dcc7a4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                        Couple Monogram Seal
                      </label>
                      <input
                        value={form.monogram}
                        maxLength={4}
                        onChange={(e) => updateField("monogram", e.target.value.toUpperCase())}
                        className="w-full rounded-lg border border-[#dcc7a4] px-3 py-2 text-sm font-cinzel font-bold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                        Opening Subtitle
                      </label>
                      <input
                        value={form.openingSubtitle}
                        onChange={(e) => updateField("openingSubtitle", e.target.value)}
                        className="w-full rounded-lg border border-[#dcc7a4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                        Host Family Invitation Line
                      </label>
                      <input
                        value={form.hostLine}
                        onChange={(e) => updateField("hostLine", e.target.value)}
                        className="w-full rounded-lg border border-[#dcc7a4] px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                      Sacred Shloka / Blessing Text
                    </label>
                    <textarea
                      rows={2}
                      value={form.invocationShloka}
                      onChange={(e) => updateField("invocationShloka", e.target.value)}
                      className="w-full rounded-lg border border-[#dcc7a4] px-3 py-2 text-sm font-devanagari"
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: PHOTOS & CUTOUTS */}
              {tab === "photos" && (
                <div className="space-y-5">
                  <div className="rounded-xl bg-[#fff7e6] border border-[#e9cf9c] px-4 py-3 text-xs text-[#6d4822] flex flex-wrap items-center justify-between gap-3">
                    <span>
                      <strong>Tip:</strong> Upload any couple/groom/bride photo — click{" "}
                      <span className="font-semibold text-[#7a1421]">✨ Vector Art</span> to convert it
                      into bespoke illustrated vector art (matching the reel!), or{" "}
                      <span className="font-semibold text-[#6e4606]">Remove BG</span> for a transparent cutout.
                    </span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-semibold text-[#5b0d15]">Illustration Style:</span>
                      <select
                        value={vectorStyle}
                        onChange={(e) =>
                          setVectorStyle(
                            e.target.value as "royal-indian" | "nikah-mughal" | "chapel-botanical"
                          )
                        }
                        className="rounded-lg border border-[#d4a843] bg-white px-2.5 py-1 text-xs font-semibold text-[#5b0d15]"
                      >
                        <option value="royal-indian">Royal Indian Gouache Vector</option>
                        <option value="nikah-mughal">Mughal Emerald Filigree Vector</option>
                        <option value="chapel-botanical">Botanical Watercolor Vector</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      {
                        slot: "couplePhoto" as const,
                        label: "Couple Photo (Full / Standing)",
                        sample: "samples/couple-sample.png",
                      },
                      {
                        slot: "groomPhoto" as const,
                        label: "Groom Portrait (for Medallion)",
                        sample: "samples/groom-sample.png",
                      },
                      {
                        slot: "bridePhoto" as const,
                        label: "Bride Portrait (for Medallion)",
                        sample: "samples/bride-sample.png",
                      },
                      {
                        slot: "crestImage" as const,
                        label: "Sacred Crest / Ganesha Emblem",
                        sample: "indian/ganesha-mandala.png",
                      },
                    ].map(({ slot, label, sample }) => {
                      const val = form[slot];
                      const isUp = uploadingSlot === slot;
                      const isCut = cuttingSlot === slot;
                      const isSty = stylizingSlot === slot;
                      return (
                        <div
                          key={slot}
                          className="rounded-xl border border-[#e6d7be] bg-[#fffdf9] p-4 flex gap-3.5 items-center"
                        >
                          <div className="w-24 h-28 rounded-xl border border-[#dcc7a4] bg-[repeating-conic-gradient(#f5ebd8_0%_25%,#fffdf9_0%_50%)] bg-[length:14px_14px] overflow-hidden shrink-0 flex items-center justify-center">
                            <img
                              src={`/media/${val}`}
                              className="w-full h-full object-contain"
                              alt={label}
                            />
                          </div>
                          <div className="flex-1 min-w-0 space-y-2">
                            <div className="text-xs font-bold text-[#5b0d15]">{label}</div>
                            <div className="flex flex-wrap gap-1.5">
                              <label className="inline-flex items-center gap-1 rounded-lg bg-[#7a1421] hover:bg-[#5b0d15] text-[#fde8b2] px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer">
                                {isUp ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                  <Upload className="w-3 h-3" />
                                )}
                                Upload
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const f = e.target.files?.[0];
                                    if (f) handleUploadImage(slot, f);
                                  }}
                                />
                              </label>

                              <button
                                type="button"
                                disabled={!comfyOnline || isCut}
                                onClick={() => handleRemoveBg(slot)}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#d4a843] bg-[#fff7e2] hover:bg-[#fcedc4] disabled:opacity-45 text-[#6e4606] px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer"
                              >
                                {isCut ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                  <Scissors className="w-3 h-3" />
                                )}
                                Remove BG
                              </button>

                              {slot !== "crestImage" && (
                                <button
                                  type="button"
                                  disabled={!comfyOnline || isSty}
                                  onClick={() => handleStylizePhoto(slot)}
                                  className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#7a1421] hover:brightness-110 disabled:opacity-45 text-white px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer shadow-xs"
                                >
                                  {isSty ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                  ) : (
                                    <Sparkles className="w-3 h-3" />
                                  )}
                                  Vector Art
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => updateField(slot, sample)}
                                className="rounded-lg border border-[#dcc7a4] bg-white hover:bg-[#faf0df] px-2 py-1.5 text-[11px] text-[#6e4e34] cursor-pointer"
                              >
                                Sample
                              </button>

                              {slot !== "crestImage" && (
                                <button
                                  type="button"
                                  onClick={() => setActiveAssetSlot(slot)}
                                  className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold cursor-pointer ${
                                    activeAssetSlot === slot
                                      ? "border-[#7a1421] bg-[#fff3dc] text-[#7a1421]"
                                      : "border-[#dcc7a4] bg-white text-[#5b0d15] hover:bg-[#faf0df]"
                                  }`}
                                >
                                  Saved Library
                                </button>
                              )}
                            </div>

                            {slot === "crestImage" && crestOptions.length > 0 && (
                              <div className="flex flex-wrap gap-1 pt-1">
                                {crestOptions.map((c) => (
                                  <button
                                    key={c.path}
                                    type="button"
                                    onClick={() => updateField("crestImage", c.path)}
                                    className={`text-[10px] px-1.5 py-0.5 rounded border cursor-pointer ${
                                      form.crestImage === c.path
                                        ? "border-[#7a1421] bg-[#fff3dc] text-[#7a1421] font-semibold"
                                        : "border-[#e5d4b7] text-[#6e4e34]"
                                    }`}
                                  >
                                    {c.name.replace(".png", "").replace(/-/g, " ")}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Previously Uploaded, Cutout & Vector-Converted Images Gallery */}
                  <div className="rounded-xl border border-[#e5d4b7] bg-[#fffcf7] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-cormorant text-lg font-bold text-[#5b0d15]">
                          Previously Uploaded &amp; Converted Images
                        </h3>
                        <p className="text-[11px] text-[#735135]">
                          Click any image below to assign it directly to{" "}
                          <strong>
                            {activeAssetSlot === "couplePhoto"
                              ? "Couple Photo"
                              : activeAssetSlot === "groomPhoto"
                              ? "Groom Portrait"
                              : "Bride Portrait"}
                          </strong>
                          .
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1 bg-[#f6ecd9] p-1 rounded-lg">
                        {[
                          { slot: "couplePhoto" as const, label: "For Couple" },
                          { slot: "groomPhoto" as const, label: "For Groom" },
                          { slot: "bridePhoto" as const, label: "For Bride" },
                        ].map((opt) => (
                          <button
                            key={opt.slot}
                            type="button"
                            onClick={() => setActiveAssetSlot(opt.slot)}
                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                              activeAssetSlot === opt.slot
                                ? "bg-[#7a1421] text-[#fde8b2]"
                                : "text-[#5b0d15] hover:bg-white/60"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {[
                        { id: "all" as const, label: `All Saved (${uploadedAssets.length + sampleAssets.length})` },
                        {
                          id: "vector" as const,
                          label: `✨ Vector Art (${uploadedAssets.filter((a) => a.kind === "vector").length})`,
                        },
                        {
                          id: "cutout" as const,
                          label: `✂️ BG Cutouts (${uploadedAssets.filter((a) => a.kind === "cutout").length})`,
                        },
                        {
                          id: "photo" as const,
                          label: `📷 Uploaded Photos (${uploadedAssets.filter((a) => a.kind === "photo").length})`,
                        },
                        { id: "sample" as const, label: `Samples (${sampleAssets.length})` },
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setAssetFilter(f.id)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold border cursor-pointer ${
                            assetFilter === f.id
                              ? "border-[#7a1421] bg-[#7a1421] text-[#fde8b2]"
                              : "border-[#dcc7a4] bg-white text-[#5b0d15] hover:bg-[#faf0df]"
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>

                    {(() => {
                      const combined = [
                        ...uploadedAssets,
                        ...sampleAssets.map((s) => ({ ...s, kind: "sample" })),
                      ].filter((a) => assetFilter === "all" || a.kind === assetFilter);

                      if (combined.length === 0) {
                        return (
                          <div className="text-xs text-[#735135] py-4 text-center bg-white rounded-lg border border-dashed border-[#dcc7a4]">
                            No images in this filter yet. Upload a photo or convert one with Vector Art / Remove BG above.
                          </div>
                        );
                      }

                      return (
                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-72 overflow-y-auto pr-1">
                          {combined.map((asset) => {
                            const isCurrent = form[activeAssetSlot] === asset.path;
                            const badge =
                              asset.kind === "vector"
                                ? "✨ Vector"
                                : asset.kind === "cutout"
                                ? "✂️ Cutout"
                                : asset.kind === "sample"
                                ? "Sample"
                                : "📷 Photo";
                            return (
                              <button
                                key={asset.path}
                                type="button"
                                onClick={() => {
                                  updateField(activeAssetSlot, asset.path);
                                  showToast("ok", `Assigned ${asset.name} to ${activeAssetSlot.replace("Photo", " photo")}.`);
                                }}
                                className={`group text-left rounded-xl border p-2 transition cursor-pointer flex flex-col ${
                                  isCurrent
                                    ? "border-[#7a1421] bg-[#fff5e4] ring-2 ring-[#d4a843]/70"
                                    : "border-[#e6d7be] bg-white hover:border-[#c9963b]"
                                }`}
                              >
                                <div className="relative h-24 w-full rounded-lg bg-[repeating-conic-gradient(#f5ebd8_0%_25%,#fffdf9_0%_50%)] bg-[length:12px_12px] overflow-hidden flex items-center justify-center mb-1.5">
                                  <img
                                    src={asset.url}
                                    alt={asset.name}
                                    className="w-full h-full object-contain group-hover:scale-105 transition"
                                  />
                                  <span className="absolute top-1 left-1 rounded-full bg-black/70 text-[#fde8b2] px-1.5 py-0.5 text-[9px] font-semibold">
                                    {badge}
                                  </span>
                                </div>
                                <div className="text-[10px] font-medium text-[#5b0d15] truncate w-full">
                                  {asset.name.replace(/^\d+-/, "")}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              )}

              {/* TAB 3: FUNCTIONS & VENUES */}
              {tab === "functions" && (
                <div className="space-y-5">
                  <div className="rounded-xl border border-[#eadcc4] bg-[#fffcf7] p-4">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#7a1421] mb-3">
                      Main Wedding Headline Date & Venue
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-[#6e4e34] mb-1">
                          Wedding Date
                        </label>
                        <input
                          value={form.weddingDate}
                          onChange={(e) => updateField("weddingDate", e.target.value)}
                          className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-sm font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-[#6e4e34] mb-1">
                          Day of Week
                        </label>
                        <input
                          value={form.weddingDay}
                          onChange={(e) => updateField("weddingDay", e.target.value)}
                          className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-[#6e4e34] mb-1">
                          Main Time
                        </label>
                        <input
                          value={form.weddingTime}
                          onChange={(e) => updateField("weddingTime", e.target.value)}
                          className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-sm"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-medium text-[#6e4e34] mb-1">
                          Primary Venue Name
                        </label>
                        <input
                          value={form.primaryVenue}
                          onChange={(e) => updateField("primaryVenue", e.target.value)}
                          className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-sm font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-[#6e4e34] mb-1">
                          City / State
                        </label>
                        <input
                          value={form.primaryCity}
                          onChange={(e) => updateField("primaryCity", e.target.value)}
                          className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Functions List */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-cormorant text-xl font-bold text-[#5b0d15]">
                        Ceremonies & Functions ({form.functions.length})
                      </h3>
                      <p className="text-xs text-[#735135]">
                        {activeTemplate
                          ? `${activeTemplate.name} showcases up to ${activeTemplate.maxFunctionsDisplay} functions.`
                          : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={addFunction}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#7a1421] hover:bg-[#5b0d15] text-[#fde8b2] px-3 py-1.5 text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Function
                    </button>
                  </div>

                  <div className="space-y-3">
                    {form.functions.map((fn, idx) => (
                      <div
                        key={fn.id || idx}
                        className="rounded-xl border border-[#e6d7be] bg-[#fffdf9] p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-bold text-[#7a1421]">
                            <span className="w-5 h-5 rounded-full bg-[#7a1421] text-[#fde8b2] flex items-center justify-center text-[11px]">
                              {idx + 1}
                            </span>
                            {fn.name || "Untitled Function"}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => moveFn(idx, -1)}
                              disabled={idx === 0}
                              className="p-1 rounded border border-[#e5d4b7] disabled:opacity-35 cursor-pointer"
                            >
                              <ArrowUp className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveFn(idx, 1)}
                              disabled={idx === form.functions.length - 1}
                              className="p-1 rounded border border-[#e5d4b7] disabled:opacity-35 cursor-pointer"
                            >
                              <ArrowDown className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFn(idx)}
                              disabled={form.functions.length <= 1}
                              className="p-1 rounded border border-red-200 text-red-700 hover:bg-red-50 disabled:opacity-35 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <div>
                            <label className="block text-[11px] text-[#6e4e34] mb-0.5">
                              Function Name
                            </label>
                            <input
                              value={fn.name}
                              onChange={(e) => updateFn(idx, { name: e.target.value })}
                              className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-xs font-semibold"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-[#6e4e34] mb-0.5">
                              Subtitle / Tagline
                            </label>
                            <input
                              value={fn.subtitle || ""}
                              onChange={(e) => updateFn(idx, { subtitle: e.target.value })}
                              className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-[#6e4e34] mb-0.5">
                              Visual Card Theme
                            </label>
                            <select
                              value={fn.theme}
                              onChange={(e) =>
                                updateFn(idx, { theme: e.target.value as FunctionTheme })
                              }
                              className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-xs"
                            >
                              {THEME_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] text-[#6e4e34] mb-0.5">
                              Date
                            </label>
                            <input
                              value={fn.date}
                              onChange={(e) => updateFn(idx, { date: e.target.value })}
                              className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-[#6e4e34] mb-0.5">
                              Day
                            </label>
                            <input
                              value={fn.day || ""}
                              onChange={(e) => updateFn(idx, { day: e.target.value })}
                              className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-[#6e4e34] mb-0.5">
                              Time
                            </label>
                            <input
                              value={fn.time}
                              onChange={(e) => updateFn(idx, { time: e.target.value })}
                              className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-xs"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-[#6e4e34] mb-0.5">
                              Venue
                            </label>
                            <input
                              value={fn.venue}
                              onChange={(e) => updateFn(idx, { venue: e.target.value })}
                              className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-[#6e4e34] mb-0.5">
                              City
                            </label>
                            <input
                              value={fn.city || ""}
                              onChange={(e) => updateFn(idx, { city: e.target.value })}
                              className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-xs"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] text-[#6e4e34] mb-0.5">
                              Dress Code / Note
                            </label>
                            <input
                              value={fn.dressCode || ""}
                              onChange={(e) => updateFn(idx, { dressCode: e.target.value })}
                              className="w-full rounded-lg border border-[#dcc7a4] bg-white px-2.5 py-1.5 text-xs"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: MUSIC & RSVP */}
              {tab === "music" && (
                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#7a1421]">
                        Background Wedding Music
                      </label>
                      <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcc7a4] bg-[#fff8ed] hover:bg-[#f8ead0] px-3 py-1.5 text-xs font-semibold text-[#5b0d15] cursor-pointer">
                        {uploadingSlot === "musicTrack" ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Upload className="w-3.5 h-3.5" />
                        )}
                        Upload Custom Song (.mp3 / .m4a / .wav)
                        <input
                          type="file"
                          accept="audio/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleUploadMusic(f);
                          }}
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {musicTracks.map((trk) => {
                        const selected = form.musicTrack === trk.path;
                        const isPlaying = playingTrackId === trk.id;
                        return (
                          <div
                            key={trk.id}
                            onClick={() => updateField("musicTrack", trk.path)}
                            className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 cursor-pointer transition ${
                              selected
                                ? "border-[#7a1421] bg-[#fff7e8] ring-2 ring-[#d4a843]/50"
                                : "border-[#e6d7be] bg-[#fffdf9] hover:border-[#c9963b]"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-[#5b0d15] truncate">
                                {trk.title}
                              </div>
                              <div className="text-[11px] text-[#735135]">
                                {trk.mood} • {trk.duration}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleSampleTrack(trk);
                              }}
                              className="w-8 h-8 rounded-full bg-[#7a1421] text-[#fde8b2] flex items-center justify-center shrink-0 cursor-pointer"
                            >
                              {isPlaying ? (
                                <Square className="w-3.5 h-3.5" />
                              ) : (
                                <Play className="w-3.5 h-3.5 ml-0.5" />
                              )}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#efe3cd]">
                    <div>
                      <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                        RSVP Heading
                      </label>
                      <input
                        value={form.rsvpTitle}
                        onChange={(e) => updateField("rsvpTitle", e.target.value)}
                        className="w-full rounded-lg border border-[#dcc7a4] px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                        Closing Message / Quote
                      </label>
                      <input
                        value={form.closingQuote}
                        onChange={(e) => updateField("closingQuote", e.target.value)}
                        className="w-full rounded-lg border border-[#dcc7a4] px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                      RSVP Family Names (one per line)
                    </label>
                    <textarea
                      rows={4}
                      value={form.rsvpNames.join("\n")}
                      onChange={(e) =>
                        updateField(
                          "rsvpNames",
                          e.target.value.split(/\r?\n/)
                        )
                      }
                      className="w-full rounded-lg border border-[#dcc7a4] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Live 9:16 Preview + GPU Render Engine */}
        <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-20 space-y-5">
          <div className="rounded-2xl border border-[#e5d4b7] bg-white p-5 shadow-xs flex flex-col items-center">
            <div className="w-full flex items-center justify-between mb-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#b37b1d]">
                  Live Preview
                </span>
                <h3 className="font-cormorant text-xl font-bold text-[#5b0d15]">
                  {activeTemplate?.name || "Invitation Preview"}
                </h3>
              </div>
              <span className="text-[11px] font-semibold rounded-full bg-[#faf0de] text-[#7a1421] px-2.5 py-0.5">
                1080 × 1920
              </span>
            </div>

            <LivePreview templateId={selectedTemplateId} props={form} />

            {/* Render Action */}
            <div className="w-full mt-5 pt-4 border-t border-[#efe3cd] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#6e4e34]">Render Quality</span>
                <div className="inline-flex rounded-lg border border-[#dcc7a4] overflow-hidden text-xs">
                  <button
                    type="button"
                    onClick={() => setQuality("high")}
                    className={`px-3 py-1 font-semibold cursor-pointer ${
                      quality === "high"
                        ? "bg-[#7a1421] text-[#fde8b2]"
                        : "bg-white text-[#5b0d15]"
                    }`}
                  >
                    HD Fast
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuality("master")}
                    className={`px-3 py-1 font-semibold cursor-pointer ${
                      quality === "master"
                        ? "bg-[#7a1421] text-[#fde8b2]"
                        : "bg-white text-[#5b0d15]"
                    }`}
                  >
                    Master
                  </button>
                </div>
              </div>

              <button
                type="button"
                disabled={renderJob?.status === "rendering"}
                onClick={handleRender}
                className="w-full rounded-xl bg-gradient-to-r from-[#7a1421] via-[#921828] to-[#7a1421] hover:brightness-110 disabled:opacity-60 text-[#fde9b8] py-3 px-4 font-semibold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer transition"
              >
                {renderJob?.status === "rendering" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Rendering GPU Video ({renderJob.progress}%)...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    Generate Animated Invitation Video
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={openPublishModal}
                className="w-full rounded-xl border border-[#c9963b] bg-[#fff9ec] hover:bg-[#f8ecd2] text-[#5b0d15] py-2.5 px-4 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer transition"
              >
                <Globe className="w-4 h-4 text-[#9a6a1a]" />
                Publish / Export Online Shadi Card (PHP + MySQL)
              </button>

              {renderJob && (
                <div className="rounded-xl border border-[#e5d4b7] bg-[#fffaf0] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#5b0d15]">
                      {renderJob.status === "rendering"
                        ? "raea GPU Engine Rendering..."
                        : renderJob.status === "completed"
                        ? "Render Complete!"
                        : "Render Failed"}
                    </span>
                    <span className="text-[#9a6a1a]">{renderJob.progress}%</span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-[#eadcc4] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#d4a843] to-[#7a1421] transition-all duration-300"
                      style={{ width: `${renderJob.progress}%` }}
                    />
                  </div>

                  {renderJob.logs.length > 0 && (
                    <div className="max-h-20 overflow-y-auto text-[10px] font-mono text-[#6e4e34] bg-white/80 rounded p-2 border border-[#efe3cd]">
                      {renderJob.logs.slice(-5).map((l, i) => (
                        <div key={i} className="truncate">
                          {l}
                        </div>
                      ))}
                    </div>
                  )}

                  {renderJob.status === "completed" && renderJob.videoUrl && (
                    <div className="space-y-2.5 pt-1">
                      <video
                        src={renderJob.videoUrl}
                        controls
                        playsInline
                        className="w-full max-h-[360px] rounded-xl bg-black"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={renderJob.videoUrl}
                          download={`${form.groomName}-${form.brideName}-HD.mp4`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#7a1421] text-[#fde8b2] py-2 px-3 text-xs font-semibold"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Download HD
                        </a>
                        <a
                          href={renderJob.shareUrl || renderJob.videoUrl}
                          download={`${form.groomName}-${form.brideName}-WhatsApp.mp4`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#c9963b] bg-white text-[#5b0d15] py-2 px-3 text-xs font-semibold"
                        >
                          <Video className="w-3.5 h-3.5" />
                          WhatsApp Copy
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </aside>
      </main>

      {/* Saved Renders Modal */}
      {showGallery && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#fffaf1] border border-[#dcc7a4] rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 border-b border-[#e5d4b7] flex items-center justify-between">
              <h3 className="font-cormorant text-2xl font-bold text-[#5b0d15]">
                Generated Invitation Videos
              </h3>
              <button
                type="button"
                onClick={() => setShowGallery(false)}
                className="p-1.5 rounded-lg hover:bg-[#f2e5ce] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {savedRenders.length === 0 ? (
                <p className="text-sm text-[#735135] col-span-full py-8 text-center">
                  No invitations generated yet. Customize a template and click Generate!
                </p>
              ) : (
                savedRenders.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[#e5d4b7] bg-white p-3 space-y-2"
                  >
                    <video
                      src={item.videoUrl}
                      controls
                      className="w-full aspect-[9/16] rounded-lg bg-black object-contain"
                    />
                    <div className="font-cormorant text-lg font-bold text-[#5b0d15]">
                      {item.coupleTitle}
                    </div>
                    <div className="text-xs text-[#735135]">
                      {item.templateName} • {item.weddingDate}
                    </div>
                    <div className="flex gap-2 pt-1">
                      <a
                        href={item.videoUrl}
                        download={`${item.id}.mp4`}
                        className="flex-1 text-center rounded-lg bg-[#7a1421] text-[#fde8b2] py-1.5 text-xs font-semibold"
                      >
                        HD MP4
                      </a>
                      <a
                        href={item.shareUrl}
                        download={`${item.id}-whatsapp.mp4`}
                        className="flex-1 text-center rounded-lg border border-[#c9963b] text-[#5b0d15] py-1.5 text-xs font-semibold"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sample Video Showcase Modal */}
      {previewSample && previewSample.videoUrl && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#fffaf1] border border-[#dcc7a4] rounded-2xl max-w-md w-full p-5 space-y-3.5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a6a1a]">
                  Rendered raea Sample
                </div>
                <h3 className="font-cormorant text-xl font-bold text-[#5b0d15]">
                  {previewSample.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewSample(null)}
                className="p-1.5 rounded-lg hover:bg-[#f2e5ce] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <video
              src={previewSample.videoUrl}
              controls
              autoPlay
              playsInline
              className="w-full max-h-[540px] rounded-xl bg-black object-contain"
            />
            <div className="flex items-center justify-between gap-2">
              <a
                href={previewSample.videoUrl}
                download={`${previewSample.id}-sample.mp4`}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#7a1421] text-[#fde8b2] py-2 px-3 text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                Download Sample MP4
              </a>
              <button
                type="button"
                onClick={() => {
                  const t = templates.find((item) => item.id === previewSample.id);
                  if (t) handleSelectTemplate(t);
                  setPreviewSample(null);
                }}
                className="rounded-lg border border-[#c9963b] bg-white px-4 py-2 text-xs font-semibold text-[#5b0d15] cursor-pointer"
              >
                Use Template
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Online Shadi Card Publisher Modal (Hostinger PHP + MySQL / Laragon) */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#fffaf1] border border-[#dcc7a4] rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#9a6a1a]">
                  Online RSVP Card & Client Guest Tracker
                </div>
                <h3 className="font-cormorant text-2xl font-bold text-[#5b0d15]">
                  Publish / Export Online Shadi Card
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPublishModal(false)}
                className="p-1.5 rounded-lg hover:bg-[#f2e5ce] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#6e4e34] leading-relaxed">
              Shagun Studio stays 100% offline. Only the web Shadi Card runs online on Hostinger (or Laragon locally)
              so guests can click <strong>Mark Attendance</strong> and store their RSVP into MySQL.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                  Card URL Slug
                </label>
                <input
                  value={pubSlug}
                  onChange={(e) => setPubSlug(e.target.value)}
                  className="w-full rounded-lg border border-[#dcc7a4] bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                  Host Dashboard Passcode (min 4 characters)
                </label>
                <input
                  type="password"
                  value={pubPin}
                  onChange={(e) => setPubPin(e.target.value)}
                  placeholder="Enter strong private passcode"
                  className="w-full rounded-lg border border-[#dcc7a4] bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                  Wedding Style / Tradition
                </label>
                <select
                  value={pubReligion}
                  onChange={(e) => setPubReligion(e.target.value as "hindu" | "muslim" | "christian")}
                  className="w-full rounded-lg border border-[#dcc7a4] bg-white px-3 py-2 text-xs"
                >
                  <option value="hindu">Hindu Wedding</option>
                  <option value="muslim">Muslim Nikah / Walima</option>
                  <option value="christian">Christian Chapel Vows</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5b0d15] mb-1">
                  Web Shadi Card Theme
                </label>
                <select
                  value={pubCardStyle}
                  onChange={(e) => setPubCardStyle(e.target.value)}
                  className="w-full rounded-lg border border-[#dcc7a4] bg-white px-3 py-2 text-xs"
                >
                  <option value="hindu-royal">Palace Courtyard Gates (3D Jharokha Doors)</option>
                  <option value="hindu-crimson">Rajwada Silk Theatre (Velvet Stage Curtains)</option>
                  <option value="pastel-garden">Blush Botanical Envelope (Wax Seal Unfold)</option>
                  <option value="emerald-sangeet">Starlight Sangeet Gala (Disco &amp; Lanterns)</option>
                  <option value="muslim-nikah">Mughal Emerald Mashrabiya (3D Lattice Doors)</option>
                  <option value="muslim-ivory">Pearl Marble Sanctuary (Ivory Arch Doors)</option>
                  <option value="christian-vows">Cathedral Gate-Fold (Ivory &amp; Sage Booklet)</option>
                  <option value="christian-rose">Blush Manor Chapel (Rose Gate-Fold)</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <label className="block text-xs font-semibold text-[#5b0d15]">
                  PHP Portal URL (Local PHP, Laragon, or Hostinger URL)
                </label>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold border ${
                    portalStatus.checking
                      ? "bg-amber-50 text-amber-800 border-amber-200"
                      : portalStatus.ok
                      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                      : "bg-red-50 text-red-800 border-red-200"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      portalStatus.checking
                        ? "bg-amber-500 animate-pulse"
                        : portalStatus.ok
                        ? "bg-emerald-500"
                        : "bg-red-500"
                    }`}
                  />
                  {portalStatus.checking
                    ? "Checking Portal..."
                    : portalStatus.ok
                    ? "PHP + MySQL Online"
                    : portalStatus.error || "Portal Offline"}
                </span>
              </div>
              <div className="flex gap-2">
                <input
                  value={pubPortalUrl}
                  onChange={(e) => setPubPortalUrl(e.target.value)}
                  placeholder="http://127.0.0.1:8085 or http://localhost/shadicards"
                  className="flex-1 rounded-lg border border-[#dcc7a4] bg-white px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={() => void checkPortalHealth(pubPortalUrl)}
                  className="rounded-lg border border-[#dcc7a4] bg-white hover:bg-[#faf0df] px-3 py-2 text-xs font-semibold text-[#5b0d15] cursor-pointer shrink-0"
                >
                  Test / Start
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[
                  { label: "Local PHP (127.0.0.1:8085)", url: "http://127.0.0.1:8085" },
                  { label: "Laragon (localhost/shadicards)", url: "http://localhost/shadicards" },
                  { label: "Laragon Domain (shadicards.test)", url: "http://shadicards.test" },
                ].map((preset) => (
                  <button
                    key={preset.url}
                    type="button"
                    onClick={() => {
                      setPubPortalUrl(preset.url);
                      void checkPortalHealth(preset.url);
                    }}
                    className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold cursor-pointer ${
                      pubPortalUrl.replace(/\/+$/, "") === preset.url
                        ? "border-[#7a1421] bg-[#7a1421] text-[#fde8b2]"
                        : "border-[#dcc7a4] bg-white hover:bg-[#faf0df] text-[#5b0d15]"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled={exportingCard}
              onClick={handleExportOnlineCard}
              className="w-full rounded-xl bg-[#7a1421] hover:bg-[#5b0d15] disabled:opacity-60 text-[#fde8b2] py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              {exportingCard ? <Loader2 className="w-4 h-4 animate-spin" /> : <Globe className="w-4 h-4" />}
              {exportingCard ? "Publishing & Packaging Card..." : "Export & Publish to PHP Portal"}
            </button>

            {exportResult && (
              <div
                className={`rounded-xl border p-4 space-y-3 text-xs ${
                  exportResult.publishedLive
                    ? "border-emerald-300 bg-emerald-50/50"
                    : "border-red-300 bg-red-50/60"
                }`}
              >
                <div
                  className={`font-semibold ${
                    exportResult.publishedLive ? "text-[#0b3b2e]" : "text-red-800"
                  }`}
                >
                  {exportResult.publishedLive
                    ? "Published LIVE to PHP + MySQL!"
                    : `Live publish failed (${exportResult.portalError || "Portal unreachable"}). Offline package was saved, so the live URL is not active yet.`}
                </div>
                {exportResult.publishedLive ? (
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={exportResult.cardUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#7a1421] text-[#fde8b2] px-3 py-2 font-semibold"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Open Public Shadi Card
                    </a>
                    <a
                      href={exportResult.dashboardUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#c9963b] bg-[#fffaf0] text-[#5b0d15] px-3 py-2 font-semibold"
                    >
                      <Users className="w-3.5 h-3.5" />
                      Open Protected Client Attendance Dashboard
                    </a>
                    {exportResult.portalHomeUrl && (
                      <a
                        href={exportResult.portalHomeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#dcc7a4] bg-white text-[#5b0d15] px-3 py-2 font-semibold"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        Browse All Cards Portal
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="text-[11px] text-red-900 space-y-1.5">
                    <div>
                      Start MySQL (in Laragon) or click <strong>Test / Start</strong> above, then click{" "}
                      <strong>Export &amp; Publish to PHP Portal</strong> again so the card is written to MySQL (otherwise opening the card URL returns 404 Not Found).
                    </div>
                  </div>
                )}
                <div className="text-[11px] text-[#6e4e34]">
                  Hostinger SQL saved at: <code>{exportResult.sqlFile}</code>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add Template Extensibility Modal */}
      {showTemplateHelp && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#fffaf1] border border-[#dcc7a4] rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-cormorant text-2xl font-bold text-[#5b0d15]">
                Adding New Templates with raea
              </h3>
              <button
                type="button"
                onClick={() => setShowTemplateHelp(false)}
                className="p-1.5 rounded-lg hover:bg-[#f2e5ce] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#4a331d] leading-relaxed">
              Shagun Studio automatically discovers any new folder placed inside{" "}
              <code className="px-1.5 py-0.5 rounded bg-[#f2e5ce] text-xs">
                raea-studio/projects/shadi-invites/templates/&lt;template-id&gt;/
              </code>
              . Just add two files and click <strong>Reload Templates</strong>:
            </p>
            <div className="rounded-xl bg-[#2a1510] text-[#fce7b2] p-4 text-xs font-mono space-y-2 overflow-x-auto">
              <div>1. templates/my-theme/template.json (name, durationSeconds, palette, previewCover)</div>
              <div>2. templates/my-theme/edit.tsx (raea TSX reading InvitationProps &amp; IndianMotifs)</div>
            </div>
            <p className="text-xs text-[#735135]">
              All shared Indian motifs (Marigold Toran, Jharokha Arch, Ganesha Mandala, Haldi Decor,
              Sangeet Lights, Palki Doli, Falling Petals) live in{" "}
              <code>components/IndianMotifs.tsx</code> and <code>assets/indian/</code>.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
