import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as ClientOnly, S as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { At as Check, C as Search, I as Minus, It as ArrowUpRight, K as LoaderCircle, Lt as ArrowRight, Nt as Building2, Ot as ChevronLeft, Tt as CircleCheck, V as MapPin, Z as Layers, _t as Crosshair, bt as Clock, et as Lamp, h as SlidersHorizontal, it as HeartPulse, k as Plus, kt as ChevronDown, l as TriangleAlert, p as Thermometer, r as Users, t as X, v as ShieldCheck, zt as ArrowDownRight } from "../_libs/lucide-react.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as BottomNav } from "./BottomNav-DR-ZWave.mjs";
import { t as toBnNumber$1 } from "./bn-RD69e3AN.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogDescription, t as Dialog } from "./dialog-B3Z7FRbM.mjs";
import { a as SheetTitle, i as SheetHeader, n as SheetContent, r as SheetDescription, t as Sheet } from "./sheet-BY2UVnwY.mjs";
// node_modules/.nitro/vite/services/ssr/assets/map-B9Uf0up_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TONE = {
	info: "border-primary/30 bg-brand-soft text-primary",
	caution: "border-warning/40 bg-warning-soft text-warning",
	success: "border-verified/30 bg-verified-soft text-verified"
};
/** Single-slot toast for advisories and report confirmations. */
function AdvisoryToast({ advisory, onDismiss, duration = 4500 }) {
	(0, import_react.useEffect)(() => {
		if (!advisory || duration <= 0) return;
		const timer = setTimeout(onDismiss, duration);
		return () => clearTimeout(timer);
	}, [
		advisory,
		duration,
		onDismiss
	]);
	if (!advisory) return null;
	const Icon = advisory.tone === "success" ? CircleCheck : TriangleAlert;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"aria-live": "polite",
		className: cn("pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 shadow-lift backdrop-blur animate-in slide-in-from-top-2 duration-300", TONE[advisory.tone]),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: "mt-0.5 size-4 shrink-0",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "block text-xs font-bold leading-snug",
					children: advisory.bn
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "en",
					className: "block text-[10px] leading-snug opacity-75",
					children: advisory.en
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: onDismiss,
				"aria-label": "বন্ধ করুন / Dismiss",
				className: "grid size-6 shrink-0 place-items-center rounded-full hover:bg-black/5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
			})
		]
	});
}
/**
* Seeded demo data. Deliberately small (8 areas, ~30 incidents) and fully
* static: no geocoding, no routing API, no backend.
*/
/** Builds a soft rectangular boundary around a centre point. */
function boxAround([lng, lat], halfWidth, halfHeight = halfWidth) {
	return [[
		[lng - halfWidth, lat - halfHeight],
		[lng + halfWidth, lat - halfHeight],
		[lng + halfWidth, lat + halfHeight],
		[lng - halfWidth, lat + halfHeight],
		[lng - halfWidth, lat - halfHeight]
	]];
}
var AREAS = [
	{
		id: "mirpur-10",
		nameEn: "Mirpur 10",
		nameBn: "মিরপুর ১০",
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
			{
				category: "phone_snatching",
				percent: 34
			},
			{
				category: "harassment",
				percent: 26
			},
			{
				category: "road_accident",
				percent: 18
			},
			{
				category: "infrastructure",
				percent: 12
			}
		]
	},
	{
		id: "gulshan-2",
		nameEn: "Gulshan 2",
		nameBn: "গুলশান ২",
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
			{
				category: "road_accident",
				percent: 38
			},
			{
				category: "infrastructure",
				percent: 24
			},
			{
				category: "power_outage",
				percent: 20
			}
		]
	},
	{
		id: "dhanmondi",
		nameEn: "Dhanmondi",
		nameBn: "ধানমন্ডি",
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
			{
				category: "harassment",
				percent: 30
			},
			{
				category: "road_accident",
				percent: 28
			},
			{
				category: "medical",
				percent: 16
			}
		]
	},
	{
		id: "motijheel",
		nameEn: "Motijheel",
		nameBn: "মতিঝিল",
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
			{
				category: "political_unrest",
				percent: 32
			},
			{
				category: "phone_snatching",
				percent: 27
			},
			{
				category: "road_accident",
				percent: 21
			}
		]
	},
	{
		id: "uttara",
		nameEn: "Uttara Sector 7",
		nameBn: "উত্তরা সেক্টর ৭",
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
			{
				category: "road_accident",
				percent: 41
			},
			{
				category: "infrastructure",
				percent: 22
			},
			{
				category: "power_outage",
				percent: 15
			}
		]
	},
	{
		id: "lalbagh",
		nameEn: "Lalbagh, Old Dhaka",
		nameBn: "লালবাগ, পুরান ঢাকা",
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
			{
				category: "fire",
				percent: 33
			},
			{
				category: "infrastructure",
				percent: 25
			},
			{
				category: "harassment",
				percent: 22
			},
			{
				category: "phone_snatching",
				percent: 14
			}
		]
	},
	{
		id: "chattogram",
		nameEn: "Chattogram Division",
		nameBn: "চট্টগ্রাম বিভাগ",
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
			{
				category: "flood",
				percent: 36
			},
			{
				category: "road_accident",
				percent: 24
			},
			{
				category: "infrastructure",
				percent: 19
			}
		]
	},
	{
		id: "rajshahi",
		nameEn: "Rajshahi Division",
		nameBn: "রাজশাহী বিভাগ",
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
			{
				category: "road_accident",
				percent: 34
			},
			{
				category: "power_outage",
				percent: 26
			},
			{
				category: "medical",
				percent: 17
			}
		]
	}
];
AREAS.map((area) => ({
	type: "Feature",
	id: area.id,
	properties: area,
	geometry: {
		type: "Polygon",
		coordinates: boxAround(area.center, area.level === "division" ? .45 : .016)
	}
}));
AREAS.map((area) => ({
	type: "Feature",
	id: `heat-${area.id}`,
	properties: { weight: Math.max(1, Math.min(5, Math.round((100 - area.safetyScore) / 20) + 1)) },
	geometry: {
		type: "Point",
		coordinates: area.center
	}
}));
var SERVICES = [
	{
		id: "svc-1",
		type: "police",
		nameEn: "Mirpur Model Police Station",
		nameBn: "মিরপুর মডেল থানা",
		lng: 90.3671,
		lat: 23.8042
	},
	{
		id: "svc-2",
		type: "hospital",
		nameEn: "Delta Medical Centre",
		nameBn: "ডেল্টা মেডিকেল সেন্টার",
		lng: 90.3688,
		lat: 23.8098
	},
	{
		id: "svc-3",
		type: "womens_help_center",
		nameEn: "Women's Support Desk, Mirpur",
		nameBn: "নারী সহায়তা কেন্দ্র, মিরপুর",
		lng: 90.3629,
		lat: 23.8085
	},
	{
		id: "svc-4",
		type: "police",
		nameEn: "Gulshan Police Station",
		nameBn: "গুলশান থানা",
		lng: 90.4141,
		lat: 23.7908
	},
	{
		id: "svc-5",
		type: "hospital",
		nameEn: "United Hospital",
		nameBn: "ইউনাইটেড হাসপাতাল",
		lng: 90.4185,
		lat: 23.7952
	},
	{
		id: "svc-6",
		type: "shelter",
		nameEn: "Dhanmondi Community Shelter",
		nameBn: "ধানমন্ডি কমিউনিটি আশ্রয়কেন্দ্র",
		lng: 90.3729,
		lat: 23.7484
	},
	{
		id: "svc-7",
		type: "legal_aid",
		nameEn: "Citizen Legal Aid Desk",
		nameBn: "নাগরিক আইন সহায়তা ডেস্ক",
		lng: 90.3755,
		lat: 23.7442
	},
	{
		id: "svc-8",
		type: "blood_donation",
		nameEn: "Sandhani Blood Bank",
		nameBn: "সন্ধানী রক্তদান কেন্দ্র",
		lng: 90.4159,
		lat: 23.7318
	},
	{
		id: "svc-9",
		type: "ngo",
		nameEn: "Uttara Volunteer Hub",
		nameBn: "উত্তরা স্বেচ্ছাসেবক কেন্দ্র",
		lng: 90.3971,
		lat: 23.8774
	},
	{
		id: "svc-10",
		type: "hospital",
		nameEn: "Lalbagh General Hospital",
		nameBn: "লালবাগ জেনারেল হাসপাতাল",
		lng: 90.3894,
		lat: 23.7205
	},
	{
		id: "svc-11",
		type: "charging_station",
		nameEn: "Motijheel Charging Point",
		nameBn: "মতিঝিল চার্জিং পয়েন্ট",
		lng: 90.4188,
		lat: 23.7341
	},
	{
		id: "svc-12",
		type: "public_toilet",
		nameEn: "Gulshan Public Toilet",
		nameBn: "গুলশান পাবলিক টয়লেট",
		lng: 90.4123,
		lat: 23.7937
	}
];
/** Incidents seeded per time window (cumulative, pre-computed — not derived at runtime). */
var LAST_24H = [
	{
		id: "i1",
		category: "phone_snatching",
		lng: 90.3661,
		lat: 23.8081,
		severity: 3,
		verified: true,
		timestampISO: "2026-07-29T04:20:00Z",
		areaId: "mirpur-10"
	},
	{
		id: "i2",
		category: "harassment",
		lng: 90.3639,
		lat: 23.8052,
		severity: 4,
		verified: true,
		timestampISO: "2026-07-29T01:05:00Z",
		areaId: "mirpur-10"
	},
	{
		id: "i3",
		category: "road_accident",
		lng: 90.4161,
		lat: 23.7911,
		severity: 2,
		verified: true,
		timestampISO: "2026-07-28T21:40:00Z",
		areaId: "gulshan-2"
	},
	{
		id: "i4",
		category: "fire",
		lng: 90.3872,
		lat: 23.7181,
		severity: 5,
		verified: true,
		timestampISO: "2026-07-28T19:12:00Z",
		areaId: "lalbagh"
	},
	{
		id: "i5",
		category: "infrastructure",
		lng: 90.3901,
		lat: 23.7204,
		severity: 2,
		verified: false,
		timestampISO: "2026-07-28T17:55:00Z",
		areaId: "lalbagh"
	},
	{
		id: "i6",
		category: "medical",
		lng: 90.3748,
		lat: 23.7452,
		severity: 3,
		verified: true,
		timestampISO: "2026-07-28T16:30:00Z",
		areaId: "dhanmondi"
	},
	{
		id: "i7",
		category: "political_unrest",
		lng: 90.4166,
		lat: 23.7335,
		severity: 4,
		verified: false,
		timestampISO: "2026-07-28T14:10:00Z",
		areaId: "motijheel"
	},
	{
		id: "i8",
		category: "power_outage",
		lng: 90.3991,
		lat: 23.8765,
		severity: 1,
		verified: true,
		timestampISO: "2026-07-28T11:00:00Z",
		areaId: "uttara"
	}
];
var WEEK_EXTRA = [
	{
		id: "i9",
		category: "phone_snatching",
		lng: 90.3648,
		lat: 23.8095,
		severity: 3,
		verified: true,
		timestampISO: "2026-07-26T20:00:00Z",
		areaId: "mirpur-10"
	},
	{
		id: "i10",
		category: "harassment",
		lng: 90.3721,
		lat: 23.7472,
		severity: 4,
		verified: true,
		timestampISO: "2026-07-25T18:20:00Z",
		areaId: "dhanmondi"
	},
	{
		id: "i11",
		category: "road_accident",
		lng: 90.3969,
		lat: 23.8741,
		severity: 3,
		verified: true,
		timestampISO: "2026-07-25T08:45:00Z",
		areaId: "uttara"
	},
	{
		id: "i12",
		category: "suspicious_activity",
		lng: 90.4179,
		lat: 23.7322,
		severity: 2,
		verified: false,
		timestampISO: "2026-07-24T23:30:00Z",
		areaId: "motijheel"
	},
	{
		id: "i13",
		category: "flood",
		lng: 91.7811,
		lat: 22.3552,
		severity: 4,
		verified: true,
		timestampISO: "2026-07-24T06:10:00Z",
		areaId: "chattogram"
	},
	{
		id: "i14",
		category: "fire",
		lng: 90.3888,
		lat: 23.7169,
		severity: 4,
		verified: true,
		timestampISO: "2026-07-23T22:05:00Z",
		areaId: "lalbagh"
	},
	{
		id: "i15",
		category: "missing_person",
		lng: 90.3665,
		lat: 23.8031,
		severity: 5,
		verified: false,
		timestampISO: "2026-07-23T15:25:00Z",
		areaId: "mirpur-10"
	},
	{
		id: "i16",
		category: "infrastructure",
		lng: 90.4144,
		lat: 23.7939,
		severity: 1,
		verified: true,
		timestampISO: "2026-07-23T09:40:00Z",
		areaId: "gulshan-2"
	},
	{
		id: "i17",
		category: "road_accident",
		lng: 88.6021,
		lat: 24.3731,
		severity: 3,
		verified: true,
		timestampISO: "2026-07-23T07:15:00Z",
		areaId: "rajshahi"
	},
	{
		id: "i18",
		category: "harassment",
		lng: 90.4158,
		lat: 23.7344,
		severity: 3,
		verified: true,
		timestampISO: "2026-07-23T05:50:00Z",
		areaId: "motijheel"
	}
];
var MONTH_EXTRA = [
	{
		id: "i19",
		category: "flood",
		lng: 91.7869,
		lat: 22.3591,
		severity: 5,
		verified: true,
		timestampISO: "2026-07-12T04:00:00Z",
		areaId: "chattogram"
	},
	{
		id: "i20",
		category: "flood",
		lng: 91.7788,
		lat: 22.3608,
		severity: 3,
		verified: true,
		timestampISO: "2026-07-11T12:30:00Z",
		areaId: "chattogram"
	},
	{
		id: "i21",
		category: "phone_snatching",
		lng: 90.3677,
		lat: 23.8058,
		severity: 2,
		verified: true,
		timestampISO: "2026-07-09T21:10:00Z",
		areaId: "mirpur-10"
	},
	{
		id: "i22",
		category: "power_outage",
		lng: 88.6068,
		lat: 24.3762,
		severity: 2,
		verified: true,
		timestampISO: "2026-07-08T18:00:00Z",
		areaId: "rajshahi"
	},
	{
		id: "i23",
		category: "road_accident",
		lng: 90.3733,
		lat: 23.7439,
		severity: 4,
		verified: true,
		timestampISO: "2026-07-06T10:20:00Z",
		areaId: "dhanmondi"
	},
	{
		id: "i24",
		category: "infrastructure",
		lng: 90.3859,
		lat: 23.7212,
		severity: 3,
		verified: false,
		timestampISO: "2026-07-05T13:35:00Z",
		areaId: "lalbagh"
	},
	{
		id: "i25",
		category: "medical",
		lng: 90.4132,
		lat: 23.7918,
		severity: 2,
		verified: true,
		timestampISO: "2026-07-04T08:05:00Z",
		areaId: "gulshan-2"
	},
	{
		id: "i26",
		category: "political_unrest",
		lng: 90.4181,
		lat: 23.7351,
		severity: 5,
		verified: true,
		timestampISO: "2026-07-02T16:45:00Z",
		areaId: "motijheel"
	}
];
var OLDER = [
	{
		id: "i27",
		category: "fire",
		lng: 90.3866,
		lat: 23.7223,
		severity: 4,
		verified: true,
		timestampISO: "2026-03-18T11:00:00Z",
		areaId: "lalbagh"
	},
	{
		id: "i28",
		category: "flood",
		lng: 91.7845,
		lat: 22.3524,
		severity: 5,
		verified: true,
		timestampISO: "2025-09-14T05:30:00Z",
		areaId: "chattogram"
	},
	{
		id: "i29",
		category: "harassment",
		lng: 90.3701,
		lat: 23.7495,
		severity: 3,
		verified: true,
		timestampISO: "2025-11-02T19:15:00Z",
		areaId: "dhanmondi"
	},
	{
		id: "i30",
		category: "missing_person",
		lng: 88.6009,
		lat: 24.3778,
		severity: 4,
		verified: false,
		timestampISO: "2025-12-21T14:00:00Z",
		areaId: "rajshahi"
	}
];
var INCIDENTS_BY_WINDOW = {
	"24h": LAST_24H,
	week: [...LAST_24H, ...WEEK_EXTRA],
	month: [
		...LAST_24H,
		...WEEK_EXTRA,
		...MONTH_EXTRA
	],
	year: [
		...LAST_24H,
		...WEEK_EXTRA,
		...MONTH_EXTRA,
		...OLDER
	],
	all: [
		...LAST_24H,
		...WEEK_EXTRA,
		...MONTH_EXTRA,
		...OLDER
	]
};
var TIME_WINDOWS = [
	{
		id: "24h",
		bn: "২৪ ঘণ্টা",
		en: "24h"
	},
	{
		id: "week",
		bn: "সপ্তাহ",
		en: "Week"
	},
	{
		id: "month",
		bn: "মাস",
		en: "Month"
	},
	{
		id: "year",
		bn: "বছর",
		en: "Year"
	},
	{
		id: "all",
		bn: "সব সময়",
		en: "All time"
	}
];
var SAFETY_LAYERS = [
	{
		id: "community",
		bn: "কমিউনিটি নিরাপত্তা",
		en: "Community Safety",
		categories: []
	},
	{
		id: "crime",
		bn: "অপরাধ রিপোর্ট",
		en: "Crime Reports",
		categories: [
			"phone_snatching",
			"suspicious_activity",
			"political_unrest"
		]
	},
	{
		id: "womens_safety",
		bn: "নারী নিরাপত্তা",
		en: "Women's Safety",
		categories: ["harassment", "missing_person"]
	},
	{
		id: "road",
		bn: "সড়ক দুর্ঘটনা",
		en: "Road Accidents",
		categories: ["road_accident"]
	},
	{
		id: "flood",
		bn: "বন্যা ঝুঁকি",
		en: "Flood Risk",
		categories: ["flood"]
	},
	{
		id: "fire",
		bn: "অগ্নিকাণ্ড",
		en: "Fire",
		categories: ["fire"]
	},
	{
		id: "infrastructure",
		bn: "অবকাঠামো",
		en: "Infrastructure",
		categories: ["infrastructure", "power_outage"]
	}
];
var CATEGORY_LABELS = {
	harassment: {
		bn: "হয়রানি",
		en: "Harassment"
	},
	road_accident: {
		bn: "সড়ক দুর্ঘটনা",
		en: "Road accident"
	},
	phone_snatching: {
		bn: "ছিনতাই",
		en: "Snatching"
	},
	flood: {
		bn: "বন্যা",
		en: "Flood"
	},
	fire: {
		bn: "অগ্নিকাণ্ড",
		en: "Fire"
	},
	medical: {
		bn: "চিকিৎসা",
		en: "Medical"
	},
	missing_person: {
		bn: "নিখোঁজ",
		en: "Missing person"
	},
	infrastructure: {
		bn: "অবকাঠামো",
		en: "Infrastructure"
	},
	power_outage: {
		bn: "বিদ্যুৎ বিভ্রাট",
		en: "Power outage"
	},
	political_unrest: {
		bn: "রাজনৈতিক অস্থিরতা",
		en: "Unrest"
	},
	suspicious_activity: {
		bn: "সন্দেহজনক তৎপরতা",
		en: "Suspicious activity"
	}
};
/** Pre-seeded origin/destination pairs — stands in for a routing API. */
var DEMO_ROUTES = [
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
					[90.4152, 23.7925]
				]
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
					[90.4152, 23.7925]
				]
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
					[90.4152, 23.7925]
				]
			}
		]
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
					[90.4172, 23.733]
				]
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
					[90.4172, 23.733]
				]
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
					[90.4172, 23.733]
				]
			}
		]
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
					[90.3983, 23.8759]
				]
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
					[90.3983, 23.8759]
				]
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
					[90.3983, 23.8759]
				]
			}
		]
	}
];
/** Fallback used when Geolocation is unavailable or denied. */
var DHAKA_FALLBACK = {
	lng: 90.4125,
	lat: 23.8103
};
/**
* Street / para level units. These drive precise search results and the
* micro heat points that make the overlay readable at high zoom.
*/
var MICRO_AREAS = [
	{
		id: "m-mirpur-1",
		areaId: "mirpur-10",
		nameBn: "মিরপুর ১০ গোলচত্বর",
		nameEn: "Mirpur 10 Roundabout",
		kind: "spot",
		safetyScore: 38,
		reportCount: 41,
		lng: 90.3688,
		lat: 23.8073
	},
	{
		id: "m-mirpur-2",
		areaId: "mirpur-10",
		nameBn: "শাহ আলী মার্কেট রোড",
		nameEn: "Shah Ali Market Road",
		kind: "street",
		safetyScore: 44,
		reportCount: 27,
		lng: 90.3611,
		lat: 23.8102
	},
	{
		id: "m-mirpur-3",
		areaId: "mirpur-10",
		nameBn: "সেনপাড়া পর্বতা",
		nameEn: "Senpara Parbata",
		kind: "para",
		safetyScore: 52,
		reportCount: 19,
		lng: 90.3721,
		lat: 23.8035
	},
	{
		id: "m-mirpur-4",
		areaId: "mirpur-10",
		nameBn: "কাজীপাড়া গলি",
		nameEn: "Kazipara Lane",
		kind: "street",
		safetyScore: 41,
		reportCount: 23,
		lng: 90.3702,
		lat: 23.7961
	},
	{
		id: "m-gulshan-1",
		areaId: "gulshan-2",
		nameBn: "গুলশান ২ চত্বর",
		nameEn: "Gulshan 2 Circle",
		kind: "spot",
		safetyScore: 88,
		reportCount: 9,
		lng: 90.4151,
		lat: 23.7936
	},
	{
		id: "m-gulshan-2",
		areaId: "gulshan-2",
		nameBn: "রোড ১১, গুলশান",
		nameEn: "Road 11, Gulshan",
		kind: "street",
		safetyScore: 84,
		reportCount: 12,
		lng: 90.4106,
		lat: 23.7891
	},
	{
		id: "m-gulshan-3",
		areaId: "gulshan-2",
		nameBn: "নিকেতন আবাসিক",
		nameEn: "Niketan Residential",
		kind: "para",
		safetyScore: 79,
		reportCount: 14,
		lng: 90.4189,
		lat: 23.7842
	},
	{
		id: "m-dhanmondi-1",
		areaId: "dhanmondi",
		nameBn: "সাত মসজিদ রোড",
		nameEn: "Satmasjid Road",
		kind: "street",
		safetyScore: 68,
		reportCount: 26,
		lng: 90.3702,
		lat: 23.7488
	},
	{
		id: "m-dhanmondi-2",
		areaId: "dhanmondi",
		nameBn: "ধানমন্ডি ২৭ নম্বর",
		nameEn: "Dhanmondi 27",
		kind: "spot",
		safetyScore: 61,
		reportCount: 31,
		lng: 90.3766,
		lat: 23.7541
	},
	{
		id: "m-dhanmondi-3",
		areaId: "dhanmondi",
		nameBn: "রায়েরবাজার",
		nameEn: "Rayer Bazar",
		kind: "para",
		safetyScore: 54,
		reportCount: 22,
		lng: 90.3629,
		lat: 23.7452
	},
	{
		id: "m-motijheel-1",
		areaId: "motijheel",
		nameBn: "শাপলা চত্বর",
		nameEn: "Shapla Chattar",
		kind: "spot",
		safetyScore: 49,
		reportCount: 38,
		lng: 90.4189,
		lat: 23.7331
	},
	{
		id: "m-motijheel-2",
		areaId: "motijheel",
		nameBn: "দিলকুশা বাণিজ্যিক এলাকা",
		nameEn: "Dilkusha Commercial Area",
		kind: "para",
		safetyScore: 57,
		reportCount: 21,
		lng: 90.4152,
		lat: 23.7288
	},
	{
		id: "m-motijheel-3",
		areaId: "motijheel",
		nameBn: "টয়েনবি সার্কুলার রোড",
		nameEn: "Toynbee Circular Road",
		kind: "street",
		safetyScore: 62,
		reportCount: 16,
		lng: 90.4211,
		lat: 23.7362
	},
	{
		id: "m-uttara-1",
		areaId: "uttara",
		nameBn: "রাজলক্ষ্মী মোড়",
		nameEn: "Rajlakkhi Crossing",
		kind: "spot",
		safetyScore: 74,
		reportCount: 18,
		lng: 90.4004,
		lat: 23.8721
	},
	{
		id: "m-uttara-2",
		areaId: "uttara",
		nameBn: "সোনারগাঁও জনপথ",
		nameEn: "Sonargaon Janapath",
		kind: "street",
		safetyScore: 82,
		reportCount: 11,
		lng: 90.3948,
		lat: 23.8789
	},
	{
		id: "m-lalbagh-1",
		areaId: "lalbagh",
		nameBn: "লালবাগ কেল্লা এলাকা",
		nameEn: "Lalbagh Fort Area",
		kind: "spot",
		safetyScore: 36,
		reportCount: 44,
		lng: 90.3881,
		lat: 23.7192
	},
	{
		id: "m-lalbagh-2",
		areaId: "lalbagh",
		nameBn: "চকবাজার গলি",
		nameEn: "Chawkbazar Lane",
		kind: "street",
		safetyScore: 29,
		reportCount: 57,
		lng: 90.3934,
		lat: 23.7168
	},
	{
		id: "m-lalbagh-3",
		areaId: "lalbagh",
		nameBn: "আজিমপুর ছাপরা মসজিদ",
		nameEn: "Azimpur Chapra Mosque",
		kind: "para",
		safetyScore: 43,
		reportCount: 25,
		lng: 90.3838,
		lat: 23.7258
	},
	{
		id: "m-ctg-1",
		areaId: "chattogram",
		nameBn: "আগ্রাবাদ",
		nameEn: "Agrabad",
		kind: "para",
		safetyScore: 59,
		reportCount: 34,
		lng: 91.8121,
		lat: 22.3269
	},
	{
		id: "m-ctg-2",
		areaId: "chattogram",
		nameBn: "জিইসি মোড়",
		nameEn: "GEC Circle",
		kind: "spot",
		safetyScore: 64,
		reportCount: 28,
		lng: 91.8211,
		lat: 22.3591
	},
	{
		id: "m-raj-1",
		areaId: "rajshahi",
		nameBn: "সাহেব বাজার",
		nameEn: "Shaheb Bazar",
		kind: "spot",
		safetyScore: 83,
		reportCount: 15,
		lng: 88.6011,
		lat: 24.3688
	},
	{
		id: "m-raj-2",
		areaId: "rajshahi",
		nameBn: "কাজলা গেট",
		nameEn: "Kazla Gate",
		kind: "street",
		safetyScore: 87,
		reportCount: 8,
		lng: 88.6382,
		lat: 24.3652
	}
];
var MICRO_AREA_KIND_LABELS = {
	street: {
		bn: "সড়ক",
		en: "Street"
	},
	para: {
		bn: "পাড়া",
		en: "Para"
	},
	spot: {
		bn: "মোড়",
		en: "Spot"
	}
};
MICRO_AREAS.map((m) => ({
	type: "Feature",
	id: m.id,
	properties: { weight: Math.max(1, Math.min(5, Math.round((100 - m.safetyScore) / 20) + 1)) },
	geometry: {
		type: "Point",
		coordinates: [m.lng, m.lat]
	}
}));
/**
* Selectable districts. Only a few are seeded with areas / micro data — the
* rest are intentionally present so the UI can state, honestly, that
* street-level (micro) heat is not yet available there.
*/
var DISTRICTS = [
	{
		id: "chennai",
		nameBn: "சென்னை",
		nameEn: "Chennai",
		divisionBn: "தமிழ்நாடு",
		divisionEn: "Tamil Nadu",
		center: [80.2707, 13.0827],
		zoom: 11.6,
		areaIds: [
			"mirpur-10",
			"gulshan-2",
			"dhanmondi",
			"motijheel",
			"uttara",
			"lalbagh"
		]
	},
	{
		id: "coimbatore",
		nameBn: "கோயம்புத்தூர்",
		nameEn: "Coimbatore",
		divisionBn: "தமிழ்நாடு",
		divisionEn: "Tamil Nadu",
		center: [76.9558, 11.0168],
		zoom: 11.6,
		areaIds: []
	},
	{
		id: "madurai",
		nameBn: "மதுரை",
		nameEn: "Madurai",
		divisionBn: "தமிழ்நாடு",
		divisionEn: "Tamil Nadu",
		center: [78.1198, 9.9252],
		zoom: 11.6,
		areaIds: []
	},
	{
		id: "tiruchirappalli",
		nameBn: "திருச்சிராப்பள்ளி",
		nameEn: "Tiruchirappalli",
		divisionBn: "தமிழ்நாடு",
		divisionEn: "Tamil Nadu",
		center: [78.7047, 10.7905],
		zoom: 11.2,
		areaIds: []
	},
	{
		id: "salem",
		nameBn: "சேலம்",
		nameEn: "Salem",
		divisionBn: "தமிழ்நாடு",
		divisionEn: "Tamil Nadu",
		center: [78.146, 11.6643],
		zoom: 11.2,
		areaIds: []
	},
	{
		id: "tirunelveli",
		nameBn: "திருநெல்வேலி",
		nameEn: "Tirunelveli",
		divisionBn: "தமிழ்நாடு",
		divisionEn: "Tamil Nadu",
		center: [77.7567, 8.7139],
		zoom: 11.2,
		areaIds: []
	},
	{
		id: "vellore",
		nameBn: "வேலூர்",
		nameEn: "Vellore",
		divisionBn: "தமிழ்நாடு",
		divisionEn: "Tamil Nadu",
		center: [79.1325, 12.9165],
		zoom: 11.2,
		areaIds: []
	},
	{
		id: "erode",
		nameBn: "ஈரோடு",
		nameEn: "Erode",
		divisionBn: "தமிழ்நாடு",
		divisionEn: "Tamil Nadu",
		center: [77.7172, 11.341],
		zoom: 11.2,
		areaIds: []
	}
];
/** Districts keyed by id for O(1) lookup. */
var DISTRICT_MICRO_COUNTS = DISTRICTS.reduce((acc, d) => {
	acc[d.id] = MICRO_AREAS.filter((m) => d.areaIds.includes(m.areaId)).length;
	return acc;
}, {});
/** How many street/para (micro) units are seeded for a district. */
function microCoverageCount(districtId) {
	return DISTRICT_MICRO_COUNTS[districtId] ?? 0;
}
/** True when the district can render street-level ambient micro heat. */
function hasMicroCoverage(districtId) {
	return microCoverageCount(districtId) > 0;
}
/** Rough great-circle distance in km (equirectangular approximation). */
function distanceKm(a, b) {
	const x = (b[0] - a[0]) * Math.cos((a[1] + b[1]) / 2 * (Math.PI / 180));
	const y = b[1] - a[1];
	return Math.sqrt(x * x + y * y) * 111.32;
}
/** Bends a straight origin→destination line sideways by `offset` degrees. */
function bendPath(origin, destination, offset) {
	const dx = destination[0] - origin[0];
	const dy = destination[1] - origin[1];
	const len = Math.hypot(dx, dy) || 1;
	const nx = -dy / len;
	const ny = dx / len;
	const mid = (t, k) => [origin[0] + dx * t + nx * offset * k, origin[1] + dy * t + ny * offset * k];
	return [
		origin,
		mid(.33, 1),
		mid(.66, 1),
		destination
	];
}
/**
* Derives a three-way route comparison for any origin/destination pair when no
* hand-seeded set exists, so "compare safer routes" always has an answer.
* Deterministic: identical inputs always yield identical routes.
*/
function buildRouteSet(originId, destinationId) {
	const origin = AREAS.find((a) => a.id === originId);
	const destination = AREAS.find((a) => a.id === destinationId);
	if (!origin || !destination || origin.id === destination.id) return null;
	const km = distanceKm(origin.center, destination.center);
	const base = Math.max(8, Math.round(km * 2.6));
	const dest = destination.safetyScore;
	const clamp = (n) => Math.max(12, Math.min(96, Math.round(n)));
	const offset = Math.max(.006, Math.min(.03, km * .0035));
	return {
		id: `derived-${originId}-${destinationId}`,
		originId,
		destinationId,
		routes: [
			{
				id: "safest",
				travelTimeMin: base + Math.round(base * .25),
				safetyScore: clamp(dest * .5 + 48),
				incidentDensity: "low",
				lightingAvailable: true,
				policeCoverage: "high",
				path: bendPath(origin.center, destination.center, offset)
			},
			{
				id: "balanced",
				travelTimeMin: base + Math.round(base * .08),
				safetyScore: clamp(dest * .5 + 28),
				incidentDensity: "medium",
				lightingAvailable: true,
				policeCoverage: "medium",
				path: bendPath(origin.center, destination.center, 0)
			},
			{
				id: "fastest",
				travelTimeMin: base,
				safetyScore: clamp(dest * .45 + 8),
				incidentDensity: "high",
				lightingAvailable: false,
				policeCoverage: "low",
				path: bendPath(origin.center, destination.center, -offset)
			}
		]
	};
}
/** Nearest seeded area to `destinationId`, used as an implicit route origin. */
function nearestAreaId(destinationId) {
	const destination = AREAS.find((a) => a.id === destinationId);
	if (!destination) return null;
	const others = AREAS.filter((a) => a.id !== destinationId);
	if (!others.length) return null;
	return others.reduce((best, a) => distanceKm(a.center, destination.center) < distanceKm(best.center, destination.center) ? a : best).id;
}
/**
* District / division picker so users can move the map beyond the seeded
* Dhaka areas. Districts without street-level (micro) data are clearly
* labelled instead of silently rendering an empty heat surface.
*/
function DistrictSelector({ value, onChange }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const rootRef = (0, import_react.useRef)(null);
	const active = DISTRICTS.find((d) => d.id === value) ?? DISTRICTS[0];
	const activeCovered = hasMicroCoverage(active.id);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onDown = (e) => {
			if (!rootRef.current?.contains(e.target)) setOpen(false);
		};
		const onKey = (e) => {
			if (e.key === "Escape") setOpen(false);
		};
		document.addEventListener("mousedown", onDown);
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("mousedown", onDown);
			document.removeEventListener("keydown", onKey);
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: rootRef,
		className: "relative w-full",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setOpen((v) => !v),
			"aria-expanded": open,
			"aria-haspopup": "listbox",
			"aria-label": "জেলা নির্বাচন / Select district",
			className: "flex w-full items-center gap-2 rounded-full border border-border bg-card/95 py-1.5 pl-1.5 pr-3 shadow-card backdrop-blur transition-transform active:scale-[0.99]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
						className: "size-4",
						"aria-hidden": true
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0 flex-1 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block truncate text-[14px] font-bold leading-tight",
						children: active.nameBn
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "block truncate text-[11px] leading-tight text-muted-foreground",
						children: active.nameEn
					})]
				}),
				!activeCovered && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "shrink-0 rounded-full bg-warning-soft px-2 py-0.5 text-[10px] font-bold text-warning",
					children: "মাইক্রো তাপ নেই"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					className: `size-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`,
					"aria-hidden": true
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "listbox",
			"aria-label": "জেলা তালিকা / District list",
			className: "absolute left-0 right-0 top-[calc(100%+0.5rem)] z-40 max-h-[46dvh] overflow-y-auto overscroll-contain rounded-2xl border border-border bg-card/98 p-1.5 shadow-lift backdrop-blur animate-scale-in",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "px-2 py-1.5 text-[10px] font-semibold text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						children: "মাইক্রো তাপ কেবল ডেটা-সমৃদ্ধ জেলায়"
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						children: "/ Micro heat only in seeded districts"
					})
				]
			}), DISTRICTS.map((d) => {
				const covered = hasMicroCoverage(d.id);
				const selected = d.id === value;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					role: "option",
					"aria-selected": selected,
					onClick: () => {
						onChange(d);
						setOpen(false);
					},
					className: `flex w-full items-center gap-2 rounded-xl px-2 py-2 text-left transition-colors ${selected ? "bg-brand-soft" : "hover:bg-secondary"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block truncate text-[14px] font-bold leading-tight",
								children: d.nameBn
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "en",
								className: "block truncate text-[11px] leading-tight text-muted-foreground",
								children: [
									d.nameEn,
									" · ",
									d.divisionEn
								]
							})]
						}),
						covered ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex shrink-0 items-center gap-1 rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {
								className: "size-3",
								"aria-hidden": true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: toBnNumber$1(microCoverageCount(d.id))
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "shrink-0 rounded-full bg-warning-soft px-2 py-0.5 text-[10px] font-bold text-warning",
							children: "তাপ নেই"
						}),
						selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
							className: "size-4 shrink-0 text-primary",
							"aria-hidden": true
						})
					]
				}, d.id);
			})]
		})]
	});
}
/**
* Horizontal pill row of map layers. The active pill inverts to a solid dark
* chip (reference UI) so the selection reads instantly over any basemap.
*/
function SafetyLayerToggle({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "tablist",
		"aria-label": "মানচিত্রের স্তর / Map layers",
		className: "grid grid-cols-1 gap-2 sm:grid-cols-2",
		children: SAFETY_LAYERS.map((layer) => {
			const active = layer.id === value;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				role: "tab",
				"aria-selected": active,
				onClick: () => onChange(layer.id),
				className: cn("flex min-h-11 w-full items-center gap-2 rounded-2xl border px-3 py-2 text-left transition-all duration-200 active:scale-[0.97]", active ? "border-foreground bg-foreground text-background shadow-lift" : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-brand-soft"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
					className: cn("size-4 shrink-0", active ? "opacity-90" : "text-primary"),
					"aria-hidden": true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block truncate text-[13px] font-bold leading-tight",
						children: layer.bn
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: cn("block truncate text-[11px] leading-tight", active ? "opacity-70" : "text-muted-foreground"),
						children: layer.en
					})]
				})]
			}, layer.id);
		})
	});
}
/**
* Segmented timeline control rendered as one floating pill, as in the
* reference UI. Bangla labels are dominant; the active segment fills green.
*/
function TimeWindowChips({ value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "tablist",
		"aria-label": "সময়সীমা / Time window",
		className: "flex flex-wrap items-center gap-1 rounded-3xl border border-border bg-card p-1 shadow-card",
		children: TIME_WINDOWS.map((w) => {
			const active = w.id === value;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				role: "tab",
				"aria-selected": active,
				onClick: () => onChange(w.id),
				className: cn("shrink-0 rounded-full px-4 py-2 text-[13px] font-bold transition-all duration-200 active:scale-[0.97]", active ? "bg-primary text-primary-foreground shadow-card" : "text-muted-foreground hover:bg-secondary"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					children: w.bn
				})
			}, w.id);
		})
	});
}
var MODES = [
	{
		id: "incident",
		bn: "ঘটনা",
		en: "Incident"
	},
	{
		id: "ambient",
		bn: "পটভূমি",
		en: "Ambient"
	},
	{
		id: "both",
		bn: "উভয়",
		en: "Both"
	}
];
function Section({ bn, en, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "space-y-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
			className: "flex items-baseline gap-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				lang: "ta",
				className: "text-[13px] font-bold leading-none",
				children: bn
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				lang: "en",
				className: "text-[10px] uppercase tracking-wide text-muted-foreground",
				children: en
			})]
		}), children]
	});
}
function Slider({ id, bn, en, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-baseline justify-between gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
			htmlFor: id,
			lang: "ta",
			className: "text-[12px] font-bold leading-none",
			children: [
				bn,
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "en",
					className: "font-medium text-muted-foreground",
					children: en
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			lang: "ta",
			className: "text-[11px] font-bold tabular-nums text-primary",
			children: [toBnNumber$1(Math.round(value * 100)), "%"]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		id,
		type: "range",
		min: 0,
		max: 100,
		step: 5,
		value: Math.round(value * 100),
		onChange: (e) => onChange(Number(e.target.value) / 100),
		className: "mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-secondary accent-primary"
	})] });
}
/**
* Single control surface for the map. Everything that used to float over the
* map — district, layers, time window, heat sources and opacity — now lives
* here, so the map itself stays clean and readable.
*/
function MapMenu({ open, onClose, districtId, onDistrictChange, districtCovered, districtName, layerId, onLayerChange, timeWindow, onTimeWindowChange, heatMode, onHeatModeChange, heatOpacity, onHeatOpacityChange, areaOpacity, onAreaOpacityChange }) {
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-auto w-full overflow-y-auto rounded-3xl border border-border bg-card/95 p-4 shadow-lift backdrop-blur animate-in fade-in slide-in-from-top-2 duration-200 max-h-[min(70dvh,34rem)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "block truncate text-[15px] font-bold leading-tight",
					children: "মানচিত্র নিয়ন্ত্রণ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "en",
					className: "block text-[11px] leading-tight text-muted-foreground",
					children: "Map controls"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: onClose,
				"aria-label": "বন্ধ করুন / Close menu",
				className: "grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-muted-foreground transition-colors hover:text-foreground active:scale-95",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					bn: "জেলা",
					en: "District",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DistrictSelector, {
						value: districtId,
						onChange: onDistrictChange
					}), !districtCovered && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2 rounded-2xl border border-warning/40 bg-warning-soft px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
							className: "mt-0.5 size-4 shrink-0 text-warning",
							"aria-hidden": true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "ta",
								className: "block text-[12px] font-bold leading-snug",
								children: [districtName.bn, "-এ সড়ক/পাড়া তাপ এখনো নেই।"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "en",
								className: "block text-[10px] leading-snug text-muted-foreground",
								children: [
									"No street-level heat for ",
									districtName.en,
									" yet."
								]
							})]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					bn: "স্তর",
					en: "Layer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SafetyLayerToggle, {
						value: layerId,
						onChange: onLayerChange
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					bn: "সময়",
					en: "Time window",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimeWindowChips, {
						value: timeWindow,
						onChange: onTimeWindowChange
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					bn: "তাপের উৎস",
					en: "Heat source",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "group",
						"aria-label": "তাপের উৎস / Heat source",
						className: "grid grid-cols-3 gap-1 rounded-full bg-secondary p-1",
						children: MODES.map((m) => {
							const active = m.id === heatMode;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": active,
								onClick: () => onHeatModeChange(m.id),
								className: `rounded-full px-1.5 py-1.5 text-center leading-none transition-all duration-200 active:scale-95 ${active ? "bg-primary text-primary-foreground shadow-card" : "text-muted-foreground hover:bg-card"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "block text-[12px] font-bold",
									children: m.bn
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "block text-[9px] opacity-80",
									children: m.en
								})]
							}, m.id);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						lang: "ta",
						className: "text-[11px] leading-snug text-muted-foreground",
						children: ["ঘটনার তাপ = জমা পড়া রিপোর্টের ঘনত্ব; পটভূমি তাপ = এলাকার সাধারণ ঝুঁকি।", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block",
							children: "Incident heat = reported density. Ambient heat = baseline area risk."
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					bn: "স্বচ্ছতা",
					en: "Opacity",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						id: "heat-opacity",
						bn: "তাপ",
						en: "Heat",
						value: heatOpacity,
						onChange: onHeatOpacityChange
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
						id: "area-opacity",
						bn: "এলাকা স্তর",
						en: "Area layer",
						value: areaOpacity,
						onChange: onAreaOpacityChange
					})]
				})
			]
		})]
	});
}
/**
* Slim always-on temperature scale. The map itself carries no boxes or panels,
* so this single strip is the only permanent explanation of the heat colours.
*/
function TemperatureScale() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-auto w-44 rounded-2xl border border-border bg-card/90 px-3 py-2 shadow-card backdrop-blur sm:w-52",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thermometer, {
						className: "size-3.5 shrink-0 text-primary",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "text-[12px] font-bold leading-none",
						children: "তাপমাত্রা"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "text-[10px] leading-none text-muted-foreground",
						children: "Temperature"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "mt-1.5 h-1.5 w-full rounded-full",
				style: { background: "linear-gradient(90deg,#4ade80 0%,#a3e635 22%,#facc15 44%,#fb923c 64%,#ef4444 82%,#b91c1c 100%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "text-[10px] font-semibold text-muted-foreground",
					children: "নিরাপদ"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "text-[10px] font-semibold text-emergency",
					children: "সংকট"
				})]
			})
		]
	});
}
/**
* Stacked right-rail map controls: a joined zoom pair, then standalone
* locate button. Every other control lives in the menubar panel.
*/
function MapControls({ onZoomIn, onZoomOut, onLocate }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-auto flex flex-col items-end gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "overflow-hidden rounded-2xl border border-border bg-card/95 shadow-lift backdrop-blur",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onZoomIn,
					"aria-label": "জুম ইন / Zoom in",
					className: "grid size-12 place-items-center text-foreground transition-colors hover:bg-secondary active:scale-95",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
						className: "size-5",
						strokeWidth: 2.2
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block h-px w-full bg-border",
					"aria-hidden": true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onZoomOut,
					"aria-label": "জুম আউট / Zoom out",
					className: "grid size-12 place-items-center text-foreground transition-colors hover:bg-secondary active:scale-95",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
						className: "size-5",
						strokeWidth: 2.2
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			onClick: onLocate,
			"aria-label": "আমার অবস্থান / My location",
			className: "grid size-12 place-items-center rounded-2xl border border-border bg-card/95 text-primary shadow-lift backdrop-blur transition-transform active:scale-95",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "size-5" })
		})]
	});
}
/**
* Single source of truth for score → colour. Never hardcode these hex values
* in components; import this instead so the scale stays consistent.
*/
function safetyColor(score) {
	if (score >= 80) return "#16A34A";
	if (score >= 60) return "#CA8A04";
	if (score >= 40) return "#EA580C";
	if (score >= 20) return "#DC2626";
	return "#7F1D1D";
}
function safetyBand(score) {
	if (score >= 80) return {
		bn: "খুব নিরাপদ",
		en: "Very Safe",
		color: safetyColor(score)
	};
	if (score >= 60) return {
		bn: "মাঝারি",
		en: "Moderate",
		color: safetyColor(score)
	};
	if (score >= 40) return {
		bn: "নজর প্রয়োজন",
		en: "Needs Attention",
		color: safetyColor(score)
	};
	if (score >= 20) return {
		bn: "উচ্চ ঝুঁকি",
		en: "High Risk",
		color: safetyColor(score)
	};
	return {
		bn: "সংকটাপন্ন",
		en: "Critical",
		color: safetyColor(score)
	};
}
/** Bangla numerals — the UI is Bangla-dominant, so numbers follow suit. */
function toBnNumber(value) {
	return value.toLocaleString("bn-BD");
}
var ROUTE_LABEL = {
	safest: {
		bn: "সবচেয়ে নিরাপদ",
		en: "Safest"
	},
	balanced: {
		bn: "ভারসাম্যপূর্ণ",
		en: "Balanced"
	},
	fastest: {
		bn: "সবচেয়ে দ্রুত",
		en: "Fastest"
	}
};
var DENSITY = {
	low: {
		bn: "কম",
		en: "Low"
	},
	medium: {
		bn: "মাঝারি",
		en: "Medium"
	},
	high: {
		bn: "বেশি",
		en: "High"
	}
};
/** Static, pre-computed route comparison — no routing API is called. */
function RouteComparisonPanel({ routeSet, emptyFor = null, selectedRouteId, onSelectRoute, onClose }) {
	if (!routeSet) {
		if (!emptyFor) return null;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-3xl border border-border bg-card/95 p-4 shadow-lift backdrop-blur animate-in slide-in-from-bottom-4 duration-300",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					lang: "ta",
					className: "text-sm font-bold",
					children: "রুট তথ্য নেই"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					lang: "en",
					className: "text-[9px] uppercase tracking-wider text-muted-foreground",
					children: "No route data available"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onClose,
					"aria-label": "বন্ধ করুন / Close",
					className: "grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 rounded-2xl border border-dashed border-border bg-surface p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					lang: "ta",
					className: "block text-xs font-bold",
					children: [emptyFor.bn, " এর জন্য এখনো ডেমো রুট যোগ করা হয়নি।"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					lang: "en",
					className: "mt-0.5 block text-[10px] text-muted-foreground",
					children: [
						"No demo route pair is seeded for ",
						emptyFor.en,
						" yet. Try Gulshan 2 from Mirpur 10."
					]
				})]
			})]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl border border-border bg-card/95 p-4 shadow-lift backdrop-blur animate-in slide-in-from-bottom-4 duration-300",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				lang: "ta",
				className: "text-sm font-bold",
				children: "নিরাপদ পথ তুলনা"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				lang: "en",
				className: "text-[9px] uppercase tracking-wider text-muted-foreground",
				children: "Safe route comparison (demo data)"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: onClose,
				"aria-label": "পথ তুলনা বন্ধ করুন / Close route comparison",
				className: "grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-secondary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 space-y-2",
			children: routeSet.routes.map((route) => {
				const active = route.id === selectedRouteId;
				const band = safetyBand(route.safetyScore);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => onSelectRoute(route.id),
					"aria-pressed": active,
					className: cn("w-full rounded-2xl border p-3 text-left transition-all duration-200 active:scale-[0.99]", active ? "border-primary bg-brand-soft" : "border-border bg-surface hover:border-primary/40"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-sm font-bold",
							children: ROUTE_LABEL[route.id].bn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[9px] uppercase tracking-wider text-muted-foreground",
							children: ROUTE_LABEL[route.id].en
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-lg font-bold tabular-nums",
								style: { color: band.color },
								children: toBnNumber(route.safetyScore)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "block text-[8px] uppercase tracking-wider text-muted-foreground",
								children: "Safety"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
									className: "size-3.5",
									"aria-hidden": true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									lang: "ta",
									className: "font-semibold",
									children: [toBnNumber(route.travelTimeMin), " মিনিট"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
										className: "size-3.5",
										"aria-hidden": true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										lang: "ta",
										className: "font-semibold",
										children: ["ঘটনা: ", DENSITY[route.incidentDensity].bn]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										lang: "en",
										children: ["· ", DENSITY[route.incidentDensity].en]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lamp, {
										className: "size-3.5",
										"aria-hidden": true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										className: "font-semibold",
										children: route.lightingAvailable ? "আলোকিত" : "অন্ধকার"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										lang: "en",
										children: ["· ", route.lightingAvailable ? "Lit" : "Unlit"]
									})
								]
							})
						]
					})]
				}) }, route.id);
			})
		})]
	});
}
var RECENT_SEARCH_KEY = "protidhwani.safety-map.recent-searches";
var RECENT_LIMIT = 5;
/**
* Central state for the safety map: active layer, time window, and the
* user-submitted (session-only) incidents. Kept in one hook so the map,
* the chips, the slider and the report flow never drift apart.
*/
function useSafetyLayer() {
	const [layerId, setLayerId] = (0, import_react.useState)("community");
	const [timeWindow, setTimeWindow] = (0, import_react.useState)("week");
	/** Reports created during this session — never written back to seed data. */
	const [userIncidents, setUserIncidents] = (0, import_react.useState)([]);
	const layer = (0, import_react.useMemo)(() => SAFETY_LAYERS.find((l) => l.id === layerId) ?? SAFETY_LAYERS[0], [layerId]);
	const seeded = INCIDENTS_BY_WINDOW[timeWindow] ?? [];
	return {
		layerId,
		setLayerId,
		layer,
		timeWindow,
		setTimeWindow,
		visibleIncidents: (0, import_react.useMemo)(() => {
			const all = [...seeded, ...userIncidents];
			if (layer.categories.length === 0) return all;
			const allowed = new Set(layer.categories);
			return all.filter((i) => allowed.has(i.category));
		}, [
			seeded,
			userIncidents,
			layer
		]),
		userIncidents,
		addIncident: (0, import_react.useCallback)((incident) => {
			setUserIncidents((prev) => [...prev, incident]);
		}, [])
	};
}
/**
* Flat, memoised search index over areas, their street/para micro units, and
* service points — ordered area → street → service so broad matches surface
* first and precise ones sit right beneath their parent.
*/
function useSearchIndex() {
	return (0, import_react.useMemo)(() => {
		const areaNameBn = new Map(AREAS.map((a) => [a.id, a.nameBn]));
		const areaNameEn = new Map(AREAS.map((a) => [a.id, a.nameEn]));
		return [
			...AREAS.map((a) => ({
				id: `area-${a.id}`,
				kind: "area",
				areaId: a.id,
				nameBn: a.nameBn,
				nameEn: a.nameEn,
				subtitleBn: a.level === "division" ? "বিভাগ" : "এলাকা",
				subtitleEn: a.level === "division" ? "Division" : "Area",
				lng: a.center[0],
				lat: a.center[1]
			})),
			...MICRO_AREAS.map((m) => ({
				id: `micro-${m.id}`,
				kind: "street",
				areaId: m.areaId,
				nameBn: m.nameBn,
				nameEn: m.nameEn,
				subtitleBn: `${MICRO_AREA_KIND_LABELS[m.kind].bn} · ${areaNameBn.get(m.areaId) ?? ""}`,
				subtitleEn: `${MICRO_AREA_KIND_LABELS[m.kind].en} · ${areaNameEn.get(m.areaId) ?? ""}`,
				lng: m.lng,
				lat: m.lat
			})),
			...SERVICES.map((s) => ({
				id: `svc-${s.id}`,
				kind: "service",
				nameBn: s.nameBn,
				nameEn: s.nameEn,
				subtitleBn: "সেবা কেন্দ্র",
				subtitleEn: "Service point",
				lng: s.lng,
				lat: s.lat
			}))
		];
	}, []);
}
/** localStorage-backed recent searches; degrades silently when storage is blocked. */
function useRecentSearches() {
	const [recent, setRecent] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		try {
			const raw = window.localStorage.getItem(RECENT_SEARCH_KEY);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) setRecent(parsed.filter((v) => typeof v === "string").slice(0, RECENT_LIMIT));
			}
		} catch {}
	}, []);
	return {
		recent,
		pushRecent: (0, import_react.useCallback)((term) => {
			const clean = term.trim();
			if (!clean) return;
			setRecent((prev) => {
				const next = [clean, ...prev.filter((t) => t !== clean)].slice(0, RECENT_LIMIT);
				try {
					window.localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next));
				} catch {}
				return next;
			});
		}, [])
	};
}
/** Ordering weight so results group as area → street/para → service. */
var KIND_WEIGHT = {
	area: 0,
	street: 1,
	service: 2
};
/**
* Case-insensitive substring match across both languages. Results are sorted
* by kind first (area, then street/para, then service) and by match position
* inside each group, so a query returns broad → precise matches.
*/
function searchEntries(index, query, limit = 8) {
	const q = query.trim().toLowerCase();
	if (!q) return [];
	return index.map((entry) => {
		return {
			entry,
			rank: `${entry.nameBn} ${entry.nameEn}`.toLowerCase().indexOf(q)
		};
	}).filter((r) => r.rank >= 0).sort((a, b) => KIND_WEIGHT[a.entry.kind] - KIND_WEIGHT[b.entry.kind] || a.rank - b.rank).slice(0, limit).map((r) => r.entry);
}
/**
* Bilingual group labels for the fixed result order:
* area (১) → street/para (২) → service (৩).
*/
var KIND_LABELS = {
	area: {
		bn: "এলাকা",
		en: "Area",
		step: "১"
	},
	street: {
		bn: "সড়ক / পাড়া",
		en: "Street / Para",
		step: "২"
	},
	service: {
		bn: "সেবা",
		en: "Service",
		step: "৩"
	}
};
/** Fully client-side fuzzy search over seeded areas + services. No geocoding API. */
function SearchBar({ onSelect, onFilter }) {
	const index = useSearchIndex();
	const { recent, pushRecent } = useRecentSearches();
	const [query, setQuery] = (0, import_react.useState)("");
	const [focused, setFocused] = (0, import_react.useState)(false);
	const blurTimer = (0, import_react.useRef)(null);
	const results = (0, import_react.useMemo)(() => searchEntries(index, query), [index, query]);
	const showRecents = focused && query.trim().length === 0 && recent.length > 0;
	const showResults = focused && results.length > 0;
	function choose(entry) {
		pushRecent(entry.nameBn);
		setQuery(entry.nameBn);
		setFocused(false);
		onSelect(entry);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 rounded-full border border-border bg-card/95 px-4 shadow-lift backdrop-blur",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
					className: "size-5 shrink-0 text-muted-foreground",
					"aria-hidden": true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (e) => setQuery(e.target.value),
					onFocus: () => {
						if (blurTimer.current) clearTimeout(blurTimer.current);
						setFocused(true);
					},
					onBlur: () => {
						blurTimer.current = setTimeout(() => setFocused(false), 120);
					},
					placeholder: "জেলা, এলাকা, থানা…",
					"aria-label": "এলাকা বা সেবা খুঁজুন / Search area or service",
					className: "min-h-14 w-full bg-transparent text-[15px] font-semibold outline-none placeholder:font-normal placeholder:text-muted-foreground"
				}),
				query ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setQuery(""),
					"aria-label": "খোঁজ মুছুন / Clear search",
					className: "grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
				}) : onFilter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: onFilter,
					"aria-label": "ফিল্টার দেখান বা লুকান / Toggle filters",
					className: "grid size-9 shrink-0 place-items-center rounded-full text-foreground hover:bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-5" })
				})
			]
		}), (showResults || showRecents) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-border bg-card shadow-lift",
			children: [showResults && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex flex-wrap items-center gap-1 border-b border-border bg-secondary/60 px-4 py-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "text-[11px] font-bold",
					children: "ক্রম: এলাকা → সড়ক/পাড়া → সেবা"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "en",
					className: "text-[10px] text-muted-foreground",
					children: "Sorted: Area → Street/Para → Service"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", { children: [showRecents && recent.map((term) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onMouseDown: (e) => e.preventDefault(),
				onClick: () => setQuery(term),
				className: "flex min-h-11 w-full items-center gap-2 px-4 py-2 text-left hover:bg-secondary",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
					className: "size-3.5 text-muted-foreground",
					"aria-hidden": true
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "text-sm",
					children: term
				})]
			}) }, term)), showResults && results.map((entry, i) => {
				const isGroupStart = i === 0 || results[i - 1].kind !== entry.kind;
				const group = KIND_LABELS[entry.kind];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [isGroupStart && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-baseline gap-1.5 px-4 pb-1 pt-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "text-[11px] font-bold text-primary",
							children: group.bn
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "text-[10px] uppercase tracking-wider text-muted-foreground",
							children: group.en
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": true,
							className: "ml-auto text-[10px] font-semibold text-muted-foreground",
							children: group.step
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onMouseDown: (e) => e.preventDefault(),
					onClick: () => choose(entry),
					className: "flex min-h-11 w-full items-center gap-3 px-4 py-2 text-left hover:bg-secondary",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
							className: "size-4 shrink-0 text-primary",
							"aria-hidden": true
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block truncate text-sm font-bold",
								children: entry.nameBn
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "ta",
								className: "block truncate text-[11px] text-muted-foreground",
								children: [entry.subtitleBn, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									lang: "en",
									children: [" · ", entry.subtitleEn]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-bold text-muted-foreground",
							children: group.bn
						})
					]
				})] }, entry.id);
			})] })]
		})]
	});
}
/**
* Circular primary action button (reference UI). Label is provided through
* aria-label + title so the control stays icon-only but accessible.
*/
function ReportFAB({ onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		onClick,
		title: "নতুন রিপোর্ট দিন · Add a new report",
		"aria-label": "নতুন রিপোর্ট দিন / Add a new report",
		className: "pointer-events-auto grid size-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift transition-transform duration-200 hover:-translate-y-0.5 active:scale-95",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
			className: "size-7",
			strokeWidth: 2.4,
			"aria-hidden": true
		})
	});
}
/** Categories offered in the demo report form. */
var REPORT_CATEGORIES = [
	"harassment",
	"road_accident",
	"phone_snatching",
	"flood",
	"fire",
	"infrastructure",
	"power_outage",
	"suspicious_activity"
];
var SEVERITIES = [
	{
		value: 1,
		bn: "কম",
		en: "Low"
	},
	{
		value: 3,
		bn: "মাঝারি",
		en: "Medium"
	},
	{
		value: 5,
		bn: "গুরুতর",
		en: "Severe"
	}
];
/**
* Simulated report submission. Nothing leaves the browser: the created
* incident is pushed into session state and rendered on the heatmap.
*/
function ReportModal({ open, onOpenChange, location, areaId, onSubmit, onRequestLocation }) {
	const [category, setCategory] = (0, import_react.useState)("harassment");
	const [severity, setSeverity] = (0, import_react.useState)(3);
	const [anonymous, setAnonymous] = (0, import_react.useState)(true);
	const [locating, setLocating] = (0, import_react.useState)(false);
	const [locationNote, setLocationNote] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (open) setLocationNote(null);
	}, [open]);
	async function useMyLocation() {
		setLocating(true);
		try {
			const { fallback } = await onRequestLocation();
			setLocationNote(fallback ? "fallback" : "exact");
		} finally {
			setLocating(false);
		}
	}
	function submit() {
		onSubmit({
			id: `user-${Date.now()}`,
			category,
			lat: location.lat,
			lng: location.lng,
			severity,
			verified: false,
			timestampISO: (/* @__PURE__ */ new Date()).toISOString(),
			areaId
		});
		onOpenChange(false);
		setCategory("harassment");
		setSeverity(3);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[85vh] overflow-y-auto rounded-3xl sm:max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-xl font-bold",
							children: "রিপোর্ট যুক্ত করুন"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-xs font-medium text-muted-foreground",
							children: "Add a community report"
						})] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-xs",
							children: "এই ডেমোতে রিপোর্ট শুধু আপনার ব্রাউজারে থাকে।"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[10px] text-muted-foreground",
							children: "In this demo, reports stay in your browser only."
						})] })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: useMyLocation,
							disabled: locating,
							className: "flex min-h-11 w-full items-center gap-2 rounded-2xl border border-border bg-surface px-3 text-left disabled:opacity-70",
							children: [locating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
								className: "size-4 shrink-0 animate-spin text-primary",
								"aria-hidden": true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, {
								className: "size-4 shrink-0 text-primary",
								"aria-hidden": true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block text-xs font-bold",
								children: "আমার বর্তমান অবস্থান ব্যবহার করুন"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "block text-[9px] uppercase tracking-wider text-muted-foreground",
								children: "Use my current location"
							})] })]
						}),
						locationNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							role: "status",
							className: cn("rounded-2xl px-3 py-2", locationNote === "fallback" ? "bg-warning-soft text-warning" : "bg-brand-soft text-primary"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block text-xs font-bold",
								children: locationNote === "fallback" ? "অবস্থান পাওয়া যায়নি — ঢাকা কেন্দ্র ব্যবহার করা হচ্ছে।" : "আপনার অবস্থান যুক্ত হয়েছে।"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "block text-[10px] opacity-80",
								children: locationNote === "fallback" ? "Location unavailable — using the central Dhaka default." : "Your current location will be used."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10px] text-muted-foreground tabular-nums",
							children: [
								location.lat.toFixed(4),
								", ",
								location.lng.toFixed(4)
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
						lang: "ta",
						className: "text-xs font-bold",
						children: ["ধরন ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "font-normal text-muted-foreground",
							children: "· Category"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-2 gap-2",
						children: REPORT_CATEGORIES.map((c) => {
							const label = CATEGORY_LABELS[c];
							const active = c === category;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setCategory(c),
								"aria-pressed": active,
								className: cn("min-h-11 rounded-2xl border px-3 py-2 text-left transition-colors", active ? "border-primary bg-brand-soft text-primary" : "border-border bg-surface"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "block text-xs font-bold leading-tight",
									children: label?.bn ?? c
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "block text-[9px] uppercase tracking-wider text-muted-foreground",
									children: label?.en ?? c
								})]
							}, c);
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
						lang: "ta",
						className: "text-xs font-bold",
						children: ["মাত্রা ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "font-normal text-muted-foreground",
							children: "· Severity"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 gap-2",
						children: SEVERITIES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setSeverity(s.value),
							"aria-pressed": s.value === severity,
							className: cn("min-h-11 rounded-2xl border px-3 py-2 transition-colors", s.value === severity ? "border-emergency bg-emergency-soft text-emergency" : "border-border bg-surface"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block text-xs font-bold",
								children: s.bn
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "block text-[9px] uppercase tracking-wider text-muted-foreground",
								children: s.en
							})]
						}, s.value))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex min-h-11 items-center gap-3 rounded-2xl border border-border bg-surface px-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: anonymous,
						onChange: (e) => setAnonymous(e.target.checked),
						className: "size-4 accent-[var(--color-primary)]"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block text-xs font-bold",
						children: "পরিচয় গোপন রাখুন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "block text-[9px] uppercase tracking-wider text-muted-foreground",
						children: "Stay anonymous"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: submit,
					className: "min-h-12 w-full rounded-2xl bg-primary px-4 text-primary-foreground transition-transform active:scale-[0.98]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block text-sm font-bold",
						children: "রিপোর্ট জমা দিন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "block text-[9px] uppercase tracking-wider opacity-80",
						children: "Submit report"
					})]
				})
			]
		})
	});
}
var MOBILE_BREAKPOINT = 768;
function useIsMobile() {
	const [isMobile, setIsMobile] = import_react.useState(void 0);
	import_react.useEffect(() => {
		const mql = window.matchMedia(`(max-width: 767px)`);
		const onChange = () => {
			setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		};
		mql.addEventListener("change", onChange);
		setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
		return () => mql.removeEventListener("change", onChange);
	}, []);
	return !!isMobile;
}
var TREND = {
	improving: {
		Icon: ArrowUpRight,
		bn: "উন্নতি হচ্ছে",
		en: "Improving",
		cls: "text-verified"
	},
	stable: {
		Icon: ArrowRight,
		bn: "স্থিতিশীল",
		en: "Stable",
		cls: "text-muted-foreground"
	},
	worsening: {
		Icon: ArrowDownRight,
		bn: "অবনতি হচ্ছে",
		en: "Worsening",
		cls: "text-emergency"
	}
};
function StatChip({ Icon, bn, en, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3 rounded-2xl border border-border bg-surface px-3 py-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: "size-4.5 text-primary",
				"aria-hidden": true
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "block text-lg font-bold leading-none tabular-nums",
					children: toBnNumber(value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "block truncate text-xs font-semibold leading-tight",
					children: bn
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "en",
					className: "block truncate text-[11px] leading-tight text-muted-foreground",
					children: en
				})
			]
		})]
	});
}
/** Bottom drawer on mobile, side panel on desktop (≥1024px). */
function AreaInfoSheet({ area, open, onOpenChange, onDirections }) {
	const isMobile = useIsMobile();
	if (!area) return null;
	const band = safetyBand(area.safetyScore);
	const trend = TREND[area.trend];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			side: isMobile ? "bottom" : "right",
			className: isMobile ? "flex max-h-[88vh] flex-col gap-0 overflow-y-auto rounded-t-3xl p-0" : "flex h-dvh max-h-dvh w-[26rem] flex-col gap-0 overflow-hidden p-0 sm:max-w-[26rem]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
				className: "shrink-0 gap-1 border-b border-border px-5 pb-4 pt-5 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pr-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-2xl font-bold leading-tight",
							children: area.nameBn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-sm font-medium text-muted-foreground",
							children: area.nameEn
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "pr-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-[13px] leading-snug text-muted-foreground",
							children: "এলাকার নিরাপত্তা স্কোর, ঘটনা ও সেবা কেন্দ্রের তথ্য"
						})
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 pb-6 pt-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4 rounded-3xl border p-4",
						style: {
							borderColor: `${band.color}33`,
							backgroundColor: `${band.color}0f`
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[3.25rem] font-bold leading-none tabular-nums",
									style: { color: band.color },
									children: toBnNumber(area.safetyScore)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									lang: "ta",
									className: "mt-1.5 text-sm font-bold",
									style: { color: band.color },
									children: band.bn
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									lang: "en",
									className: "text-xs text-muted-foreground",
									children: [band.en, " · Safety score"]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `ml-auto flex shrink-0 items-center gap-2 ${trend.cls}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(trend.Icon, {
								className: "size-5",
								"aria-hidden": true
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block text-[13px] font-bold",
								children: trend.bn
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "block text-[11px] opacity-80",
								children: trend.en
							})] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatChip, {
								Icon: ShieldCheck,
								bn: "থানা",
								en: "Police",
								value: area.policeCount
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatChip, {
								Icon: HeartPulse,
								bn: "হাসপাতাল",
								en: "Hospital",
								value: area.hospitalCount
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatChip, {
								Icon: Building2,
								bn: "আশ্রয়",
								en: "Shelter",
								value: area.shelterCount
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatChip, {
								Icon: Users,
								bn: "স্বেচ্ছাসেবক",
								en: "Volunteers",
								value: area.volunteerCount
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "shrink-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								lang: "ta",
								className: "text-[15px] font-bold",
								children: "শীর্ষ রিপোর্ট ধরন"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								lang: "en",
								className: "text-xs text-muted-foreground",
								children: "Top report categories"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3.5 space-y-3",
								children: area.topCategories.map((c) => {
									const label = CATEGORY_LABELS[c.category];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-baseline justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0 truncate",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												lang: "ta",
												className: "text-[13px] font-bold",
												children: label.bn
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												lang: "en",
												className: "ml-1.5 text-xs text-muted-foreground",
												children: label.en
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "shrink-0 text-[13px] font-bold tabular-nums",
											children: [toBnNumber(c.percent), "%"]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1.5 h-2 w-full overflow-hidden rounded-full bg-secondary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full rounded-full transition-[width] duration-500",
											style: {
												width: `${c.percent}%`,
												backgroundColor: band.color
											}
										})
									})] }, c.category);
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "rounded-2xl bg-brand-soft px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "ta",
							className: "block text-[13px] font-semibold text-primary",
							children: [toBnNumber(area.verifiedReports), "টি যাচাইকৃত রিপোর্ট এই এলাকায়"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "en",
							className: "block text-xs text-primary/70",
							children: [area.verifiedReports, " verified community reports"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => onDirections(area.id),
						className: "mt-auto min-h-12 w-full shrink-0 rounded-2xl bg-primary px-4 py-3 text-primary-foreground transition-transform active:scale-[0.98]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-[15px] font-bold",
							children: "নিরাপদ পথ দেখুন"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-xs opacity-80",
							children: "Compare safer routes"
						})]
					})
				]
			})]
		})
	});
}
function MapFallback() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "absolute inset-0 grid place-items-center bg-secondary",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex flex-col items-center gap-2 text-muted-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
					className: "size-6 animate-spin",
					"aria-hidden": true
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "text-sm font-bold",
					children: "মানচিত্র লোড হচ্ছে…"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "en",
					className: "text-[10px] uppercase tracking-wider",
					children: "Loading map"
				})
			]
		})
	});
}
function SafetyMapPage() {
	const { layerId, setLayerId, layer, timeWindow, setTimeWindow, addIncident } = useSafetyLayer();
	const router = useRouter();
	const mapRef = (0, import_react.useRef)(null);
	const [selectedAreaId, setSelectedAreaId] = (0, import_react.useState)(null);
	const [sheetOpen, setSheetOpen] = (0, import_react.useState)(false);
	const [reportOpen, setReportOpen] = (0, import_react.useState)(false);
	const [routeSet, setRouteSet] = (0, import_react.useState)(null);
	/** Destination that has no route pair at all — drives the empty state. */
	const [routeEmptyFor, setRouteEmptyFor] = (0, import_react.useState)(null);
	const [selectedRouteId, setSelectedRouteId] = (0, import_react.useState)("safest");
	const [userLocation, setUserLocation] = (0, import_react.useState)(null);
	const [, setLatestReport] = (0, import_react.useState)(null);
	const [advisory, setAdvisory] = (0, import_react.useState)(null);
	/** Single menubar panel holding every map control. */
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	/** Which heat surfaces the map paints — controlled from the legend. */
	const [heatMode, setHeatMode] = (0, import_react.useState)("both");
	/** Heat opacity multiplier (0–1) so users can keep polygons/streets legible. */
	const [heatOpacity, setHeatOpacity] = (0, import_react.useState)(1);
	/** How visible the always-on all-areas overlay stays under category layers. */
	const [areaOpacity, setAreaOpacity] = (0, import_react.useState)(1);
	const selectedArea = (0, import_react.useMemo)(() => AREAS.find((a) => a.id === selectedAreaId) ?? null, [selectedAreaId]);
	/** Transient search highlight; cleared automatically after the pulse. */
	const [, setHighlight] = (0, import_react.useState)(null);
	const pulseTimer = (0, import_react.useRef)(null);
	/** Triggers a ~1.8s highlight pulse, replacing any pulse already running. */
	const pulse = (0, import_react.useCallback)((target) => {
		if (pulseTimer.current) clearTimeout(pulseTimer.current);
		setHighlight({
			id: Date.now(),
			...target
		});
		pulseTimer.current = setTimeout(() => setHighlight(null), 1800);
	}, []);
	(0, import_react.useEffect)(() => () => {
		if (pulseTimer.current) clearTimeout(pulseTimer.current);
	}, []);
	const flyTo = (0, import_react.useCallback)((lng, lat, zoom = 12.5) => {
		mapRef.current?.flyTo({
			center: [lng, lat],
			zoom,
			duration: 1200,
			essential: true
		});
	}, []);
	/** District the camera is currently framing. Defaults to Dhaka (seeded). */
	const [districtId, setDistrictId] = (0, import_react.useState)(DISTRICTS[0].id);
	const district = (0, import_react.useMemo)(() => DISTRICTS.find((d) => d.id === districtId) ?? DISTRICTS[0], [districtId]);
	/** False for districts with no seeded street/para units → no micro heat. */
	const districtCovered = hasMicroCoverage(district.id);
	/**
	* Moves the camera to a district and tells the user, once, when street-level
	* heat is unavailable there (the ambient surface simply has no points).
	*/
	const handleSelectDistrict = (0, import_react.useCallback)((next) => {
		setDistrictId(next.id);
		setSheetOpen(false);
		flyTo(next.center[0], next.center[1], next.zoom);
		pulse({
			lng: next.center[0],
			lat: next.center[1],
			areaId: null
		});
		setAdvisory(hasMicroCoverage(next.id) ? {
			id: Date.now(),
			tone: "success",
			bn: `${next.nameBn} — এলাকা ও মাইক্রো তাপ দেখানো হচ্ছে।`,
			en: `${next.nameEn} — area and micro heat available.`
		} : {
			id: Date.now(),
			tone: "caution",
			bn: `${next.nameBn}-এ এখনো সড়ক/পাড়া পর্যায়ের তাপ ডেটা নেই।`,
			en: `No street/para level heat data yet for ${next.nameEn}.`
		});
	}, [flyTo, pulse]);
	const handleSearchSelect = (0, import_react.useCallback)((entry) => {
		flyTo(entry.lng, entry.lat, entry.kind === "area" ? 12.5 : 14);
		if (entry.areaId) {
			setSelectedAreaId(entry.areaId);
			setSheetOpen(true);
		}
		pulse({
			lng: entry.lng,
			lat: entry.lat,
			areaId: entry.areaId ?? null
		});
	}, [flyTo, pulse]);
	const handleDirections = (0, import_react.useCallback)((areaId) => {
		const area = AREAS.find((a) => a.id === areaId) ?? null;
		const seeded = DEMO_ROUTES.find((r) => r.destinationId === areaId) ?? null;
		const originId = nearestAreaId(areaId);
		const set = seeded ?? (originId ? buildRouteSet(originId, areaId) : null);
		setSheetOpen(false);
		if (!set) {
			setRouteSet(null);
			setRouteEmptyFor(area ? {
				bn: area.nameBn,
				en: area.nameEn
			} : {
				bn: "এই এলাকা",
				en: "this area"
			});
			return;
		}
		setRouteEmptyFor(null);
		setRouteSet(set);
		setSelectedRouteId("safest");
		const first = set.routes[0]?.path[0];
		if (first) flyTo(first[0], first[1], 12.5);
	}, [flyTo]);
	const closeRoutes = (0, import_react.useCallback)(() => {
		setRouteSet(null);
		setRouteEmptyFor(null);
	}, []);
	/**
	* Resolves the browser location, falling back to central Dhaka when the
	* permission is denied, unavailable, or times out. Never rejects.
	*/
	const requestLocation = (0, import_react.useCallback)(() => new Promise((resolve) => {
		const fallback = {
			lng: DHAKA_FALLBACK.lng,
			lat: DHAKA_FALLBACK.lat,
			fallback: true
		};
		if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
			resolve(fallback);
			return;
		}
		navigator.geolocation.getCurrentPosition((pos) => resolve({
			lng: pos.coords.longitude,
			lat: pos.coords.latitude,
			fallback: false
		}), () => resolve(fallback), { timeout: 6e3 });
	}), []);
	/** Uses the browser location when granted; falls back to central Dhaka. */
	const locateMe = (0, import_react.useCallback)(async () => {
		const { lng, lat, fallback } = await requestLocation();
		setUserLocation({
			lng,
			lat
		});
		flyTo(lng, lat, 13.5);
		if (fallback) setAdvisory({
			id: Date.now(),
			tone: "caution",
			bn: "অবস্থান পাওয়া যায়নি — ঢাকা কেন্দ্র দেখানো হচ্ছে।",
			en: "Location unavailable — showing central Dhaka instead."
		});
	}, [flyTo, requestLocation]);
	/** Called from the report modal's "use my location" control. */
	const handleReportLocation = (0, import_react.useCallback)(async () => {
		const result = await requestLocation();
		setUserLocation({
			lng: result.lng,
			lat: result.lat
		});
		return result;
	}, [requestLocation]);
	const handleReportSubmit = (0, import_react.useCallback)((incident) => {
		addIncident(incident);
		setLatestReport(incident);
		setAdvisory({
			id: Date.now(),
			tone: "success",
			bn: "ধন্যবাদ! আপনার রিপোর্ট মানচিত্রে যুক্ত হয়েছে।",
			en: "Thank you — your report is now on the map."
		});
	}, [addIncident]);
	const activeWindow = (0, import_react.useMemo)(() => TIME_WINDOWS.find((t) => t.id === timeWindow), [timeWindow]);
	const reportLocation = userLocation ?? DHAKA_FALLBACK;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative h-dvh w-full overflow-hidden bg-secondary",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "sr-only",
				children: "কমিউনিটি নিরাপত্তা মানচিত্র · Community Safety Intelligence Map"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClientOnly, { fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapFallback, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 top-0 z-30 p-3 sm:p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pointer-events-auto mx-auto w-full max-w-md space-y-2.5 lg:mx-0 lg:w-[23rem] lg:max-w-none",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => router.history.back(),
									"aria-label": "পেছনে যান / Go back",
									className: "grid size-11 shrink-0 place-items-center rounded-full border border-border bg-card/95 text-foreground shadow-lift backdrop-blur transition-transform active:scale-95",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBar, { onSelect: handleSearchSelect }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => setMenuOpen((v) => !v),
									"aria-expanded": menuOpen,
									"aria-label": "মানচিত্র নিয়ন্ত্রণ / Map controls",
									className: `grid size-11 shrink-0 place-items-center rounded-full border shadow-lift backdrop-blur transition-transform active:scale-95 ${menuOpen ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card/95 text-foreground"}`,
									children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-5" })
								})
							]
						}),
						!menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-baseline gap-1 rounded-full border border-border bg-card/95 px-2.5 py-1 shadow-card backdrop-blur",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										className: "text-[12px] font-bold leading-none",
										children: layer.bn
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "en",
										className: "text-[10px] leading-none text-muted-foreground",
										children: layer.en
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-baseline gap-1 rounded-full border border-border bg-card/95 px-2.5 py-1 shadow-card backdrop-blur",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										className: "text-[12px] font-bold leading-none",
										children: activeWindow?.bn
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "en",
										className: "text-[10px] leading-none text-muted-foreground",
										children: activeWindow?.en
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex items-baseline gap-1 rounded-full border border-border bg-card/95 px-2.5 py-1 shadow-card backdrop-blur",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										className: "text-[12px] font-bold leading-none",
										children: district.nameBn
									})
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapMenu, {
							open: menuOpen,
							onClose: () => setMenuOpen(false),
							districtId,
							onDistrictChange: handleSelectDistrict,
							districtCovered,
							districtName: {
								bn: district.nameBn,
								en: district.nameEn
							},
							layerId,
							onLayerChange: setLayerId,
							timeWindow,
							onTimeWindowChange: setTimeWindow,
							heatMode,
							onHeatModeChange: setHeatMode,
							heatOpacity,
							onHeatOpacityChange: setHeatOpacity,
							areaOpacity,
							onAreaOpacityChange: setAreaOpacity
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 flex justify-center px-3 sm:px-4 lg:bottom-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-auto w-full max-w-md",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdvisoryToast, {
						advisory,
						onDismiss: () => setAdvisory(null)
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute right-3 top-1/2 z-20 flex -translate-y-1/2 flex-col items-end gap-3 sm:right-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapControls, {
					onZoomIn: () => mapRef.current?.zoomIn({ duration: 300 }),
					onZoomOut: () => mapRef.current?.zoomOut({ duration: 300 }),
					onLocate: locateMe
				})
			}),
			!menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-3 z-30 sm:right-4 lg:bottom-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportFAB, { onClick: () => setReportOpen(true) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-x-0 bottom-0 z-20 flex max-h-[calc(100dvh-10.5rem)] flex-col justify-end gap-2.5 p-3 pb-[calc(5.5rem+env(safe-area-inset-bottom))] pr-24 sm:p-4 sm:pb-[calc(5.5rem+env(safe-area-inset-bottom))] sm:pr-24 lg:right-auto lg:w-[23rem] lg:pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pointer-events-auto mx-auto w-full max-w-md overflow-y-auto lg:mx-0 lg:max-w-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouteComparisonPanel, {
						routeSet,
						emptyFor: routeEmptyFor,
						selectedRouteId,
						onSelectRoute: setSelectedRouteId,
						onClose: closeRoutes
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TemperatureScale, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaInfoSheet, {
				area: selectedArea,
				open: sheetOpen,
				onOpenChange: setSheetOpen,
				onDirections: handleDirections
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportModal, {
				open: reportOpen,
				onOpenChange: setReportOpen,
				location: reportLocation,
				areaId: selectedAreaId ?? "dhaka-motijheel",
				onSubmit: handleReportSubmit,
				onRequestLocation: handleReportLocation
			})
		]
	});
}
export { SafetyMapPage as component };
