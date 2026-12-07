/**
 * Demo protest layer — keeps Protest Mode fully functional before
 * `supabase/protest.sql` is applied. Persisted in localStorage and synced
 * across surfaces through a window event (same contract as the other demo
 * layers in this project).
 */

import type { ProtestKind, ProtestUpdate } from "@/services/protest";

export const PROTEST_DEMO_EVENT = "protidhwani:demo-protest";
const STORE_KEY = "protidhwani:protest-demo";

function minutesAgo(m: number): string {
  return new Date(Date.now() - m * 60_000).toISOString();
}

function seed(): ProtestUpdate[] {
  return [
    {
      id: "demo-protest-1",
      user_id: "demo-shahbagh-desk",
      author: { bn: "சென்னை தன்னார்வ உதவி மையம்", en: "Chennai volunteer desk" },
      kind: "route",
      title_bn: "ஷாஹ்பாக் சந்திப்பில் மாற்றுப் பாதுகாப்பான பாதை திறக்கப்பட்டது",
      title_en: "Alternate safe route open at Shahbagh",
      body: "காட்டாபன் வழியாக நீல்கேத் வரை நடைபாதை சீராக உள்ளது · Walking path clear via Katabon to Nilkhet",
      place: "தியாகராய நகர் · T. Nagar",
      district: "Chennai",
      upazila: "T. Nagar",
      lat: 13.0418,
      lng: 80.2341,
      verified: true,
      confirmations: 6,
      created_at: minutesAgo(2),
      updated_at: minutesAgo(2),
      is_demo: true,
    },
    {
      id: "demo-protest-2",
      user_id: "demo-tsc",
      author: { bn: "டிஎஸ்சி மருத்துவக் குழு", en: "TSC medical team" },
      kind: "firstaid",
      title_bn: "முதலுதவி மையம் · டிஎஸ்சி",
      title_en: "First aid point at TSC",
      body: "உப்புநீர்க் கரைசல், கட்டுகள் மற்றும் கண்களைக் கழுவும் வசதி உள்ளது · Saline, bandages and eye wash available",
      place: "டிஎஸ்சி · TSC",
      district: "Chennai",
      upazila: "Ramna",
      lat: 23.7333,
      lng: 90.3936,
      verified: true,
      confirmations: 5,
      created_at: minutesAgo(11),
      updated_at: minutesAgo(11),
      is_demo: true,
    },
    {
      id: "demo-protest-3",
      user_id: "demo-coord",
      author: { bn: "ஒருங்கிணைப்புக் குழு", en: "Coordination team" },
      kind: "announcement",
      title_bn: "தன்னார்வலர் ஒருங்கிணைப்புக் கூட்டம் இரவு 8 மணிக்கு",
      title_en: "Volunteer coordination at 8 PM",
      body: "ஒவ்வொரு வார்டிலிருந்தும் இரண்டு பிரதிநிதிகள் வரவும் · Two representatives from each ward",
      place: "தோயெல் சதுக்கம் · Doel Chattar",
      district: "Chennai",
      upazila: "Ramna",
      lat: 23.7275,
      lng: 90.4,
      verified: true,
      confirmations: 4,
      created_at: minutesAgo(35),
      updated_at: minutesAgo(35),
      is_demo: true,
    },
    {
      id: "demo-protest-4",
      user_id: "demo-crowd",
      author: { bn: "குடிமக்கள் பார்வையாளர்", en: "Citizen observer" },
      kind: "crowd",
      title_bn: "மத்ஸ்ய பவன் சந்திப்பில் கூட்டம் அதிகரிக்கிறது",
      title_en: "Crowd building near Matsya Bhaban",
      body: "போக்குவரத்து மாற்றுப் பாதைக்கு திருப்பப்படுகிறது · Traffic is being diverted",
      place: "மத்ஸ்ய பவன் · Matsya Bhaban",
      district: "Chennai",
      upazila: "Ramna",
      lat: 23.7355,
      lng: 90.4055,
      verified: false,
      confirmations: 2,
      created_at: minutesAgo(6),
      updated_at: minutesAgo(6),
      is_demo: true,
    },
  ];
}

function read(): ProtestUpdate[] {
  if (typeof window === "undefined") return seed();
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) {
      const initial = seed();
      window.localStorage.setItem(STORE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw) as ProtestUpdate[];
  } catch {
    return seed();
  }
}

function write(rows: ProtestUpdate[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORE_KEY, JSON.stringify(rows));
  window.dispatchEvent(new CustomEvent(PROTEST_DEMO_EVENT));
}

export function isDemoUpdate(id: string): boolean {
  return id.startsWith("demo-protest");
}

export function demoListUpdates(): ProtestUpdate[] {
  return read().sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export function demoCreateUpdate(input: {
  user_id: string;
  author: { bn: string; en: string } | null;
  kind: ProtestKind;
  title_bn: string;
  title_en: string | null;
  body: string | null;
  place: string | null;
  district: string | null;
  upazila: string | null;
  lat: number | null;
  lng: number | null;
}): ProtestUpdate {
  const now = new Date().toISOString();
  const row: ProtestUpdate = {
    id: `demo-protest-${crypto.randomUUID()}`,
    verified: false,
    confirmations: 0,
    created_at: now,
    updated_at: now,
    is_demo: true,
    ...input,
  };
  write([row, ...read()]);
  return row;
}

/** Toggle a confirmation for the local reader; auto-verifies at 3. */
export function demoToggleConfirm(id: string, on: boolean): ProtestUpdate | null {
  const rows = read();
  const row = rows.find((r) => r.id === id);
  if (!row) return null;
  row.confirmations = Math.max(0, row.confirmations + (on ? 1 : -1));
  row.verified = row.confirmations >= 3;
  row.updated_at = new Date().toISOString();
  write(rows);
  return row;
}

export function subscribeDemoProtest(onChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => onChange();
  window.addEventListener(PROTEST_DEMO_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(PROTEST_DEMO_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
