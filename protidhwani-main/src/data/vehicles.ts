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
 * Normalises a plate so Bangla/English digits, dashes, and spacing all match:
 * "ঢাকা মেট্রো-গ ১১-২৩৪৫" → "ঢাকামেট্রোগ112345".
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
    modelBn: "টয়োটা এক্সিও ২০১৬",
    modelEn: "Toyota Axio 2016",
    registrationExpiry: "2027",
    fitnessValid: true,
    taxTokenValid: true,
    reports: [
      {
        id: "d1",
        kind: "reckless",
        noteBn: "বেপরোয়া চালনার অভিযোগ",
        noteEn: "Reckless driving report",
        createdAtISO: "2026-04-10T09:00:00Z",
        verified: true,
      },
      {
        id: "d2",
        kind: "other",
        noteBn: "মালিকানা হস্তান্তর",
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
    typeBn: "সিএনজি অটোরিকশা",
    typeEn: "CNG auto-rickshaw",
    modelBn: "বাজাজ ২০১৯",
    modelEn: "Bajaj 2019",
    registrationExpiry: "2026",
    fitnessValid: false,
    taxTokenValid: true,
    reports: [
      {
        id: "d3",
        kind: "harassment",
        noteBn: "অতিরিক্ত ভাড়া ও দুর্ব্যবহার",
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
    typeBn: "পিকআপ ভ্যান",
    typeEn: "Pickup van",
    modelBn: "মাহিন্দ্রা ২০১৪",
    modelEn: "Mahindra 2014",
    registrationExpiry: "2023",
    fitnessValid: false,
    taxTokenValid: false,
    reports: [
      {
        id: "d4",
        kind: "fake_plate",
        noteBn: "ভুয়া নম্বরপ্লেট সন্দেহ",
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
  { value: "reckless", bn: "বেপরোয়া চালনা", en: "Reckless driving" },
  { value: "harassment", bn: "হয়রানি / অতিরিক্ত ভাড়া", en: "Harassment / overcharging" },
  { value: "fake_plate", bn: "ভুয়া নম্বরপ্লেট", en: "Fake plate" },
  { value: "accident", bn: "দুর্ঘটনা", en: "Accident" },
  { value: "other", bn: "অন্যান্য", en: "Other" },
] as const;
