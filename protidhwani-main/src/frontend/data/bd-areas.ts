/**
 * Tamil Nadu administrative hierarchy used to scope civic activity:
 * district -> taluk -> ward / area.
 */

export interface Union {
  bn: string;
  en: string;
  lat: number;
  lng: number;
}

export interface Upazila {
  bn: string;
  en: string;
  lat: number;
  lng: number;
  unions: Union[];
}

export interface District {
  bn: string;
  en: string;
  unions?: never;
  upazilas: Upazila[];
}

const area = (bn: string, en: string, lat: number, lng: number): Union => ({ bn, en, lat, lng });

export const DISTRICT_TREE: District[] = [
  {
    bn: "சென்னை",
    en: "Chennai",
    upazilas: [
      {
        bn: "அயனாவரம்",
        en: "Ayanavaram",
        lat: 13.0947,
        lng: 80.2303,
        unions: [area("அயனாவரம்", "Ayanavaram", 13.0947, 80.2303), area("ஜிப்மர் சாலை", "Kilpauk", 13.0803, 80.2422)],
      },
      {
        bn: "தியாகராய நகர்",
        en: "T. Nagar",
        lat: 13.0418,
        lng: 80.2341,
        unions: [area("பாண்டி பஜார்", "Pondy Bazaar", 13.0418, 80.2341), area("நங்கநல்லூர்", "Nanganallur", 12.9783, 80.1962)],
      },
    ],
  },
  {
    bn: "கோயம்புத்தூர்",
    en: "Coimbatore",
    upazilas: [
      {
        bn: "கோவை நகரம்",
        en: "Coimbatore North",
        lat: 11.0168,
        lng: 76.9558,
        unions: [area("காந்திபுரம்", "Gandhipuram", 11.0170, 76.9689), area("சார்ந்தாபுரம்", "Saibaba Colony", 11.0226, 76.9483)],
      },
      {
        bn: "பொள்ளாச்சி",
        en: "Pollachi",
        lat: 10.6587,
        lng: 77.0081,
        unions: [area("பொள்ளாச்சி நகரம்", "Pollachi Town", 10.6587, 77.0081), area("சுந்தராபுரம்", "Sundarapuram", 10.6631, 77.0205)],
      },
    ],
  },
  {
    bn: "மதுரை",
    en: "Madurai",
    upazilas: [
      {
        bn: "மதுரை வடக்கு",
        en: "Madurai North",
        lat: 9.9252,
        lng: 78.1198,
        unions: [area("கோச்சடை", "Kochadai", 9.9332, 78.1348), area("தெப்பக்குளம்", "Theppakulam", 9.9195, 78.1256)],
      },
      {
        bn: "திருமங்கலம்",
        en: "Thirumangalam",
        lat: 9.8210,
        lng: 77.9885,
        unions: [area("சாமயம்", "Samayanallur", 9.8631, 78.0570), area("திருமங்கலம் பேருந்து நிலையம்", "Thirumangalam Bus Stand", 9.8210, 77.9885)],
      },
    ],
  },
  {
    bn: "திருச்சிராப்பள்ளி",
    en: "Tiruchirappalli",
    upazilas: [
      {
        bn: "திருச்சி நகரம்",
        en: "Tiruchirappalli",
        lat: 10.7905,
        lng: 78.7047,
        unions: [area("காந்தி மார்க்கெட்", "Gandhi Market", 10.8057, 78.6862), area("சத்திரம் பஸ் நிலையம்", "Chathiram Bus Stand", 10.8214, 78.6918)],
      },
    ],
  },
  {
    bn: "சேலம்",
    en: "Salem",
    upazilas: [
      {
        bn: "சேலம் நகரம்",
        en: "Salem",
        lat: 11.6643,
        lng: 78.1460,
        unions: [area("அம்மாப்பேட்டை", "Ammapet", 11.6762, 78.1655), area("பெட்டாநஹள்ளி", "Pettanaickenpalayam", 11.6725, 78.1381)],
      },
    ],
  },
  {
    bn: "திருநெல்வேலி",
    en: "Tirunelveli",
    upazilas: [
      {
        bn: "திருநெல்வேலி",
        en: "Tirunelveli",
        lat: 8.7139,
        lng: 77.7567,
        unions: [area("பாளையங்கோட்டை", "Palayamkottai", 8.7139, 77.7567), area("வெள்ளகோவில்", "Vannarpet", 8.7271, 77.7186)],
      },
    ],
  },
  {
    bn: "வேலூர்",
    en: "Vellore",
    upazilas: [
      {
        bn: "வேலூர்",
        en: "Vellore",
        lat: 12.9165,
        lng: 79.1325,
        unions: [area("காட்பாடி", "Katpadi", 12.9693, 79.1488), area("சிறுநகர்", "Vellore Fort", 12.9165, 79.1325)],
      },
    ],
  },
  {
    bn: "ஈரோடு",
    en: "Erode",
    upazilas: [
      {
        bn: "ஈரோடு",
        en: "Erode",
        lat: 11.3410,
        lng: 77.7172,
        unions: [area("பெரியார் நகரம்", "Periyar Nagar", 11.3410, 77.7172), area("சூரம்பட்டி", "Sowripalayam", 11.3225, 77.7160)],
      },
    ],
  },
];

export interface AreaScope {
  district: string;
  upazila: string | null;
  union: string | null;
  source: "gps" | "manual";
}

export interface ResolvedArea {
  district: District;
  upazila: Upazila;
  union: Union;
  distanceKm: number;
}

export const findDistrict = (en: string) => DISTRICT_TREE.find((d) => d.en === en) ?? null;
export const findUpazila = (districtEn: string, upazilaEn: string) =>
  findDistrict(districtEn)?.upazilas.find((x) => x.en === upazilaEn) ?? null;
export const findUnion = (districtEn: string, upazilaEn: string, unionEn: string) =>
  findUpazila(districtEn, upazilaEn)?.unions.find((x) => x.en === unionEn) ?? null;

function haversineKm(aLat: number, aLng: number, bLat: number, bLng: number): number {
  const R = 6371;
  const dLat = ((bLat - aLat) * Math.PI) / 180;
  const dLng = ((bLng - aLng) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((aLat * Math.PI) / 180) * Math.cos((bLat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

export function resolveNearestArea(lat: number, lng: number): ResolvedArea | null {
  let best: ResolvedArea | null = null;
  for (const district of DISTRICT_TREE) {
    for (const upazila of district.upazilas) {
      for (const union of upazila.unions) {
        const distanceKm = haversineKm(lat, lng, union.lat, union.lng);
        if (!best || distanceKm < best.distanceKm) best = { district, upazila, union, distanceKm };
      }
    }
  }
  return best;
}

export function scopeLabel(scope: AreaScope): { bn: string; en: string } {
  const district = findDistrict(scope.district);
  const upazila = scope.upazila ? findUpazila(scope.district, scope.upazila) : null;
  const union = upazila && scope.union ? findUnion(scope.district, scope.upazila!, scope.union) : null;
  return {
    bn: [union?.bn, upazila?.bn, district?.bn].filter(Boolean).join(" · ") || "தமிழ்நாடு",
    en: [union?.en, upazila?.en, district?.en].filter(Boolean).join(" · ") || "Tamil Nadu",
  };
}

export function scopeLocationString(scope: AreaScope): string {
  const label = scopeLabel(scope);
  return `${label.bn} · ${label.en}`;
}

export function postInScope(
  postDistrict: string | null,
  scope: AreaScope | null,
): boolean {
  if (!scope) return true;
  return !postDistrict || postDistrict === scope.district;
}
