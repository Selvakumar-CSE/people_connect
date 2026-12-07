import { o as __toESM } from "../_runtime.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as Search, Ft as BadgeCheck, K as LoaderCircle, l as TriangleAlert, t as X, y as ShieldAlert } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { E as supabase, b as useAuth, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { t as toBnNumber } from "./bn-RD69e3AN.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/vehicle-CcsijqDW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BN_DIGITS = {
	"௦": "0",
	"௧": "1",
	"௨": "2",
	"௩": "3",
	"௪": "4",
	"௫": "5",
	"௬": "6",
	"௭": "7",
	"௮": "8",
	"௯": "9"
};
/**
* Normalises a plate so Bangla/English digits, dashes, and spacing all match:
* "ঢাকা মেট্রো-গ ১১-২৩৪৫" → "ঢাকামেট্রোগ112345".
*/
function normalizePlate(input) {
	return input.trim().replace(/[௦-௯]/g, (d) => BN_DIGITS[d] ?? d).replace(/[\s\-–—_.]/g, "").toLowerCase();
}
var DEMO_VEHICLES = [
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
		reports: [{
			id: "d1",
			kind: "reckless",
			noteBn: "বেপরোয়া চালনার অভিযোগ",
			noteEn: "Reckless driving report",
			createdAtISO: "2026-04-10T09:00:00Z",
			verified: true
		}, {
			id: "d2",
			kind: "other",
			noteBn: "মালিকানা হস্তান্তর",
			noteEn: "Ownership transfer",
			createdAtISO: "2026-01-02T09:00:00Z",
			verified: true
		}]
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
		reports: [{
			id: "d3",
			kind: "harassment",
			noteBn: "অতিরিক্ত ভাড়া ও দুর্ব্যবহার",
			noteEn: "Overcharging and misbehaviour",
			createdAtISO: "2026-06-21T14:30:00Z",
			verified: false
		}]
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
		reports: [{
			id: "d4",
			kind: "fake_plate",
			noteBn: "ভুয়া নম্বরপ্লেট সন্দেহ",
			noteEn: "Suspected fake plate",
			createdAtISO: "2026-05-02T08:10:00Z",
			verified: true
		}]
	}
];
function findDemoVehicle(query) {
	const q = normalizePlate(query);
	if (!q) return null;
	return DEMO_VEHICLES.find((v) => normalizePlate(v.plate) === q) ?? null;
}
var REPORT_KINDS = [
	{
		value: "reckless",
		bn: "বেপরোয়া চালনা",
		en: "Reckless driving"
	},
	{
		value: "harassment",
		bn: "হয়রানি / অতিরিক্ত ভাড়া",
		en: "Harassment / overcharging"
	},
	{
		value: "fake_plate",
		bn: "ভুয়া নম্বরপ্লেট",
		en: "Fake plate"
	},
	{
		value: "accident",
		bn: "দুর্ঘটনা",
		en: "Accident"
	},
	{
		value: "other",
		bn: "অন্যান্য",
		en: "Other"
	}
];
function mapRow(row, reports) {
	return {
		plate: row.plate,
		registered: row.registered ?? false,
		ownerVerified: row.owner_verified ?? false,
		typeBn: row.type_bn ?? "অজানা",
		typeEn: row.type_en ?? "Unknown",
		modelBn: row.model_bn ?? "—",
		modelEn: row.model_en ?? "—",
		registrationExpiry: row.registration_expiry ?? "—",
		fitnessValid: row.fitness_valid ?? false,
		taxTokenValid: row.tax_token_valid ?? false,
		reports: reports.map((r) => ({
			id: r.id,
			kind: r.kind ?? "other",
			noteBn: r.note_bn ?? "",
			noteEn: r.note_en ?? "",
			verified: r.verified ?? false,
			createdAtISO: r.created_at
		}))
	};
}
/**
* Once the optional live tables are proven missing we stop calling them, so the
* demo does not spam 404s on every keystroke.
*/
var liveRegistryAvailable = null;
function markLiveUnavailable(error) {
	const code = error?.code;
	if (code === "PGRST205" || code === "42P01") liveRegistryAvailable = false;
}
function isLiveRegistryKnownUnavailable() {
	return liveRegistryAvailable === false;
}
/** Reports filed during this session while the live tables are unavailable. */
var demoSessionReports = /* @__PURE__ */ new Map();
function withSessionReports(vehicle) {
	const extra = demoSessionReports.get(normalizePlate(vehicle.plate));
	if (!extra?.length) return vehicle;
	return {
		...vehicle,
		reports: [...extra, ...vehicle.reports]
	};
}
/**
* Looks the plate up in Supabase first; if the optional `vehicles` table is not
* provisioned (or the request fails) the seeded demo registry answers instead,
* so the page always stays usable as a demo.
*/
async function lookupVehicle(query) {
	const normalized = normalizePlate(query);
	if (!normalized) return {
		vehicle: null,
		source: "demo"
	};
	const demoAnswer = (reason) => {
		const demo = findDemoVehicle(query);
		return {
			vehicle: demo ? withSessionReports(demo) : null,
			source: "demo",
			fallbackReason: reason
		};
	};
	if (liveRegistryAvailable === false) return demoAnswer("live_registry_unavailable");
	try {
		const { data, error } = await supabase.from("vehicles").select("plate, registered, owner_verified, type_bn, type_en, model_bn, model_en, registration_expiry, fitness_valid, tax_token_valid, plate_normalized").eq("plate_normalized", normalized).maybeSingle();
		if (error) throw error;
		liveRegistryAvailable = true;
		if (data) {
			const { data: reports } = await supabase.from("vehicle_reports").select("id, kind, note_bn, note_en, verified, created_at").eq("plate_normalized", normalized).order("created_at", { ascending: false }).limit(30);
			return {
				vehicle: mapRow(data, reports ?? []),
				source: "live"
			};
		}
		const demo = findDemoVehicle(query);
		return demo ? {
			vehicle: withSessionReports(demo),
			source: "demo",
			fallbackReason: "not_in_live_registry"
		} : {
			vehicle: null,
			source: "live"
		};
	} catch (error) {
		markLiveUnavailable(error);
		return demoAnswer("live_registry_unavailable");
	}
}
/**
* Files a public safety report. Writes to Supabase when the tables exist;
* otherwise the report is kept for this session so the demo flow still works.
*/
async function submitVehicleReport(input, userId) {
	const normalized = normalizePlate(input.plate);
	const keepLocally = () => {
		const list = demoSessionReports.get(normalized) ?? [];
		list.unshift({
			id: `session-${Date.now()}`,
			kind: input.kind,
			noteBn: input.noteBn.trim(),
			noteEn: input.noteEn?.trim() || "Submitted in demo mode",
			createdAtISO: (/* @__PURE__ */ new Date()).toISOString(),
			verified: false
		});
		demoSessionReports.set(normalized, list);
		return { stored: "demo" };
	};
	if (liveRegistryAvailable === false || !userId) return keepLocally();
	const { error } = await supabase.from("vehicle_reports").insert({
		plate: input.plate.trim(),
		plate_normalized: normalized,
		kind: input.kind,
		note_bn: input.noteBn.trim(),
		note_en: input.noteEn?.trim() || null,
		user_id: userId
	});
	if (error) {
		markLiveUnavailable(error);
		if (isLiveRegistryKnownUnavailable()) return keepLocally();
		throw error;
	}
	return { stored: "live" };
}
/** Plate suggestions for the search field (demo registry + live prefix match). */
async function suggestPlates(query) {
	const q = normalizePlate(query);
	const local = DEMO_VEHICLES.map((v) => v.plate).filter((p) => q ? normalizePlate(p).includes(q) : true);
	if (!q || liveRegistryAvailable === false) return local.slice(0, 5);
	try {
		const { data, error } = await supabase.from("vehicles").select("plate, plate_normalized").ilike("plate_normalized", `%${q}%`).limit(5);
		if (error) throw error;
		const live = (data ?? []).map((r) => r.plate);
		return Array.from(/* @__PURE__ */ new Set([...live, ...local])).slice(0, 6);
	} catch (error) {
		markLiveUnavailable(error);
		return local.slice(0, 5);
	}
}
var DEFAULT_PLATE = "ঢাকা মেট্রো-গ ১১-২৩৪৫";
function formatDate(iso) {
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return "—";
	return toBnNumber(d.toLocaleDateString("en-GB", {
		day: "numeric",
		month: "short"
	}));
}
var KIND_LABEL = Object.fromEntries(REPORT_KINDS.map((k) => [k.value, {
	bn: k.bn,
	en: k.en
}]));
function Vehicle() {
	const { user } = useAuth();
	const queryClient = useQueryClient();
	const [input, setInput] = (0, import_react.useState)(DEFAULT_PLATE);
	const [plate, setPlate] = (0, import_react.useState)(DEFAULT_PLATE);
	const [reportOpen, setReportOpen] = (0, import_react.useState)(false);
	const lookup = useQuery({
		queryKey: ["vehicle", plate],
		queryFn: () => lookupVehicle(plate),
		enabled: plate.trim().length > 0
	});
	const suggestions = useQuery({
		queryKey: ["vehicle-suggest", input],
		queryFn: () => suggestPlates(input)
	});
	const vehicle = lookup.data?.vehicle ?? null;
	const source = lookup.data?.source;
	function onSubmit(e) {
		e.preventDefault();
		setPlate(input.trim());
	}
	const showSuggestions = input.trim() !== plate.trim() && (suggestions.data?.length ?? 0) > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "যানবাহন যাচাই",
			en: "Verify Vehicle"
		},
		showSearch: false,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit,
				className: "rounded-[2rem] border border-border bg-card p-6 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						lang: "ta",
						className: "text-lg font-bold",
						children: "গাড়ির নম্বর লিখুন"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
						children: "Enter vehicle number"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 flex items-center gap-3 rounded-2xl border-2 border-border bg-surface px-4 py-4 focus-within:border-primary",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-5 shrink-0 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								lang: "ta",
								value: input,
								onChange: (e) => setInput(e.target.value),
								placeholder: "ঢাকা মেট্রো-গ ১১-২৩৪৫",
								"aria-label": "গাড়ির নম্বর / Vehicle number",
								className: "min-w-0 flex-1 bg-transparent text-lg font-semibold outline-none"
							}),
							input ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setInput(""),
								"aria-label": "মুছুন / Clear",
								className: "grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							}) : null
						]
					}),
					showSuggestions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-2 space-y-1",
						children: suggestions.data.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setInput(s);
								setPlate(s);
							},
							lang: "ta",
							className: "w-full rounded-xl bg-surface px-4 py-2 text-left text-sm font-semibold hover:bg-secondary",
							children: s
						}) }, s))
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: !input.trim() || lookup.isFetching,
						className: "mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 text-primary-foreground transition-transform hover:scale-[1.01] active:scale-95 disabled:opacity-60",
						children: [lookup.isFetching ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-base font-bold",
							children: "যাচাই করুন"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[10px] uppercase tracking-[0.16em] opacity-80",
							children: "Verify now"
						})] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 rounded-[2rem] border border-dashed border-border bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							lang: "ta",
							className: "text-sm font-bold",
							children: "ডেমো নম্বরসমূহ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "text-[9px] uppercase tracking-wider text-muted-foreground",
							children: "Demo plates — tap to verify"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: `shrink-0 rounded-full px-3 py-1 text-[9px] font-bold uppercase tracking-wider ${source === "live" ? "bg-verified-soft text-verified" : "bg-warning-soft text-warning"}`,
							children: source === "live" ? "Live data" : "Demo mode"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: DEMO_VEHICLES.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								setInput(v.plate);
								setPlate(v.plate);
							},
							lang: "ta",
							className: `rounded-full border px-3 py-2 text-xs font-bold transition-colors ${v.plate === plate ? "border-primary bg-brand-soft text-primary" : "border-border bg-card hover:border-primary/50"}`,
							children: v.plate
						}, v.plate))
					}),
					source !== "live" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-[11px] font-semibold text-muted-foreground",
							children: "লাইভ রেজিস্ট্রি চালু নেই — বীজ করা ডেমো তথ্য দেখানো হচ্ছে।"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[9px] uppercase tracking-wider text-muted-foreground/70",
							children: "Live registry not provisioned — showing seeded demo records"
						})]
					}) : null
				]
			}),
			lookup.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid place-items-center rounded-[2rem] border border-border bg-card p-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-6 animate-spin text-muted-foreground" })
			}) : null,
			!lookup.isLoading && !vehicle && plate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 rounded-[2rem] border border-dashed border-border bg-card p-6 text-center shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "mx-auto size-6 text-muted-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						lang: "ta",
						className: "mt-2 text-base font-bold",
						children: "এই নম্বরের কোনো তথ্য পাওয়া যায়নি"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-[10px] uppercase tracking-wider text-muted-foreground",
						children: "No record found for this plate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setReportOpen(true),
						className: "mt-4 rounded-2xl border-2 border-border px-5 py-3 text-sm font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "রিপোর্ট করুন"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "ml-2 text-[10px] uppercase tracking-wider text-muted-foreground",
							children: "Report"
						})]
					})
				]
			}) : null,
			vehicle ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 rounded-[2rem] border border-border bg-card p-6 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								lang: "ta",
								className: "truncate text-lg font-bold",
								children: vehicle.plate
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								lang: "en",
								className: "text-[10px] uppercase tracking-wider text-muted-foreground",
								children: [
									vehicle.typeEn,
									" · ",
									vehicle.modelEn
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold ${vehicle.registered ? "bg-verified-soft text-verified" : "bg-emergency-soft text-emergency"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: vehicle.registered ? "নিবন্ধিত" : "অনিবন্ধিত"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-5 grid grid-cols-2 gap-3",
						children: [
							{
								bn: "নিবন্ধন",
								en: "Registration",
								v: vehicle.registered ? `সক্রিয় · ${toBnNumber(vehicle.registrationExpiry)}` : "মেয়াদোত্তীর্ণ"
							},
							{
								bn: "ফিটনেস",
								en: "Fitness",
								v: vehicle.fitnessValid ? "বৈধ" : "অবৈধ"
							},
							{
								bn: "মালিক যাচাই",
								en: "Owner verified",
								v: vehicle.ownerVerified ? "হ্যাঁ" : "না"
							},
							{
								bn: "জননিরাপত্তা রিপোর্ট",
								en: "Safety reports",
								v: `${toBnNumber(vehicle.reports.length)}টি`
							}
						].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-surface px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block text-[11px] font-semibold text-muted-foreground",
								children: d.bn
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "block text-[9px] uppercase tracking-wider text-muted-foreground/70",
								children: d.en
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								lang: "ta",
								className: "mt-1 text-sm font-bold",
								children: d.v
							})]
						}, d.en))
					}),
					vehicle.reports.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex items-start gap-3 rounded-2xl bg-warning-soft px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-warning" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "ta",
								className: "block text-xs font-bold text-warning",
								children: [toBnNumber(vehicle.reports.length), "টি জননিরাপত্তা রিপোর্ট রয়েছে"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "en",
								className: "block text-[10px] uppercase tracking-wider text-warning/80",
								children: [vehicle.reports.length, " public safety reports on record"]
							})]
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							lang: "ta",
							className: "text-sm font-bold",
							children: "ইতিহাস"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "text-[9px] uppercase tracking-wider text-muted-foreground",
							children: source === "live" ? "Live registry" : "Demo registry"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-3 space-y-3",
						children: vehicle.reports.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl bg-surface px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block text-sm font-semibold",
								children: "কোনো রিপোর্ট নেই"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
								children: "No reports yet"
							})]
						}) : vehicle.reports.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-surface px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "block truncate text-sm font-semibold",
									children: h.noteBn || KIND_LABEL[h.kind]?.bn
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "block truncate text-[10px] uppercase tracking-wider text-muted-foreground",
									children: h.noteEn || KIND_LABEL[h.kind]?.en
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "shrink-0 text-[11px] text-muted-foreground",
								children: formatDate(h.createdAtISO)
							})]
						}, h.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setReportOpen(true),
						className: "mt-5 w-full rounded-2xl border-2 border-border px-6 py-3.5 transition-colors hover:border-emergency hover:text-emergency",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-sm font-bold",
							children: "এই গাড়ির বিরুদ্ধে রিপোর্ট করুন"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
							children: "File a public safety report"
						})]
					})
				]
			}) : null,
			reportOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReportDialog, {
				plate: vehicle?.plate ?? plate,
				userId: user?.id ?? null,
				onClose: () => setReportOpen(false),
				onDone: () => {
					setReportOpen(false);
					queryClient.invalidateQueries({ queryKey: ["vehicle", plate] });
				}
			}) : null
		]
	});
}
function ReportDialog({ plate, userId, onClose, onDone }) {
	const [kind, setKind] = (0, import_react.useState)("reckless");
	const [note, setNote] = (0, import_react.useState)("");
	const mutation = useMutation({
		mutationFn: () => submitVehicleReport({
			plate,
			kind,
			noteBn: note
		}, userId),
		onSuccess: (result) => {
			toast.success("রিপোর্ট জমা হয়েছে", { description: result.stored === "live" ? "Report submitted" : "Saved in demo mode (this session)" });
			onDone();
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 grid place-items-end bg-foreground/40 p-0 backdrop-blur-sm sm:place-items-center sm:p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-t-[2rem] border border-border bg-card p-6 shadow-lift sm:rounded-[2rem]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							lang: "ta",
							className: "text-base font-bold",
							children: "রিপোর্ট করুন"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							lang: "en",
							className: "truncate text-[10px] uppercase tracking-wider text-muted-foreground",
							children: ["Report · ", plate]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						"aria-label": "বন্ধ করুন / Close",
						className: "grid size-9 place-items-center rounded-full hover:bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: REPORT_KINDS.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setKind(k.value),
						"aria-pressed": kind === k.value,
						className: `rounded-full border px-3 py-2 text-xs font-bold transition-colors ${kind === k.value ? "border-primary bg-brand-soft text-primary" : "border-border bg-surface"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: k.bn
						})
					}, k.value))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					lang: "ta",
					value: note,
					onChange: (e) => setNote(e.target.value),
					rows: 4,
					placeholder: "কী ঘটেছে সংক্ষেপে লিখুন…",
					"aria-label": "বিবরণ / Description",
					className: "mt-4 w-full rounded-2xl border-2 border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
				}),
				!userId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 rounded-2xl bg-warning-soft px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block text-xs font-bold text-warning",
						children: "সাইন ইন ছাড়া রিপোর্টটি শুধু এই সেশনে ডেমো হিসেবে থাকবে"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "block text-[10px] uppercase tracking-wider text-warning/80",
						children: "Not signed in — the report is kept as a demo for this session"
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => mutation.mutate(),
					disabled: note.trim().length < 3 || mutation.isPending,
					className: "mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-emergency px-6 py-3.5 text-emergency-foreground disabled:opacity-60",
					children: [mutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block text-sm font-bold",
						children: "জমা দিন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "block text-[10px] uppercase tracking-[0.16em] opacity-80",
						children: "Submit report"
					})] })]
				})
			]
		})
	});
}
export { Vehicle as component };
