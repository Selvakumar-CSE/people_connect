import type { CommunityPostKind, CommunityPostStatus } from "@/integrations/supabase/database.types";

export const POST_KINDS: {
  kind: CommunityPostKind;
  icon: string;
  bn: string;
  en: string;
  tone: "brand" | "emergency" | "verified" | "warning";
}[] = [
  { kind: "report", icon: "📢", bn: "புகார்", en: "Report", tone: "brand" },
  { kind: "emergency", icon: "🚨", bn: "அவசரம்", en: "Emergency", tone: "emergency" },
  { kind: "discussion", icon: "💬", bn: "கலந்துரையாடல்", en: "Discussion", tone: "brand" },
  { kind: "verified", icon: "✅", bn: "சரிபார்க்கப்பட்ட தகவல்", en: "Verified Info", tone: "verified" },
  { kind: "rights", icon: "🛡️", bn: "உரிமைகள்", en: "Rights", tone: "verified" },
  { kind: "missing", icon: "👤", bn: "காணாமல் போனவர்", en: "Missing Person", tone: "warning" },
  { kind: "poll", icon: "🗳️", bn: "கருத்துக்கணிப்பு", en: "Poll", tone: "brand" },
  { kind: "event", icon: "📅", bn: "நிகழ்வு", en: "Event", tone: "warning" },
];

export const KIND_MAP = Object.fromEntries(POST_KINDS.map((k) => [k.kind, k])) as Record<
  CommunityPostKind,
  (typeof POST_KINDS)[number]
>;

export const TONE_CLASS = {
  brand: "bg-brand-soft text-primary",
  emergency: "bg-emergency-soft text-emergency",
  verified: "bg-verified-soft text-verified",
  warning: "bg-warning-soft text-warning",
} as const;

export const STATUS_LABEL: Record<CommunityPostStatus, { bn: string; en: string; cls: string }> = {
  verified: { bn: "சரிபார்க்கப்பட்டது", en: "Verified", cls: "bg-verified-soft text-verified" },
  pending: { bn: "சரிபார்க்கப்படுகிறது", en: "Under review", cls: "bg-warning-soft text-warning" },
  disputed: { bn: "சர்ச்சைக்குரியது", en: "Disputed", cls: "bg-emergency-soft text-emergency" },
};

export const LEVEL_LABEL = {
  critical: { bn: "மிகவும் அவசரம்", en: "Critical" },
  high: { bn: "அதிகம்", en: "High" },
  moderate: { bn: "மிதமானது", en: "Moderate" },
} as const;

export const DISTRICTS = [
  { bn: "சென்னை", en: "Chennai" },
  { bn: "கோயம்புத்தூர்", en: "Coimbatore" },
  { bn: "மதுரை", en: "Madurai" },
  { bn: "திருச்சிராப்பள்ளி", en: "Tiruchirappalli" },
  { bn: "சேலம்", en: "Salem" },
  { bn: "திருநெல்வேலி", en: "Tirunelveli" },
  { bn: "வேலூர்", en: "Vellore" },
  { bn: "ஈரோடு", en: "Erode" },
] as const;

const TA_DIGITS = ["௦", "௧", "௨", "௩", "௪", "௫", "௬", "௭", "௮", "௯"];

/** Format a number with Tamil digits. */
export function toBnNumber(value: number): string {
  return value
    .toLocaleString("en-US")
    .replace(/\d/g, (d) => TA_DIGITS[Number(d)]);
}

/** Bilingual relative time for an ISO timestamp. */
export function relativeTime(iso: string): { bn: string; en: string } {
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return { bn: "இப்போதுதான்", en: "just now" };
  if (mins < 60) return { bn: `${toBnNumber(mins)} நிமிடங்களுக்கு முன்பு`, en: `${mins} minutes ago` };
  const hours = Math.floor(mins / 60);
  if (hours < 24) return { bn: `${toBnNumber(hours)} மணி நேரத்திற்கு முன்பு`, en: `${hours} hours ago` };
  const days = Math.floor(hours / 24);
  if (days < 30) return { bn: `${toBnNumber(days)} நாட்களுக்கு முன்பு`, en: `${days} days ago` };
  const months = Math.floor(days / 30);
  return { bn: `${toBnNumber(months)} மாதங்களுக்கு முன்பு`, en: `${months} months ago` };
}

/** Two-character avatar initials, preferring the Tamil name. */
export function initialsFor(nameBn: string | null, nameEn: string | null): string {
  const source = (nameBn || nameEn || "குடிமகன்").trim();
  return source.slice(0, 2);
}
