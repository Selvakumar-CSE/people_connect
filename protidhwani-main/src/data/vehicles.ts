/**
 * Seeded demo vehicle registry. Used as the offline/demo source when the
 * optional Supabase `vehicles` table is not provisioned (see supabase/vehicles.sql).
 */

export interface VehicleReportRecord {
  id: string;
  kind: "reckless" | "harassment" | "fake_plate" | "accident" | "other";
  noteBn: string;
  noteEn: string;
  createdAtISO: string;
  verified: boolean;
}

export interface VehicleRecord {
  plate: string;
  ownerVerified: boolean;
  registered: boolean;
  typeBn: string;
  typeEn: string;
  modelBn: string;
  modelEn: string;
  registrationExpiry: string; // YYYY
  fitnessValid: boolean;
  taxTokenValid: boolean;
  reports: VehicleReportRecord[];
}

const BN_DIGITS: Record<string, string> = {
  "௦": "0", "௧": "1", "௨": "2", "௩": "3", "௪": "4",
  "௫": "5", "௬": "6", "௭": "7", "௮": "8", "௯": "9",
};

/**
 * Normalises a plate so Tamil/English digits, dashes, and spacing all match.
 */
export function normalizePlate(input: string): string {
  return input
    .trim()
    .replace(/[௦-௯]/g, (d) => BN_DIGITS[d] ?? d)
    .replace(/[\s\-–—_.]/g, "")
    .toLowerCase();
}

export const DEMO_VEHICLES: VehicleRecord[] = [
  {
    plate: "TN 09 CD 2345",
    ownerVerified: true,
    registered: true,
    typeBn: "தனியார் கார்",
    typeEn: "Private car",
    modelBn: "டொயோட்டா ஆக்ஸியோ 2016",
    modelEn: "Toyota Axio 2016",
    registrationExpiry: "2027",
    fitnessValid: true,
    taxTokenValid: true,
    reports: [
      {
        id: "d1",
        kind: "reckless",
        noteBn: "அலட்சியமாக வாகனம் ஓட்டியதாகப் புகார்",
        noteEn: "Reckless driving report",
        createdAtISO: "2026-04-10T09:00:00Z",
        verified: true,
      },
      {
        id: "d2",
        kind: "other",
        noteBn: "உரிமை மாற்றம்",
        noteEn: "Ownership transfer",
        createdAtISO: "2026-01-02T09:00:00Z",
        verified: true,
      },
    ],
  },
  {
    plate: "TN 38 BH 7702",
    ownerVerified: false,
    registered: true,
    typeBn: "சிஎன்ஜி ஆட்டோ",
    typeEn: "CNG auto-rickshaw",
    modelBn: "பஜாஜ் 2019",
    modelEn: "Bajaj 2019",
    registrationExpiry: "2026",
    fitnessValid: false,
    taxTokenValid: true,
    reports: [
      {
        id: "d3",
        kind: "harassment",
        noteBn: "அதிக கட்டணம் மற்றும் தவறான நடத்தை",
        noteEn: "Overcharging and misbehaviour",
        createdAtISO: "2026-06-21T14:30:00Z",
        verified: false,
      },
    ],
  },
  {
    plate: "TN 67 AC 0456",
    ownerVerified: true,
    registered: false,
    typeBn: "பிக்கப் வேன்",
    typeEn: "Pickup van",
    modelBn: "மஹிந்திரா 2014",
    modelEn: "Mahindra 2014",
    registrationExpiry: "2023",
    fitnessValid: false,
    taxTokenValid: false,
    reports: [
      {
        id: "d4",
        kind: "fake_plate",
        noteBn: "போலி பதிவு எண் பலகை எனச் சந்தேகம்",
        noteEn: "Suspected fake plate",
        createdAtISO: "2026-05-02T08:10:00Z",
        verified: true,
      },
    ],
  },
];

export function findDemoVehicle(query: string): VehicleRecord | null {
  const q = normalizePlate(query);
  if (!q) return null;
  return DEMO_VEHICLES.find((v) => normalizePlate(v.plate) === q) ?? null;
}

export const REPORT_KINDS = [
  { value: "reckless", bn: "அலட்சியமாக வாகனம் ஓட்டுதல்", en: "Reckless driving" },
  { value: "harassment", bn: "துன்புறுத்தல் / அதிக கட்டணம்", en: "Harassment / overcharging" },
  { value: "fake_plate", bn: "போலி பதிவு எண் பலகை", en: "Fake plate" },
  { value: "accident", bn: "விபத்து", en: "Accident" },
  { value: "other", bn: "மற்றவை", en: "Other" },
] as const;
