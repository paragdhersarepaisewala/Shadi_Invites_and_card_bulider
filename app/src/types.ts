export type FunctionTheme =
  | "courtyard"
  | "starry"
  | "sunset"
  | "crimson"
  | "haldi"
  | "sangeet"
  | "mandap"
  | "vidaai";

export interface FunctionItem {
  id: string;
  name: string;
  subtitle?: string;
  date: string;
  day?: string;
  time: string;
  venue: string;
  city?: string;
  dressCode?: string;
  theme: FunctionTheme;
}

export interface InvitationProps {
  templateId?: string;
  auspiciousHeader: string;
  invocationShloka: string;
  openingSubtitle: string;
  hostLine: string;
  groomName: string;
  groomTitle?: string;
  groomParents: string;
  brideName: string;
  brideTitle?: string;
  brideParents: string;
  joinWord: string;
  monogram: string;
  weddingDate: string;
  weddingDay: string;
  weddingTime: string;
  primaryVenue: string;
  primaryCity: string;
  functions: FunctionItem[];
  closingQuote: string;
  rsvpTitle: string;
  rsvpNames: string[];
  couplePhoto: string;
  groomPhoto: string;
  bridePhoto: string;
  crestImage: string;
  musicTrack: string;
}

export interface TemplateMeta {
  id: string;
  name: string;
  tagline: string;
  description: string;
  entry: string;
  compositionId: string;
  width: number;
  height: number;
  fps: number;
  durationSeconds: number;
  recommendedMusic: string;
  palette: string[];
  tags: string[];
  supportsFunctions: boolean;
  maxFunctionsDisplay: number;
  previewCover: string;
}

export interface MusicTrack {
  id: string;
  path: string;
  title: string;
  mood: string;
  duration: string;
  url: string;
}

export interface RenderJob {
  id: string;
  templateId: string;
  templateName: string;
  coupleTitle: string;
  weddingDate: string;
  status: "rendering" | "completed" | "failed";
  progress: number;
  logs: string[];
  videoUrl: string | null;
  shareUrl: string | null;
  error: string | null;
}

export interface SavedRender {
  id: string;
  templateId: string;
  templateName: string;
  coupleTitle: string;
  weddingDate: string;
  createdAt: string;
  durationMs: number;
  videoUrl: string;
  shareUrl: string;
}

export interface SampleVideoMeta {
  id: string;
  name: string;
  exists: boolean;
  sizeBytes: number;
  videoUrl: string | null;
  sheetUrl: string | null;
}

export interface ExportCardResult {
  ok: boolean;
  slug: string;
  exportDir: string;
  sqlFile: string;
  sqlContent: string;
  publishedLive: boolean;
  portalError: string | null;
  portalUrl?: string;
  portalHomeUrl?: string;
  cardUrl: string;
  dashboardUrl: string;
}
