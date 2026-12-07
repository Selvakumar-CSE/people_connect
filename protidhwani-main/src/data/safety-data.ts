import type {
  AreaProperties,
  Incident,
  InsightItem,
  SafetyLayerDef,
  ServicePoint,
  MicroArea,
  DemoRouteSet,
  District,
  TimeWindow,
} from "@/types/safety";
import type { FeatureCollection, Point, Polygon } from "geojson";

/**
 * Seeded demo data. Deliberately small (8 areas, ~30 incidents) and fully
 * static: no geocoding, no routing API, no backend.
 */

/** Builds a soft rectangular boundary around a centre point. */
function boxAround(
  [lng, lat]: [number, number],
  halfWidth: number,
  halfHeight = halfWidth,
): [number, number][][] {
  return [
    [
      [lng - halfWidth, lat - halfHeight],
      [lng + halfWidth, lat - halfHeight],
      [lng + halfWidth, lat + halfHeight],
      [lng - halfWidth, lat + halfHeight],
      [lng - halfWidth, lat - halfHeight],
    ],
  ];
}

export const AREAS: AreaProperties[] = [
  {
    id: "mirpur-10",
    nameEn: "Mirpur 10",
    nameBn: "மிர்பூர் 10",
    level: "neighbourhood",
    safetyScore: 46,
    trend: "worsening",
    verifiedReports: 128,
    policeCount: 3,
    hospitalCount: 4,
    shelterCount: 2,
    volunteerCount: 61,
    center: [90.3654, 23.8069],
    topCategories: [
      { category: "phone_snatching", percent: 34 },
      { category: "harassment", percent: 26 },
      { category: "road_accident", percent: 18 },
      { category: "infrastructure", percent: 12 },
    ],
  },
  {
    id: "gulshan-2",
    nameEn: "Gulshan 2",
    nameBn: "குல்ஷன் 2",
    level: "neighbourhood",
    safetyScore: 86,
    trend: "improving",
    verifiedReports: 42,
    policeCount: 5,
    hospitalCount: 6,
    shelterCount: 1,
    volunteerCount: 38,
    center: [90.4152, 23.7925],
    topCategories: [
      { category: "road_accident", percent: 38 },
      { category: "infrastructure", percent: 24 },
      { category: "power_outage", percent: 20 },
    ],
  },
  {
    id: "dhanmondi",
    nameEn: "Dhanmondi",
    nameBn: "தான்மொண்டி",
    level: "neighbourhood",
    safetyScore: 72,
    trend: "stable",
    verifiedReports: 76,
    policeCount: 4,
    hospitalCount: 7,
    shelterCount: 2,
    volunteerCount: 54,
    center: [90.3742, 23.7461],
    topCategories: [
      { category: "harassment", percent: 30 },
      { category: "road_accident", percent: 28 },
      { category: "medical", percent: 16 },
    ],
  },
  {
    id: "motijheel",
    nameEn: "Motijheel",
    nameBn: "மதிஜீல்",
    level: "neighbourhood",
    safetyScore: 58,
    trend: "stable",
    verifiedReports: 94,
    policeCount: 4,
    hospitalCount: 3,
    shelterCount: 1,
    volunteerCount: 29,
    center: [90.4172, 23.733],
    topCategories: [
      { category: "political_unrest", percent: 32 },
      { category: "phone_snatching", percent: 27 },
      { category: "road_accident", percent: 21 },
    ],
  },
  {
    id: "uttara",
    nameEn: "Uttara Sector 7",
    nameBn: "உத்தரா செக்டர் 7",
    level: "neighbourhood",
    safetyScore: 81,
    trend: "improving",
    verifiedReports: 37,
    policeCount: 3,
    hospitalCount: 5,
    shelterCount: 2,
    volunteerCount: 44,
    center: [90.3983, 23.8759],
    topCategories: [
      { category: "road_accident", percent: 41 },
      { category: "infrastructure", percent: 22 },
      { category: "power_outage", percent: 15 },
    ],
  },
  {
    id: "lalbagh",
    nameEn: "Lalbagh, Old Dhaka",
    nameBn: "லால்பாக், பழைய டாக்கா",
    level: "neighbourhood",
    safetyScore: 34,
    trend: "worsening",
    verifiedReports: 163,
    policeCount: 2,
    hospitalCount: 2,
    shelterCount: 1,
    volunteerCount: 71,
    center: [90.388, 23.719],
    topCategories: [
      { category: "fire", percent: 33 },
      { category: "infrastructure", percent: 25 },
      { category: "harassment", percent: 22 },
      { category: "phone_snatching", percent: 14 },
    ],
  },
  {
    id: "chattogram",
    nameEn: "Chattogram Division",
    nameBn: "சிட்டகாங் மாகாணம்",
    level: "division",
    safetyScore: 63,
    trend: "stable",
    verifiedReports: 402,
    policeCount: 46,
    hospitalCount: 58,
    shelterCount: 24,
    volunteerCount: 512,
    center: [91.7832, 22.3569],
    topCategories: [
      { category: "flood", percent: 36 },
      { category: "road_accident", percent: 24 },
      { category: "infrastructure", percent: 19 },
    ],
  },
  {
    id: "rajshahi",
    nameEn: "Rajshahi Division",
    nameBn: "ராஜ்ஷாஹி மாகாணம்",
    level: "division",
    safetyScore: 88,
    trend: "improving",
    verifiedReports: 187,
    policeCount: 38,
    hospitalCount: 41,
    shelterCount: 18,
    volunteerCount: 349,
    center: [88.6042, 24.3745],
    topCategories: [
      { category: "road_accident", percent: 34 },
      { category: "power_outage", percent: 26 },
      { category: "medical", percent: 17 },
    ],
  },
];

/** GeoJSON FeatureCollection consumed by the MapLibre fill layer. */
export const AREAS_GEOJSON: FeatureCollection<Polygon, AreaProperties> = {
  type: "FeatureCollection",
  features: AREAS.map((area) => ({
    type: "Feature",
    id: area.id,
    properties: area,
    geometry: {
      type: "Polygon",
      coordinates: boxAround(area.center, area.level === "division" ? 0.45 : 0.016),
    },
  })),
};

/**
 * Area centres as weighted points. Rendered as a smooth temperature surface so
 * the map never shows hard rectangular "boxes" — the polygons above are kept
 * purely as invisible click targets.
 */
export const AREA_HEAT_GEOJSON: FeatureCollection<Point> = {
  type: "FeatureCollection",
  features: AREAS.map((area) => ({
    type: "Feature",
    id: `heat-${area.id}`,
    properties: {
      // Lower safety score -> hotter, normalised to a 1–5 scale.
      weight: Math.max(1, Math.min(5, Math.round((100 - area.safetyScore) / 20) + 1)),
    },
    geometry: { type: "Point", coordinates: area.center },
  })),
};



export const SERVICES: ServicePoint[] = [
  { id: "svc-1", type: "police", nameEn: "Mirpur Model Police Station", nameBn: "மிர்பூர் மாதிரி காவல் நிலையம்", lng: 90.3671, lat: 23.8042 },
  { id: "svc-2", type: "hospital", nameEn: "Delta Medical Centre", nameBn: "டெல்டா மருத்துவ மையம்", lng: 90.3688, lat: 23.8098 },
  { id: "svc-3", type: "womens_help_center", nameEn: "Women's Support Desk, Mirpur", nameBn: "பெண்கள் ஆதரவு மையம், மிர்பூர்", lng: 90.3629, lat: 23.8085 },
  { id: "svc-4", type: "police", nameEn: "Gulshan Police Station", nameBn: "குல்ஷன் காவல் நிலையம்", lng: 90.4141, lat: 23.7908 },
  { id: "svc-5", type: "hospital", nameEn: "United Hospital", nameBn: "யுனைடெட் மருத்துவமனை", lng: 90.4185, lat: 23.7952 },
  { id: "svc-6", type: "shelter", nameEn: "Dhanmondi Community Shelter", nameBn: "தான்மொண்டி சமூகப் புகலிடம்", lng: 90.3729, lat: 23.7484 },
  { id: "svc-7", type: "legal_aid", nameEn: "Citizen Legal Aid Desk", nameBn: "குடிமக்கள் சட்ட உதவி மையம்", lng: 90.3755, lat: 23.7442 },
  { id: "svc-8", type: "blood_donation", nameEn: "Sandhani Blood Bank", nameBn: "சந்தானி ரத்த வங்கி", lng: 90.4159, lat: 23.7318 },
  { id: "svc-9", type: "ngo", nameEn: "Uttara Volunteer Hub", nameBn: "உத்தரா தன்னார்வலர் மையம்", lng: 90.3971, lat: 23.8774 },
  { id: "svc-10", type: "hospital", nameEn: "Lalbagh General Hospital", nameBn: "லால்பாக் பொது மருத்துவமனை", lng: 90.3894, lat: 23.7205 },
  { id: "svc-11", type: "charging_station", nameEn: "Motijheel Charging Point", nameBn: "மதிஜீல் மின்னூட்ட மையம்", lng: 90.4188, lat: 23.7341 },
  { id: "svc-12", type: "public_toilet", nameEn: "Gulshan Public Toilet", nameBn: "குல்ஷன் பொதுக் கழிப்பறை", lng: 90.4123, lat: 23.7937 },
];

/** Incidents seeded per time window (cumulative, pre-computed — not derived at runtime). */
const LAST_24H: Incident[] = [
  { id: "i1", category: "phone_snatching", lng: 90.3661, lat: 23.8081, severity: 3, verified: true, timestampISO: "2026-07-29T04:20:00Z", areaId: "mirpur-10" },
  { id: "i2", category: "harassment", lng: 90.3639, lat: 23.8052, severity: 4, verified: true, timestampISO: "2026-07-29T01:05:00Z", areaId: "mirpur-10" },
  { id: "i3", category: "road_accident", lng: 90.4161, lat: 23.7911, severity: 2, verified: true, timestampISO: "2026-07-28T21:40:00Z", areaId: "gulshan-2" },
  { id: "i4", category: "fire", lng: 90.3872, lat: 23.7181, severity: 5, verified: true, timestampISO: "2026-07-28T19:12:00Z", areaId: "lalbagh" },
  { id: "i5", category: "infrastructure", lng: 90.3901, lat: 23.7204, severity: 2, verified: false, timestampISO: "2026-07-28T17:55:00Z", areaId: "lalbagh" },
  { id: "i6", category: "medical", lng: 90.3748, lat: 23.7452, severity: 3, verified: true, timestampISO: "2026-07-28T16:30:00Z", areaId: "dhanmondi" },
  { id: "i7", category: "political_unrest", lng: 90.4166, lat: 23.7335, severity: 4, verified: false, timestampISO: "2026-07-28T14:10:00Z", areaId: "motijheel" },
  { id: "i8", category: "power_outage", lng: 90.3991, lat: 23.8765, severity: 1, verified: true, timestampISO: "2026-07-28T11:00:00Z", areaId: "uttara" },
];

const WEEK_EXTRA: Incident[] = [
  { id: "i9", category: "phone_snatching", lng: 90.3648, lat: 23.8095, severity: 3, verified: true, timestampISO: "2026-07-26T20:00:00Z", areaId: "mirpur-10" },
  { id: "i10", category: "harassment", lng: 90.3721, lat: 23.7472, severity: 4, verified: true, timestampISO: "2026-07-25T18:20:00Z", areaId: "dhanmondi" },
  { id: "i11", category: "road_accident", lng: 90.3969, lat: 23.8741, severity: 3, verified: true, timestampISO: "2026-07-25T08:45:00Z", areaId: "uttara" },
  { id: "i12", category: "suspicious_activity", lng: 90.4179, lat: 23.7322, severity: 2, verified: false, timestampISO: "2026-07-24T23:30:00Z", areaId: "motijheel" },
  { id: "i13", category: "flood", lng: 91.7811, lat: 22.3552, severity: 4, verified: true, timestampISO: "2026-07-24T06:10:00Z", areaId: "chattogram" },
  { id: "i14", category: "fire", lng: 90.3888, lat: 23.7169, severity: 4, verified: true, timestampISO: "2026-07-23T22:05:00Z", areaId: "lalbagh" },
  { id: "i15", category: "missing_person", lng: 90.3665, lat: 23.8031, severity: 5, verified: false, timestampISO: "2026-07-23T15:25:00Z", areaId: "mirpur-10" },
  { id: "i16", category: "infrastructure", lng: 90.4144, lat: 23.7939, severity: 1, verified: true, timestampISO: "2026-07-23T09:40:00Z", areaId: "gulshan-2" },
  { id: "i17", category: "road_accident", lng: 88.6021, lat: 24.3731, severity: 3, verified: true, timestampISO: "2026-07-23T07:15:00Z", areaId: "rajshahi" },
  { id: "i18", category: "harassment", lng: 90.4158, lat: 23.7344, severity: 3, verified: true, timestampISO: "2026-07-23T05:50:00Z", areaId: "motijheel" },
];

const MONTH_EXTRA: Incident[] = [
  { id: "i19", category: "flood", lng: 91.7869, lat: 22.3591, severity: 5, verified: true, timestampISO: "2026-07-12T04:00:00Z", areaId: "chattogram" },
  { id: "i20", category: "flood", lng: 91.7788, lat: 22.3608, severity: 3, verified: true, timestampISO: "2026-07-11T12:30:00Z", areaId: "chattogram" },
  { id: "i21", category: "phone_snatching", lng: 90.3677, lat: 23.8058, severity: 2, verified: true, timestampISO: "2026-07-09T21:10:00Z", areaId: "mirpur-10" },
  { id: "i22", category: "power_outage", lng: 88.6068, lat: 24.3762, severity: 2, verified: true, timestampISO: "2026-07-08T18:00:00Z", areaId: "rajshahi" },
  { id: "i23", category: "road_accident", lng: 90.3733, lat: 23.7439, severity: 4, verified: true, timestampISO: "2026-07-06T10:20:00Z", areaId: "dhanmondi" },
  { id: "i24", category: "infrastructure", lng: 90.3859, lat: 23.7212, severity: 3, verified: false, timestampISO: "2026-07-05T13:35:00Z", areaId: "lalbagh" },
  { id: "i25", category: "medical", lng: 90.4132, lat: 23.7918, severity: 2, verified: true, timestampISO: "2026-07-04T08:05:00Z", areaId: "gulshan-2" },
  { id: "i26", category: "political_unrest", lng: 90.4181, lat: 23.7351, severity: 5, verified: true, timestampISO: "2026-07-02T16:45:00Z", areaId: "motijheel" },
];

const OLDER: Incident[] = [
  { id: "i27", category: "fire", lng: 90.3866, lat: 23.7223, severity: 4, verified: true, timestampISO: "2026-03-18T11:00:00Z", areaId: "lalbagh" },
  { id: "i28", category: "flood", lng: 91.7845, lat: 22.3524, severity: 5, verified: true, timestampISO: "2025-09-14T05:30:00Z", areaId: "chattogram" },
  { id: "i29", category: "harassment", lng: 90.3701, lat: 23.7495, severity: 3, verified: true, timestampISO: "2025-11-02T19:15:00Z", areaId: "dhanmondi" },
  { id: "i30", category: "missing_person", lng: 88.6009, lat: 24.3778, severity: 4, verified: false, timestampISO: "2025-12-21T14:00:00Z", areaId: "rajshahi" },
];

export const INCIDENTS_BY_WINDOW: Record<TimeWindow, Incident[]> = {
  "24h": LAST_24H,
  week: [...LAST_24H, ...WEEK_EXTRA],
  month: [...LAST_24H, ...WEEK_EXTRA, ...MONTH_EXTRA],
  year: [...LAST_24H, ...WEEK_EXTRA, ...MONTH_EXTRA, ...OLDER],
  all: [...LAST_24H, ...WEEK_EXTRA, ...MONTH_EXTRA, ...OLDER],
};

export const TIME_WINDOWS: { id: TimeWindow; bn: string; en: string }[] = [
  { id: "24h", bn: "24 மணி நேரம்", en: "24h" },
  { id: "week", bn: "வாரம்", en: "Week" },
  { id: "month", bn: "மாதம்", en: "Month" },
  { id: "year", bn: "ஆண்டு", en: "Year" },
  { id: "all", bn: "எல்லா நேரமும்", en: "All time" },
];

export const SAFETY_LAYERS: SafetyLayerDef[] = [
  { id: "community", bn: "சமூகப் பாதுகாப்பு", en: "Community Safety", categories: [] },
  { id: "crime", bn: "குற்ற அறிக்கைகள்", en: "Crime Reports", categories: ["phone_snatching", "suspicious_activity", "political_unrest"] },
  { id: "womens_safety", bn: "பெண்கள் பாதுகாப்பு", en: "Women's Safety", categories: ["harassment", "missing_person"] },
  { id: "road", bn: "சாலை விபத்துகள்", en: "Road Accidents", categories: ["road_accident"] },
  { id: "flood", bn: "வெள்ள அபாயம்", en: "Flood Risk", categories: ["flood"] },
  { id: "fire", bn: "தீ விபத்து", en: "Fire", categories: ["fire"] },
  { id: "infrastructure", bn: "உள்கட்டமைப்பு", en: "Infrastructure", categories: ["infrastructure", "power_outage"] },
];

export const CATEGORY_LABELS: Record<string, { bn: string; en: string }> = {
  harassment: { bn: "துன்புறுத்தல்", en: "Harassment" },
  road_accident: { bn: "சாலை விபத்து", en: "Road accident" },
  phone_snatching: { bn: "வழிப்பறி", en: "Snatching" },
  flood: { bn: "வெள்ளம்", en: "Flood" },
  fire: { bn: "தீ விபத்து", en: "Fire" },
  medical: { bn: "மருத்துவம்", en: "Medical" },
  missing_person: { bn: "காணாமல் போனவர்", en: "Missing person" },
  infrastructure: { bn: "உள்கட்டமைப்பு", en: "Infrastructure" },
  power_outage: { bn: "மின்தடை", en: "Power outage" },
  political_unrest: { bn: "அரசியல் அமைதியின்மை", en: "Unrest" },
  suspicious_activity: { bn: "சந்தேகத்திற்கிடமான செயல்பாடு", en: "Suspicious activity" },
};

export const SERVICE_LABELS: Record<string, { bn: string; en: string }> = {
  police: { bn: "காவல் நிலையம்", en: "Police" },
  hospital: { bn: "மருத்துவமனை", en: "Hospital" },
  shelter: { bn: "புகலிடம்", en: "Shelter" },
  ngo: { bn: "தன்னார்வ அமைப்பு", en: "NGO" },
  charging_station: { bn: "மின்னூட்ட நிலையம்", en: "Charging" },
  public_toilet: { bn: "பொதுக் கழிப்பறை", en: "Public toilet" },
  blood_donation: { bn: "ரத்த தானம்", en: "Blood donation" },
  legal_aid: { bn: "சட்ட உதவி", en: "Legal aid" },
  womens_help_center: { bn: "பெண்கள் உதவி மையம்", en: "Women's help" },
};

/** Pre-seeded origin/destination pairs — stands in for a routing API. */
export const DEMO_ROUTES: DemoRouteSet[] = [
  {
    id: "mirpur-gulshan",
    originId: "mirpur-10",
    destinationId: "gulshan-2",
    routes: [
      {
        id: "safest",
        travelTimeMin: 38,
        safetyScore: 84,
        incidentDensity: "low",
        lightingAvailable: true,
        policeCoverage: "high",
        path: [
          [90.3654, 23.8069],
          [90.3812, 23.8121],
          [90.4021, 23.8034],
          [90.4152, 23.7925],
        ],
      },
      {
        id: "balanced",
        travelTimeMin: 31,
        safetyScore: 66,
        incidentDensity: "medium",
        lightingAvailable: true,
        policeCoverage: "medium",
        path: [
          [90.3654, 23.8069],
          [90.3798, 23.7995],
          [90.3995, 23.7951],
          [90.4152, 23.7925],
        ],
      },
      {
        id: "fastest",
        travelTimeMin: 24,
        safetyScore: 45,
        incidentDensity: "high",
        lightingAvailable: false,
        policeCoverage: "low",
        path: [
          [90.3654, 23.8069],
          [90.3771, 23.7902],
          [90.3988, 23.7869],
          [90.4152, 23.7925],
        ],
      },
    ],
  },
  {
    id: "dhanmondi-motijheel",
    originId: "dhanmondi",
    destinationId: "motijheel",
    routes: [
      {
        id: "safest",
        travelTimeMin: 34,
        safetyScore: 79,
        incidentDensity: "low",
        lightingAvailable: true,
        policeCoverage: "high",
        path: [
          [90.3742, 23.7461],
          [90.3901, 23.7521],
          [90.4079, 23.7432],
          [90.4172, 23.733],
        ],
      },
      {
        id: "balanced",
        travelTimeMin: 28,
        safetyScore: 61,
        incidentDensity: "medium",
        lightingAvailable: true,
        policeCoverage: "medium",
        path: [
          [90.3742, 23.7461],
          [90.3888, 23.7415],
          [90.4041, 23.7378],
          [90.4172, 23.733],
        ],
      },
      {
        id: "fastest",
        travelTimeMin: 21,
        safetyScore: 42,
        incidentDensity: "high",
        lightingAvailable: false,
        policeCoverage: "low",
        path: [
          [90.3742, 23.7461],
          [90.3869, 23.7301],
          [90.4032, 23.7268],
          [90.4172, 23.733],
        ],
      },
    ],
  },
  {
    id: "lalbagh-uttara",
    originId: "lalbagh",
    destinationId: "uttara",
    routes: [
      {
        id: "safest",
        travelTimeMin: 71,
        safetyScore: 76,
        incidentDensity: "low",
        lightingAvailable: true,
        policeCoverage: "high",
        path: [
          [90.388, 23.719],
          [90.3801, 23.7688],
          [90.3872, 23.8271],
          [90.3983, 23.8759],
        ],
      },
      {
        id: "balanced",
        travelTimeMin: 62,
        safetyScore: 58,
        incidentDensity: "medium",
        lightingAvailable: true,
        policeCoverage: "medium",
        path: [
          [90.388, 23.719],
          [90.3752, 23.7719],
          [90.3762, 23.8302],
          [90.3983, 23.8759],
        ],
      },
      {
        id: "fastest",
        travelTimeMin: 49,
        safetyScore: 39,
        incidentDensity: "high",
        lightingAvailable: false,
        policeCoverage: "low",
        path: [
          [90.388, 23.719],
          [90.3651, 23.7801],
          [90.3639, 23.8388],
          [90.3983, 23.8759],
        ],
      },
    ],
  },
];

export const INSIGHTS: InsightItem[] = [
  { id: "in-1", bn: "இந்த மாதம் பெண்களின் பாதுகாப்பு 12% மேம்பட்டுள்ளது", en: "Women's safety improved 12% this month", delta: "+12%", tone: "positive" },
  { id: "in-2", bn: "இரவு தெருவிளக்குகளின் பரவல் 8% அதிகரித்துள்ளது", en: "Night street-lighting coverage up 8%", delta: "+8%", tone: "positive" },
  { id: "in-3", bn: "பழைய டாக்காவில் தீ அபாய அறிக்கைகள் அதிகரிக்கின்றன", en: "Fire-risk reports rising in Old Dhaka", delta: "+19%", tone: "caution" },
  { id: "in-4", bn: "சரிபார்க்க சராசரியாக 41 நிமிடங்கள் ஆகின்றன", en: "Average verification time is 41 minutes", delta: "41 நிமி", tone: "neutral" },
];

/** Fallback used when Geolocation is unavailable or denied. */
export const DHAKA_FALLBACK: { lng: number; lat: number } = { lng: 90.4125, lat: 23.8103 };

/**
 * Street / para level units. These drive precise search results and the
 * micro heat points that make the overlay readable at high zoom.
 */
export const MICRO_AREAS: MicroArea[] = [
  // Mirpur 10
  { id: "m-mirpur-1", areaId: "mirpur-10", nameBn: "மிர்பூர் 10 வட்டச் சந்திப்பு", nameEn: "Mirpur 10 Roundabout", kind: "spot", safetyScore: 38, reportCount: 41, lng: 90.3688, lat: 23.8073 },
  { id: "m-mirpur-2", areaId: "mirpur-10", nameBn: "ஷா அலி மார்க்கெட் சாலை", nameEn: "Shah Ali Market Road", kind: "street", safetyScore: 44, reportCount: 27, lng: 90.3611, lat: 23.8102 },
  { id: "m-mirpur-3", areaId: "mirpur-10", nameBn: "சென்பாரா பர்பதா", nameEn: "Senpara Parbata", kind: "para", safetyScore: 52, reportCount: 19, lng: 90.3721, lat: 23.8035 },
  { id: "m-mirpur-4", areaId: "mirpur-10", nameBn: "காஜிபாரா சந்துச் சாலை", nameEn: "Kazipara Lane", kind: "street", safetyScore: 41, reportCount: 23, lng: 90.3702, lat: 23.7961 },

  // Gulshan 2
  { id: "m-gulshan-1", areaId: "gulshan-2", nameBn: "குல்ஷன் 2 வட்டம்", nameEn: "Gulshan 2 Circle", kind: "spot", safetyScore: 88, reportCount: 9, lng: 90.4151, lat: 23.7936 },
  { id: "m-gulshan-2", areaId: "gulshan-2", nameBn: "சாலை 11, குல்ஷன்", nameEn: "Road 11, Gulshan", kind: "street", safetyScore: 84, reportCount: 12, lng: 90.4106, lat: 23.7891 },
  { id: "m-gulshan-3", areaId: "gulshan-2", nameBn: "நிகேதன் குடியிருப்பு", nameEn: "Niketan Residential", kind: "para", safetyScore: 79, reportCount: 14, lng: 90.4189, lat: 23.7842 },

  // Dhanmondi
  { id: "m-dhanmondi-1", areaId: "dhanmondi", nameBn: "சாத் மசூதி சாலை", nameEn: "Satmasjid Road", kind: "street", safetyScore: 68, reportCount: 26, lng: 90.3702, lat: 23.7488 },
  { id: "m-dhanmondi-2", areaId: "dhanmondi", nameBn: "தான்மொண்டி 27", nameEn: "Dhanmondi 27", kind: "spot", safetyScore: 61, reportCount: 31, lng: 90.3766, lat: 23.7541 },
  { id: "m-dhanmondi-3", areaId: "dhanmondi", nameBn: "ராயர் பஜார்", nameEn: "Rayer Bazar", kind: "para", safetyScore: 54, reportCount: 22, lng: 90.3629, lat: 23.7452 },

  // Motijheel
  { id: "m-motijheel-1", areaId: "motijheel", nameBn: "ஷாப்லா வட்டம்", nameEn: "Shapla Chattar", kind: "spot", safetyScore: 49, reportCount: 38, lng: 90.4189, lat: 23.7331 },
  { id: "m-motijheel-2", areaId: "motijheel", nameBn: "தில்குஷா வணிகப் பகுதி", nameEn: "Dilkusha Commercial Area", kind: "para", safetyScore: 57, reportCount: 21, lng: 90.4152, lat: 23.7288 },
  { id: "m-motijheel-3", areaId: "motijheel", nameBn: "டாயன்பி சுற்றுச்சாலை", nameEn: "Toynbee Circular Road", kind: "street", safetyScore: 62, reportCount: 16, lng: 90.4211, lat: 23.7362 },

  // Uttara
  { id: "m-uttara-1", areaId: "uttara", nameBn: "ராஜலட்சுமி சந்திப்பு", nameEn: "Rajlakkhi Crossing", kind: "spot", safetyScore: 74, reportCount: 18, lng: 90.4004, lat: 23.8721 },
  { id: "m-uttara-2", areaId: "uttara", nameBn: "சோனார்கான் ஜனபத்", nameEn: "Sonargaon Janapath", kind: "street", safetyScore: 82, reportCount: 11, lng: 90.3948, lat: 23.8789 },

  // Lalbagh
  { id: "m-lalbagh-1", areaId: "lalbagh", nameBn: "லால்பாக் கோட்டை பகுதி", nameEn: "Lalbagh Fort Area", kind: "spot", safetyScore: 36, reportCount: 44, lng: 90.3881, lat: 23.7192 },
  { id: "m-lalbagh-2", areaId: "lalbagh", nameBn: "சௌக் பஜார் சந்து", nameEn: "Chawkbazar Lane", kind: "street", safetyScore: 29, reportCount: 57, lng: 90.3934, lat: 23.7168 },
  { id: "m-lalbagh-3", areaId: "lalbagh", nameBn: "ஆஜிம்பூர் சாப்ரா மசூதி", nameEn: "Azimpur Chapra Mosque", kind: "para", safetyScore: 43, reportCount: 25, lng: 90.3838, lat: 23.7258 },

  // Divisions — coarse anchors so the overlay covers the whole country.
  { id: "m-ctg-1", areaId: "chattogram", nameBn: "அக்ராபாத்", nameEn: "Agrabad", kind: "para", safetyScore: 59, reportCount: 34, lng: 91.8121, lat: 22.3269 },
  { id: "m-ctg-2", areaId: "chattogram", nameBn: "ஜிஇசி சந்திப்பு", nameEn: "GEC Circle", kind: "spot", safetyScore: 64, reportCount: 28, lng: 91.8211, lat: 22.3591 },
  { id: "m-raj-1", areaId: "rajshahi", nameBn: "சாஹெப் பஜார்", nameEn: "Shaheb Bazar", kind: "spot", safetyScore: 83, reportCount: 15, lng: 88.6011, lat: 24.3688 },
  { id: "m-raj-2", areaId: "rajshahi", nameBn: "காஜ்லா நுழைவாயில்", nameEn: "Kazla Gate", kind: "street", safetyScore: 87, reportCount: 8, lng: 88.6382, lat: 24.3652 },
];

export const MICRO_AREA_KIND_LABELS: Record<MicroArea["kind"], { bn: string; en: string }> = {
  street: { bn: "சாலை", en: "Street" },
  para: { bn: "குடியிருப்புப் பகுதி", en: "Para" },
  spot: { bn: "சந்திப்பு", en: "Spot" },
};

/**
 * Ambient heat points derived from micro areas. They keep the heat overlay
 * continuous across every area instead of only where incidents exist.
 */
export const MICRO_HEAT_GEOJSON: FeatureCollection<Point> = {
  type: "FeatureCollection",
  features: MICRO_AREAS.map((m) => ({
    type: "Feature",
    id: m.id,
    properties: {
      // Lower safety score -> hotter. Normalised to the 1–5 severity scale.
      weight: Math.max(1, Math.min(5, Math.round((100 - m.safetyScore) / 20) + 1)),
    },
    geometry: { type: "Point", coordinates: [m.lng, m.lat] },
  })),
};

/**
 * Selectable districts. Only a few are seeded with areas / micro data — the
 * rest are intentionally present so the UI can state, honestly, that
 * street-level (micro) heat is not yet available there.
 */
export const DISTRICTS: District[] = [
  { id: "chennai", nameBn: "சென்னை", nameEn: "Chennai", divisionBn: "தமிழ்நாடு", divisionEn: "Tamil Nadu", center: [80.2707, 13.0827], zoom: 11.6, areaIds: ["mirpur-10", "gulshan-2", "dhanmondi", "motijheel", "uttara", "lalbagh"] },
  { id: "coimbatore", nameBn: "கோயம்புத்தூர்", nameEn: "Coimbatore", divisionBn: "தமிழ்நாடு", divisionEn: "Tamil Nadu", center: [76.9558, 11.0168], zoom: 11.6, areaIds: [] },
  { id: "madurai", nameBn: "மதுரை", nameEn: "Madurai", divisionBn: "தமிழ்நாடு", divisionEn: "Tamil Nadu", center: [78.1198, 9.9252], zoom: 11.6, areaIds: [] },
  { id: "tiruchirappalli", nameBn: "திருச்சிராப்பள்ளி", nameEn: "Tiruchirappalli", divisionBn: "தமிழ்நாடு", divisionEn: "Tamil Nadu", center: [78.7047, 10.7905], zoom: 11.2, areaIds: [] },
  { id: "salem", nameBn: "சேலம்", nameEn: "Salem", divisionBn: "தமிழ்நாடு", divisionEn: "Tamil Nadu", center: [78.1460, 11.6643], zoom: 11.2, areaIds: [] },
  { id: "tirunelveli", nameBn: "திருநெல்வேலி", nameEn: "Tirunelveli", divisionBn: "தமிழ்நாடு", divisionEn: "Tamil Nadu", center: [77.7567, 8.7139], zoom: 11.2, areaIds: [] },
  { id: "vellore", nameBn: "வேலூர்", nameEn: "Vellore", divisionBn: "தமிழ்நாடு", divisionEn: "Tamil Nadu", center: [79.1325, 12.9165], zoom: 11.2, areaIds: [] },
  { id: "erode", nameBn: "ஈரோடு", nameEn: "Erode", divisionBn: "தமிழ்நாடு", divisionEn: "Tamil Nadu", center: [77.7172, 11.3410], zoom: 11.2, areaIds: [] },
];

/** Districts keyed by id for O(1) lookup. */
const DISTRICT_MICRO_COUNTS: Record<string, number> = DISTRICTS.reduce<Record<string, number>>(
  (acc, d) => {
    acc[d.id] = MICRO_AREAS.filter((m) => d.areaIds.includes(m.areaId)).length;
    return acc;
  },
  {},
);

/** How many street/para (micro) units are seeded for a district. */
export function microCoverageCount(districtId: string): number {
  return DISTRICT_MICRO_COUNTS[districtId] ?? 0;
}

/** True when the district can render street-level ambient micro heat. */
export function hasMicroCoverage(districtId: string): boolean {
  return microCoverageCount(districtId) > 0;
}

/* ------------------------------------------------------------------ */
/* Route fallback                                                      */
/* ------------------------------------------------------------------ */

/** Rough great-circle distance in km (equirectangular approximation). */
function distanceKm(a: [number, number], b: [number, number]): number {
  const x = (b[0] - a[0]) * Math.cos(((a[1] + b[1]) / 2) * (Math.PI / 180));
  const y = b[1] - a[1];
  return Math.sqrt(x * x + y * y) * 111.32;
}

/** Bends a straight origin→destination line sideways by `offset` degrees. */
function bendPath(
  origin: [number, number],
  destination: [number, number],
  offset: number,
): [number, number][] {
  const dx = destination[0] - origin[0];
  const dy = destination[1] - origin[1];
  const len = Math.hypot(dx, dy) || 1;
  // Unit normal to the origin→destination vector.
  const nx = -dy / len;
  const ny = dx / len;
  const mid = (t: number, k: number): [number, number] => [
    origin[0] + dx * t + nx * offset * k,
    origin[1] + dy * t + ny * offset * k,
  ];
  return [origin, mid(0.33, 1), mid(0.66, 1), destination];
}

/**
 * Derives a three-way route comparison for any origin/destination pair when no
 * hand-seeded set exists, so "compare safer routes" always has an answer.
 * Deterministic: identical inputs always yield identical routes.
 */
export function buildRouteSet(originId: string, destinationId: string): DemoRouteSet | null {
  const origin = AREAS.find((a) => a.id === originId);
  const destination = AREAS.find((a) => a.id === destinationId);
  if (!origin || !destination || origin.id === destination.id) return null;

  const km = distanceKm(origin.center, destination.center);
  const base = Math.max(8, Math.round(km * 2.6)); // ~23 km/h city average
  const dest = destination.safetyScore;
  const clamp = (n: number) => Math.max(12, Math.min(96, Math.round(n)));
  const offset = Math.max(0.006, Math.min(0.03, km * 0.0035));

  return {
    id: `derived-${originId}-${destinationId}`,
    originId,
    destinationId,
    routes: [
      {
        id: "safest",
        travelTimeMin: base + Math.round(base * 0.25),
        safetyScore: clamp(dest * 0.5 + 48),
        incidentDensity: "low",
        lightingAvailable: true,
        policeCoverage: "high",
        path: bendPath(origin.center, destination.center, offset),
      },
      {
        id: "balanced",
        travelTimeMin: base + Math.round(base * 0.08),
        safetyScore: clamp(dest * 0.5 + 28),
        incidentDensity: "medium",
        lightingAvailable: true,
        policeCoverage: "medium",
        path: bendPath(origin.center, destination.center, 0),
      },
      {
        id: "fastest",
        travelTimeMin: base,
        safetyScore: clamp(dest * 0.45 + 8),
        incidentDensity: "high",
        lightingAvailable: false,
        policeCoverage: "low",
        path: bendPath(origin.center, destination.center, -offset),
      },
    ],
  };
}

/** Nearest seeded area to `destinationId`, used as an implicit route origin. */
export function nearestAreaId(destinationId: string): string | null {
  const destination = AREAS.find((a) => a.id === destinationId);
  if (!destination) return null;
  const others = AREAS.filter((a) => a.id !== destinationId);
  if (!others.length) return null;
  return others.reduce((best, a) =>
    distanceKm(a.center, destination.center) < distanceKm(best.center, destination.center) ? a : best,
  ).id;
}
