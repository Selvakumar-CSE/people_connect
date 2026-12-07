import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as Navigation, K as LoaderCircle, O as Radio, V as MapPin, ht as Droplet, j as Phone, n as WifiOff, r as Users, t as X, v as ShieldCheck, y as ShieldAlert } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell, v as relativeTime, y as toBnNumber } from "./AppShell-BKkdJa6K.mjs";
import { E as supabase, b as useAuth } from "./router-DOWvWpxr.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { a as DialogTitle, n as DialogContent, t as Dialog } from "./dialog-B3Z7FRbM.mjs";
import { n as AreaScopeSheet, r as useAreaScope } from "./useAreaScope-CZux9Wh8.mjs";
import { i as scopeLabel } from "./bd-areas-BrDbCfc9.mjs";
// node_modules/.nitro/vite/services/ssr/assets/emergency-CV-wnUG8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EMERGENCY_DEMO_EVENT = "protidhwani:demo-emergency";
var STORE_KEY = "protidhwani:emergency-demo";
var DEMO_RESPONDERS = [
	{
		id: "office-112",
		bn: "112 தமிழ்நாடு அவசர சேவை",
		en: "112 Tamil Nadu Emergency",
		type: "office"
	},
	{
		id: "office-police",
		bn: "காவல் கட்டுப்பாட்டு அறை",
		en: "Police control room",
		type: "office"
	},
	{
		id: "office-ambulance",
		bn: "அம்புலன்ஸ் உதவி",
		en: "Ambulance desk",
		type: "office"
	},
	{
		id: "vol-ward",
		bn: "வார்டு தன்னார்வக்குழு",
		en: "Ward volunteer team",
		type: "volunteer"
	},
	{
		id: "vol-blood",
		bn: "இரத்ததான நெட்வொர்க்",
		en: "Blood donor network",
		type: "volunteer"
	}
];
function demoResponderPool(kind) {
	if (kind === "blood") return DEMO_RESPONDERS.filter((r) => r.id !== "office-police");
	return DEMO_RESPONDERS.filter((r) => r.id !== "vol-blood");
}
function minutesAgo(m) {
	return (/* @__PURE__ */ new Date(Date.now() - m * 6e4)).toISOString();
}
function seed() {
	return [{
		id: "demo-alert-blood-1",
		user_id: "demo-rumana",
		author: {
			bn: "রুমানা হক",
			en: "Rumana Haque"
		},
		kind: "blood",
		status: "responding",
		message: "சென்னை அரசு மருத்துவமனைக்கு அவசரமாக O− ரத்தம் தேவை · Urgent O− blood needed",
		contact_phone: "98765-43210",
		district: "Chennai",
		upazila: "T. Nagar",
		union_name: "Pondy Bazaar",
		lat: 13.0418,
		lng: 80.2341,
		accuracy_m: 22,
		blood_group: "O−",
		units_needed: 2,
		hospital: "சென்னை அரசு மருத்துவமனை · Government General Hospital Chennai",
		responders: 4,
		created_at: minutesAgo(12),
		updated_at: minutesAgo(3),
		resolved_at: null,
		is_demo: true
	}, {
		id: "demo-alert-sos-1",
		user_id: "demo-tanvir",
		author: {
			bn: "தன்வீர் அஹமது",
			en: "Tanvir Ahmed"
		},
		kind: "sos",
		status: "active",
		message: "அயனாவரம் பகுதியில் மடக்கி கைப்பற்ற முயற்சி · Snatching attempt at Ayanavaram",
		contact_phone: "98765-43211",
		district: "Chennai",
		upazila: "Ayanavaram",
		union_name: "Ayanavaram",
		lat: 13.0947,
		lng: 80.2303,
		accuracy_m: 35,
		blood_group: null,
		units_needed: null,
		hospital: null,
		responders: 7,
		created_at: minutesAgo(41),
		updated_at: minutesAgo(30),
		resolved_at: null,
		is_demo: true
	}];
}
function read() {
	if (typeof window === "undefined") return {
		alerts: seed(),
		seeded: true
	};
	try {
		const raw = window.localStorage.getItem(STORE_KEY);
		if (raw) return JSON.parse(raw);
	} catch {}
	const fresh = {
		alerts: seed(),
		seeded: true
	};
	write(fresh);
	return fresh;
}
function write(state) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
	window.dispatchEvent(new CustomEvent(EMERGENCY_DEMO_EVENT));
}
function isDemoAlert(id) {
	return id.startsWith("demo-alert-");
}
function demoListAlerts() {
	return read().alerts.slice().sort((a, b) => b.created_at.localeCompare(a.created_at));
}
function demoCreateAlert(input) {
	const state = read();
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const alert = {
		...input,
		id: `demo-alert-${crypto.randomUUID()}`,
		status: "active",
		responders: 0,
		created_at: now,
		updated_at: now,
		resolved_at: null,
		is_demo: true
	};
	write({
		...state,
		alerts: [alert, ...state.alerts]
	});
	return alert;
}
function demoUpdateAlert(id, patch) {
	const state = read();
	let next = null;
	const alerts = state.alerts.map((a) => {
		if (a.id !== id) return a;
		next = {
			...a,
			...patch,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		};
		return next;
	});
	if (next) write({
		...state,
		alerts
	});
	return next;
}
function demoAddResponder(id) {
	const current = read().alerts.find((a) => a.id === id);
	if (!current) return null;
	return demoUpdateAlert(id, {
		responders: current.responders + 1,
		status: current.status === "active" ? "responding" : current.status
	});
}
function subscribeDemoEmergency(cb) {
	if (typeof window === "undefined") return () => {};
	const handler = () => cb();
	window.addEventListener(EMERGENCY_DEMO_EVENT, handler);
	window.addEventListener("storage", handler);
	return () => {
		window.removeEventListener(EMERGENCY_DEMO_EVENT, handler);
		window.removeEventListener("storage", handler);
	};
}
var BLOOD_GROUPS = [
	"A+",
	"A−",
	"B+",
	"B−",
	"AB+",
	"AB−",
	"O+",
	"O−"
];
var KIND_LABELS = {
	sos: {
		bn: "এসওএস",
		en: "SOS",
		icon: "🚨"
	},
	medical: {
		bn: "মেডিকেল",
		en: "Medical",
		icon: "🚑"
	},
	fire: {
		bn: "ফায়ার সার্ভিস",
		en: "Fire",
		icon: "🔥"
	},
	police: {
		bn: "পুলিশ",
		en: "Police",
		icon: "🚓"
	},
	missing: {
		bn: "নিখোঁজ ব্যক্তি",
		en: "Missing person",
		icon: "👤"
	},
	blood: {
		bn: "রক্তের ডাক",
		en: "Blood alert",
		icon: "🩸"
	},
	text: {
		bn: "জরুরি বার্তা",
		en: "Emergency text",
		icon: "✉️"
	}
};
/** True when supabase/emergency.sql has not been applied yet. */
function isMissingEmergencySchema(error) {
	const err = error;
	if (!err) return false;
	if (err.code === "42P01" || err.code === "PGRST205" || err.code === "PGRST200") return true;
	return /relation .*(sos_alerts|sos_pings|sos_responses).* does not exist|could not find the table/i.test(err.message ?? "");
}
var ROW_SELECT = "*, profile:profiles!sos_alerts_user_id_fkey(full_name, full_name_bn, username)";
function mapRow(row) {
	const p = row.profile ?? null;
	return {
		...row,
		author: p ? {
			bn: p.full_name_bn || p.full_name || p.username || "একজন নাগরিক",
			en: p.full_name || p.username || "A citizen"
		} : null
	};
}
/** Alerts for the reader's community (district scoped when known). */
async function listAlerts(district) {
	try {
		let query = supabase.from("sos_alerts").select(ROW_SELECT).order("created_at", { ascending: false }).limit(40);
		if (district) query = query.eq("district", district);
		const { data, error } = await query;
		if (error) throw error;
		return [...(data ?? []).map((r) => mapRow(r)), ...demoScoped(district)];
	} catch (error) {
		if (isMissingEmergencySchema(error)) return demoScoped(district);
		throw error;
	}
}
function demoScoped(district) {
	const all = demoListAlerts();
	if (!district) return all;
	return all.filter((a) => !a.district || a.district === district);
}
/** Raise an alert — this is what fans out to the community and the offices. */
async function raiseAlert(userId, identity, input) {
	if (!userId) return demoCreateAlert({
		...normalise(input),
		user_id: "demo-guest",
		author: identity
	});
	try {
		const { data, error } = await supabase.from("sos_alerts").insert({
			...normalise(input),
			user_id: userId
		}).select(ROW_SELECT).single();
		if (error) throw error;
		return mapRow(data);
	} catch (error) {
		if (isMissingEmergencySchema(error)) return demoCreateAlert({
			...normalise(input),
			user_id: userId,
			author: identity
		});
		throw error;
	}
}
function normalise(input) {
	return {
		kind: input.kind,
		message: input.message,
		contact_phone: input.contact_phone,
		district: input.district,
		upazila: input.upazila,
		union_name: input.union_name,
		lat: input.lat,
		lng: input.lng,
		accuracy_m: input.accuracy_m,
		blood_group: input.blood_group ?? null,
		units_needed: input.units_needed ?? null,
		hospital: input.hospital ?? null
	};
}
/** Push a live position for an active alert (tracking trail + last known point). */
async function pushPing(alert, lat, lng, accuracy) {
	if (alert.is_demo || isDemoAlert(alert.id)) {
		demoUpdateAlert(alert.id, {
			lat,
			lng,
			accuracy_m: accuracy
		});
		return;
	}
	try {
		const { error } = await supabase.from("sos_pings").insert({
			alert_id: alert.id,
			lat,
			lng,
			accuracy_m: accuracy
		});
		if (error) throw error;
		await supabase.from("sos_alerts").update({
			lat,
			lng,
			accuracy_m: accuracy,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", alert.id);
	} catch (error) {
		if (isMissingEmergencySchema(error)) {
			demoUpdateAlert(alert.id, {
				lat,
				lng,
				accuracy_m: accuracy
			});
			return;
		}
		throw error;
	}
}
async function setAlertStatus(alert, status) {
	if (alert.is_demo || isDemoAlert(alert.id)) return demoUpdateAlert(alert.id, {
		status,
		resolved_at: status === "resolved" ? (/* @__PURE__ */ new Date()).toISOString() : null
	});
	try {
		const { data, error } = await supabase.from("sos_alerts").update({
			status,
			resolved_at: status === "resolved" ? (/* @__PURE__ */ new Date()).toISOString() : null,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", alert.id).select(ROW_SELECT).single();
		if (error) throw error;
		return mapRow(data);
	} catch (error) {
		if (isMissingEmergencySchema(error)) return demoUpdateAlert(alert.id, { status });
		throw error;
	}
}
/** "আমি যাচ্ছি" — a neighbour acknowledges an alert. */
async function respondToAlert(alert, userId) {
	if (alert.is_demo || isDemoAlert(alert.id) || !userId) {
		demoAddResponder(alert.id);
		return;
	}
	try {
		const { error } = await supabase.from("sos_responses").insert({
			alert_id: alert.id,
			user_id: userId
		});
		if (error && error.code !== "23505") throw error;
		await supabase.from("sos_alerts").update({
			responders: alert.responders + 1,
			status: "responding"
		}).eq("id", alert.id);
	} catch (error) {
		if (isMissingEmergencySchema(error)) {
			demoAddResponder(alert.id);
			return;
		}
		throw error;
	}
}
/** Realtime + demo-store subscription in one call. */
function subscribeAlerts(onChange) {
	const offDemo = subscribeDemoEmergency(onChange);
	const channel = supabase.channel("sos-alerts").on("postgres_changes", {
		event: "*",
		schema: "public",
		table: "sos_alerts"
	}, onChange).subscribe();
	return () => {
		offDemo();
		supabase.removeChannel(channel);
	};
}
var STATUS = {
	active: {
		bn: "সক্রিয়",
		en: "Active",
		cls: "bg-emergency text-emergency-foreground"
	},
	responding: {
		bn: "সাড়া চলছে",
		en: "Responding",
		cls: "bg-warning-soft text-warning"
	},
	resolved: {
		bn: "সমাধান হয়েছে",
		en: "Resolved",
		cls: "bg-brand-soft text-primary"
	},
	cancelled: {
		bn: "বাতিল",
		en: "Cancelled",
		cls: "bg-surface text-muted-foreground"
	}
};
/** One community alert in the live emergency feed. */
function AlertCard({ alert, isMine, onRespond, onTrack, onResolve }) {
	const kind = KIND_LABELS[alert.kind];
	const status = STATUS[alert.status];
	const when = relativeTime(alert.created_at);
	const area = [
		alert.union_name,
		alert.upazila,
		alert.district
	].filter(Boolean).join(" · ");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		"data-testid": "alert-card",
		className: cn("rounded-[1.75rem] border bg-card p-4 shadow-card transition-all", alert.status === "active" ? "border-emergency/40" : "border-border"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("grid size-11 shrink-0 place-items-center rounded-2xl text-xl", alert.kind === "blood" ? "bg-emergency-soft" : "bg-surface"),
				children: alert.kind === "blood" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplet, { className: "size-5 text-emergency" }) : kind.icon
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "text-sm font-bold",
								children: kind.bn
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "text-[10px] uppercase tracking-wider text-muted-foreground",
								children: kind.en
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("rounded-full px-2 py-0.5 text-[10px] font-bold", status.cls),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: status.bn
								})
							}),
							alert.is_demo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-surface px-2 py-0.5 text-[9px] font-bold uppercase text-muted-foreground",
								children: "demo"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "ta",
						className: "mt-1 text-[13px] leading-relaxed text-foreground",
						children: alert.message || "জরুরি সহায়তা প্রয়োজন · Help needed"
					}),
					alert.kind === "blood" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 flex flex-wrap items-center gap-2 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-emergency px-2.5 py-1 font-bold text-emergency-foreground",
								children: alert.blood_group
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "ta",
								className: "font-semibold",
								children: [toBnNumber(alert.units_needed ?? 1), " ব্যাগ"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "truncate text-muted-foreground",
								children: alert.hospital
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									children: area || "Bangladesh"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: when.bn
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									lang: "ta",
									children: [toBnNumber(alert.responders), " জন সাড়া দিয়েছে"]
								})]
							})
						]
					}),
					alert.author && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-[11px] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "font-semibold text-foreground",
							children: alert.author.bn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "en",
							children: [" · ", alert.author.en]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								"data-testid": "alert-track",
								onClick: () => onTrack(alert),
								className: "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-2 text-[11px] font-bold active:scale-95",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { className: "size-3.5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "লাইভ ট্র্যাক"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "en",
										className: "text-muted-foreground",
										children: "Track"
									})
								]
							}),
							!isMine && alert.status !== "resolved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								"data-testid": "alert-respond",
								onClick: () => onRespond(alert),
								className: "inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-2 text-[11px] font-bold text-primary-foreground active:scale-95",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "আমি সাড়া দিচ্ছি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "opacity-80",
									children: "I'm responding"
								})]
							}),
							isMine && alert.status !== "resolved" && onResolve && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								"data-testid": "alert-resolve",
								onClick: () => onResolve(alert),
								className: "inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-2 text-[11px] font-bold text-primary active:scale-95",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "নিরাপদ আছি"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "opacity-70",
									children: "Mark safe"
								})]
							})
						]
					})
				]
			})]
		})
	});
}
/** রক্তের জরুরি ডাক — blood alert composer. */
function BloodAlertModal({ open, areaLabel, submitting, onClose, onSubmit }) {
	const [group, setGroup] = (0, import_react.useState)("O+");
	const [units, setUnits] = (0, import_react.useState)(1);
	const [hospital, setHospital] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const valid = hospital.trim().length > 1 && phone.trim().length >= 6;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (v) => !v && onClose(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[90vh] max-w-md overflow-y-auto rounded-[2rem] p-5",
			"data-testid": "blood-modal",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-10 place-items-center rounded-2xl bg-emergency-soft text-emergency",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplet, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block text-lg font-bold",
						children: "রক্তের জরুরি ডাক"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
						children: "Blood alert"
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "ta",
							className: "text-xs font-bold",
							children: "রক্তের গ্রুপ"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "text-[10px] uppercase tracking-wider text-muted-foreground",
							children: "Blood group"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 grid grid-cols-4 gap-2",
							children: BLOOD_GROUPS.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"data-testid": `blood-group-${g}`,
								onClick: () => setGroup(g),
								className: cn("rounded-2xl border px-2 py-3 text-sm font-bold transition-all active:scale-95", group === g ? "border-emergency bg-emergency text-emergency-foreground shadow-lift" : "border-border bg-card hover:border-emergency/40"),
								children: g
							}, g))
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "ta",
						className: "text-xs font-bold",
						children: "কত ব্যাগ · Units needed"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setUnits((u) => Math.max(1, u - 1)),
								className: "size-10 rounded-2xl border border-border bg-card text-lg font-bold active:scale-95",
								children: "−"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-testid": "blood-units",
								className: "min-w-8 text-center text-xl font-bold",
								children: units
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setUnits((u) => Math.min(10, u + 1)),
								className: "size-10 rounded-2xl border border-border bg-card text-lg font-bold active:scale-95",
								children: "+"
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "text-xs font-bold",
							children: "হাসপাতাল / ঠিকানা"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "ml-1 text-[10px] uppercase tracking-wider text-muted-foreground",
							children: "Hospital"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"data-testid": "blood-hospital",
							value: hospital,
							onChange: (e) => setHospital(e.target.value),
							placeholder: "ঢাকা মেডিকেল কলেজ হাসপাতাল",
							className: "mt-1.5 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-emergency"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 block",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "text-xs font-bold",
							children: "যোগাযোগ নম্বর"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "ml-1 text-[10px] uppercase tracking-wider text-muted-foreground",
							children: "Contact"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"data-testid": "blood-phone",
							value: phone,
							onChange: (e) => setPhone(e.target.value),
							inputMode: "tel",
							placeholder: "01XXXXXXXXX",
							className: "mt-1.5 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-emergency"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 block",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "text-xs font-bold",
							children: "বিস্তারিত"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "ml-1 text-[10px] uppercase tracking-wider text-muted-foreground",
							children: "Details"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							"data-testid": "blood-note",
							value: note,
							onChange: (e) => setNote(e.target.value),
							rows: 2,
							placeholder: "রোগীর অবস্থা, কখন প্রয়োজন…",
							className: "mt-1.5 w-full resize-none rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-emergency"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 rounded-2xl bg-surface px-4 py-3 text-[11px] text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "এই ডাক পাবে · "
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "font-bold text-foreground",
							children: areaLabel.bn
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "en",
							children: [" · ", areaLabel.en]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"data-testid": "blood-submit",
					disabled: !valid || submitting,
					onClick: () => onSubmit({
						group,
						units,
						hospital: hospital.trim(),
						phone: phone.trim(),
						note: note.trim()
					}),
					className: "mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-emergency px-4 py-4 text-sm font-bold text-emergency-foreground disabled:opacity-50 active:scale-95",
					children: [
						submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplet, { className: "size-4" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "রক্তের ডাক পাঠান"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "text-[10px] uppercase tracking-wider opacity-80",
							children: "Broadcast blood alert"
						})
					]
				})
			]
		})
	});
}
/** Five second hold before an SOS broadcasts — cancellable, Bangla dominant. */
function SosCountdownModal({ open, seconds = 5, areaLabel, locating, onCancel, onFire }) {
	const [left, setLeft] = (0, import_react.useState)(seconds);
	(0, import_react.useEffect)(() => {
		if (!open) {
			setLeft(seconds);
			return;
		}
		setLeft(seconds);
		const started = Date.now();
		const timer = window.setInterval(() => {
			const remaining = seconds - Math.floor((Date.now() - started) / 1e3);
			if (remaining <= 0) {
				window.clearInterval(timer);
				setLeft(0);
				onFire();
			} else setLeft(remaining);
		}, 200);
		return () => window.clearInterval(timer);
	}, [open, seconds]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (v) => !v && onCancel(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-w-sm gap-0 overflow-hidden rounded-[2rem] border-none bg-emergency p-0 text-emergency-foreground",
			"data-testid": "sos-countdown",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
				className: "sr-only",
				children: "এসওএস পাঠানো হচ্ছে · Sending SOS"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid place-items-center gap-3 px-6 py-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-24 place-items-center rounded-full bg-emergency-foreground/15 pulse-ring text-4xl font-black",
						children: toBnNumber(left)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "ta",
						className: "mt-2 text-2xl font-bold",
						children: "এসওএস পাঠানো হচ্ছে"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-[11px] font-semibold uppercase tracking-[0.2em] opacity-80",
						children: "Broadcasting SOS to your community"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 flex items-center gap-1.5 rounded-full bg-emergency-foreground/15 px-3 py-1.5 text-xs",
						children: [
							locating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: areaLabel.bn
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "en",
								className: "opacity-75",
								children: ["· ", areaLabel.en]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 flex items-center gap-1.5 text-[11px] opacity-85",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-3.5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "লাইভ লোকেশন শেয়ার হবে"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								children: "· live location will be shared"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: onCancel,
						"data-testid": "sos-cancel",
						className: "mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-emergency-foreground px-4 py-3.5 text-sm font-bold text-emergency active:scale-95",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "বাতিল করুন"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "text-[10px] uppercase tracking-wider opacity-70",
								children: "Cancel"
							})
						]
					})
				]
			})]
		})
	});
}
/**
* Live location tracking for an active SOS — `watchPosition` keeps pushing new
* fixes so responders can follow the sender in real time.
*/
function useLiveTracking(onFix) {
	const [fix, setFix] = (0, import_react.useState)(null);
	const [status, setStatus] = (0, import_react.useState)("idle");
	const watchId = (0, import_react.useRef)(null);
	const cb = (0, import_react.useRef)(onFix);
	cb.current = onFix;
	const stop = (0, import_react.useCallback)(() => {
		if (watchId.current !== null && typeof navigator !== "undefined" && navigator.geolocation) navigator.geolocation.clearWatch(watchId.current);
		watchId.current = null;
		setStatus((s) => s === "tracking" || s === "locating" ? "idle" : s);
	}, []);
	/** One-shot fix — used before the alert is created. */
	const locateOnce = (0, import_react.useCallback)(() => new Promise((resolve) => {
		if (typeof navigator === "undefined" || !navigator.geolocation) {
			setStatus("unavailable");
			resolve(null);
			return;
		}
		setStatus("locating");
		navigator.geolocation.getCurrentPosition((pos) => {
			const next = {
				lat: pos.coords.latitude,
				lng: pos.coords.longitude,
				accuracy: pos.coords.accuracy ?? null,
				at: (/* @__PURE__ */ new Date()).toISOString()
			};
			setFix(next);
			setStatus("tracking");
			resolve(next);
		}, (err) => {
			setStatus(err.code === err.PERMISSION_DENIED ? "denied" : "unavailable");
			resolve(null);
		}, {
			enableHighAccuracy: true,
			timeout: 8e3,
			maximumAge: 15e3
		});
	}), []);
	const start = (0, import_react.useCallback)(() => {
		if (typeof navigator === "undefined" || !navigator.geolocation) {
			setStatus("unavailable");
			return;
		}
		if (watchId.current !== null) return;
		setStatus((s) => s === "tracking" ? s : "locating");
		watchId.current = navigator.geolocation.watchPosition((pos) => {
			const next = {
				lat: pos.coords.latitude,
				lng: pos.coords.longitude,
				accuracy: pos.coords.accuracy ?? null,
				at: (/* @__PURE__ */ new Date()).toISOString()
			};
			setFix(next);
			setStatus("tracking");
			cb.current?.(next);
		}, (err) => setStatus(err.code === err.PERMISSION_DENIED ? "denied" : "unavailable"), {
			enableHighAccuracy: true,
			timeout: 15e3,
			maximumAge: 5e3
		});
	}, []);
	(0, import_react.useEffect)(() => () => stop(), [stop]);
	return {
		fix,
		status,
		start,
		stop,
		locateOnce,
		setFix
	};
}
var QUICK_ACTIONS = [
	{
		kind: "sos",
		bn: "112 அழைப்பு",
		en: "Call 112",
		icon: "📞",
		tel: "112"
	},
	{
		kind: "medical",
		bn: "মেডিকেল",
		en: "Medical",
		icon: "🚑",
		tel: "16263"
	},
	{
		kind: "fire",
		bn: "ফায়ার সার্ভিস",
		en: "Fire",
		icon: "🔥",
		tel: "16163"
	},
	{
		kind: "police",
		bn: "காவல்",
		en: "Police",
		icon: "🚓",
		tel: "112"
	},
	{
		kind: "missing",
		bn: "নিখোঁজ ব্যক্তি",
		en: "Missing Person",
		icon: "👤"
	},
	{
		kind: "text",
		bn: "জরুরি বার্তা",
		en: "Emergency Text",
		icon: "✉️"
	}
];
function Emergency() {
	const { user } = useAuth();
	const { scope, setManual, detect, clear, accuracyKm, status: geoStatus } = useAreaScope();
	const [alerts, setAlerts] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [countdown, setCountdown] = (0, import_react.useState)(null);
	const [bloodOpen, setBloodOpen] = (0, import_react.useState)(false);
	const [scopeOpen, setScopeOpen] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [mine, setMine] = (0, import_react.useState)(null);
	const [notified, setNotified] = (0, import_react.useState)([]);
	const [trackingId, setTrackingId] = (0, import_react.useState)(null);
	const mineRef = (0, import_react.useRef)(null);
	mineRef.current = mine;
	const identity = (0, import_react.useMemo)(() => ({
		bn: user?.user_metadata?.full_name_bn || user?.user_metadata?.full_name || "একজন নাগরিক",
		en: user?.user_metadata?.full_name || user?.email || "A citizen"
	}), [user]);
	const area = scope ? scopeLabel(scope) : {
		bn: "தமிழ்நாடு",
		en: "Tamil Nadu"
	};
	const { fix, status: trackStatus, start, stop, locateOnce } = useLiveTracking((next) => {
		const active = mineRef.current;
		if (active) pushPing(active, next.lat, next.lng, next.accuracy);
	});
	const load = (0, import_react.useCallback)(async () => {
		try {
			const rows = await listAlerts(scope?.district ?? null);
			setAlerts(rows);
		} catch (error) {
			toast.error("অ্যালার্ট লোড হয়নি", { description: error.message });
		} finally {
			setLoading(false);
		}
	}, [scope?.district]);
	(0, import_react.useEffect)(() => {
		load();
		return subscribeAlerts(() => void load());
	}, [load]);
	const broadcast = (0, import_react.useCallback)(async (kind, extra) => {
		setSubmitting(true);
		try {
			const point = fix ?? await locateOnce();
			const alert = await raiseAlert(user?.id ?? null, identity, {
				kind,
				message: extra?.message ?? (kind === "blood" ? `${extra?.group} রক্ত প্রয়োজন · ${extra?.group} blood needed at ${extra?.hospital}` : `${KIND_LABELS[kind].bn} · জরুরি সহায়তা প্রয়োজন — ${area.bn}`),
				contact_phone: extra?.phone ?? user?.user_metadata?.phone ?? null,
				district: scope?.district ?? null,
				upazila: scope?.upazila ?? null,
				union_name: scope?.union ?? null,
				lat: point?.lat ?? null,
				lng: point?.lng ?? null,
				accuracy_m: point?.accuracy ?? null,
				blood_group: extra?.group ?? null,
				units_needed: extra?.units ?? null,
				hospital: extra?.hospital ?? null
			});
			setMine(alert);
			setTrackingId(alert.id);
			setNotified(demoResponderPool(kind));
			start();
			await load();
			toast.success(kind === "blood" ? "রক্তের ডাক পাঠানো হয়েছে" : "এসওএস সম্প্রচার হয়েছে", { description: kind === "blood" ? `Blood alert broadcast to ${area.en} · donors & offices notified` : `SOS broadcast to ${area.en} · community & emergency offices notified` });
		} catch (error) {
			toast.error("পাঠানো যায়নি · Could not broadcast", { description: error.message });
		} finally {
			setSubmitting(false);
		}
	}, [
		area.bn,
		area.en,
		fix,
		identity,
		load,
		locateOnce,
		scope,
		start,
		user
	]);
	const stopTracking = (0, import_react.useCallback)(async () => {
		const active = mineRef.current;
		stop();
		setTrackingId(null);
		if (active) {
			await setAlertStatus(active, "resolved");
			setMine(null);
			setNotified([]);
			await load();
			toast.success("নিরাপদ হিসেবে চিহ্নিত", { description: "Marked safe · tracking stopped" });
		}
	}, [load, stop]);
	const activeAlerts = alerts.filter((a) => a.status !== "resolved" && a.status !== "cancelled");
	const bloodAlerts = alerts.filter((a) => a.kind === "blood" && a.status !== "resolved");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "জরুরি সহায়তা",
			en: "Emergency Help"
		},
		showSearch: false,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setScopeOpen(true),
				"data-testid": "scope-button",
				className: "flex w-full items-center gap-3 rounded-3xl border border-border bg-card px-4 py-3 text-left shadow-card active:scale-[0.99]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-10 shrink-0 place-items-center rounded-2xl bg-brand-soft text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block truncate text-sm font-bold",
							children: area.bn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "en",
							className: "block truncate text-[10px] uppercase tracking-wider text-muted-foreground",
							children: [area.en, " · community notified on SOS"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "shrink-0 rounded-full bg-surface px-3 py-1.5 text-[11px] font-bold",
						children: "বদলান"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				"data-testid": "sos-button",
				onClick: () => setCountdown("sos"),
				disabled: submitting,
				className: "mt-4 grid w-full place-items-center gap-2 rounded-[2rem] bg-emergency px-6 py-10 text-emergency-foreground shadow-lift transition-transform hover:scale-[1.01] active:scale-95 disabled:opacity-70",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-20 place-items-center rounded-full bg-emergency-foreground/15 pulse-ring text-3xl",
						children: submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-8 animate-spin" }) : "🚨"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "mt-2 text-3xl font-bold tracking-tight",
						children: "এসওএস পাঠান"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "text-xs font-semibold uppercase tracking-[0.2em] opacity-80",
						children: "Send SOS · holds location & contacts"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				"data-testid": "blood-button",
				onClick: () => setBloodOpen(true),
				className: "mt-3 flex w-full items-center gap-4 rounded-[2rem] border border-emergency/30 bg-emergency-soft px-5 py-5 text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.98]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-14 shrink-0 place-items-center rounded-3xl bg-emergency text-emergency-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Droplet, { className: "size-7" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-xl font-bold text-emergency",
							children: "রক্তের জরুরি ডাক"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[10px] font-semibold uppercase tracking-[0.18em] text-emergency/70",
							children: "Blood alert · donors nearby get notified"
						})]
					}),
					bloodAlerts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						lang: "ta",
						className: "shrink-0 rounded-full bg-emergency px-3 py-1.5 text-[11px] font-bold text-emergency-foreground",
						children: [toBnNumber(bloodAlerts.length), " সক্রিয়"]
					})
				]
			}),
			mine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				"data-testid": "tracking-panel",
				className: "mt-4 rounded-[2rem] border border-emergency/40 bg-card p-5 shadow-lift",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 shrink-0 place-items-center rounded-2xl bg-emergency-soft text-emergency pulse-ring",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block text-sm font-bold",
								children: "লাইভ লোকেশন শেয়ার হচ্ছে"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "en",
								className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
								children: ["Live location sharing · ", KIND_LABELS[mine.kind].en]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-2 rounded-2xl bg-surface px-4 py-3 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "text-muted-foreground",
									children: "অবস্থান"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"data-testid": "tracking-coords",
									className: "font-mono font-semibold",
									children: fix ? `${fix.lat.toFixed(5)}, ${fix.lng.toFixed(5)}` : mine.lat ? `${mine.lat.toFixed(5)}, ${mine.lng?.toFixed(5)}` : "—"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "text-muted-foreground",
									children: "নির্ভুলতা · accuracy"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: fix?.accuracy ? `±${Math.round(fix.accuracy)} m` : trackStatus === "denied" ? "লোকেশন বন্ধ" : "—"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "text-muted-foreground",
									children: "অবস্থা · status"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold capitalize",
									children: trackStatus
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								lang: "ta",
								className: "text-xs font-bold",
								children: "যাদের জানানো হয়েছে"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								lang: "en",
								className: "text-[10px] uppercase tracking-wider text-muted-foreground",
								children: "Notified now"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-2 space-y-1.5",
								"data-testid": "notified-list",
								children: [notified.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2 rounded-xl bg-surface px-3 py-2 text-[11px]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3.5 shrink-0 text-primary" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											lang: "ta",
											className: "font-semibold",
											children: r.bn
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											lang: "en",
											className: "truncate text-muted-foreground",
											children: ["· ", r.en]
										})
									]
								}, r.en)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-2 rounded-xl bg-brand-soft px-3 py-2 text-[11px] text-primary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3.5 shrink-0" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											lang: "ta",
											className: "font-semibold",
											children: [area.bn, " কমিউনিটির সদস্যরা"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											lang: "en",
											className: "truncate opacity-80",
											children: "· community members"
										})
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						"data-testid": "stop-tracking",
						onClick: () => void stopTracking(),
						className: "mt-4 w-full rounded-2xl bg-primary px-4 py-3.5 text-sm font-bold text-primary-foreground active:scale-95",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "নিরাপদ আছি · ট্র্যাকিং বন্ধ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "ml-1 text-[10px] uppercase tracking-wider opacity-80",
							children: "I'm safe"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-2 gap-3",
				children: QUICK_ACTIONS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					"data-testid": `quick-${a.en.replace(/\s+/g, "-").toLowerCase()}`,
					onClick: () => {
						if (a.tel) {
							window.location.href = `tel:${a.tel}`;
							broadcast(a.kind, { message: `${a.bn} — ${area.bn} থেকে জরুরি ডাক · ${a.en} requested from ${area.en}` });
							return;
						}
						setCountdown(a.kind);
					},
					className: "flex min-h-28 flex-col justify-between rounded-3xl border border-border bg-card p-5 text-left shadow-card transition-all hover:-translate-y-1 hover:border-emergency/40 hover:shadow-lift active:scale-95",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-2xl",
						children: a.icon
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-3 block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-base font-bold leading-tight",
							children: a.bn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
							children: a.en
						})]
					})]
				}, a.en))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						lang: "ta",
						className: "text-base font-bold",
						children: "কমিউনিটির লাইভ অ্যালার্ট"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						lang: "en",
						className: "text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
						children: ["Live community alerts · ", area.en]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-testid": "alert-count",
						className: cn("rounded-full px-3 py-1.5 text-[11px] font-bold", activeAlerts.length ? "bg-emergency-soft text-emergency" : "bg-surface text-muted-foreground"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "ta",
							children: [toBnNumber(activeAlerts.length), " সক্রিয়"]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 space-y-3",
					children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "rounded-3xl border border-border bg-card p-6 text-center text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto mb-2 size-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "লোড হচ্ছে…"
						})]
					}) : alerts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "rounded-3xl border border-border bg-card p-6 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-sm font-bold",
							children: "এখন কোনো সক্রিয় অ্যালার্ট নেই"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
							children: "No active alerts in your area"
						})]
					}) : alerts.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertCard, {
						alert: a,
						isMine: a.id === mine?.id || Boolean(user) && a.user_id === user?.id,
						onTrack: (al) => {
							setTrackingId(al.id);
							if (al.lat && al.lng) window.open(`https://www.google.com/maps?q=${al.lat},${al.lng}`, "_blank", "noopener");
							else toast.message("লোকেশন পাওয়া যায়নি", { description: "No location shared on this alert yet" });
						},
						onRespond: async (al) => {
							await respondToAlert(al, user?.id ?? null);
							await load();
							toast.success("সাড়া নিবন্ধিত হয়েছে", { description: "The sender has been notified you're coming" });
						},
						onResolve: async (al) => {
							await setAlertStatus(al, "resolved");
							if (al.id === mine?.id) {
								stop();
								setMine(null);
							}
							await load();
							toast.success("সমাধান হিসেবে চিহ্নিত", { description: "Alert marked resolved" });
						}
					}, a.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mt-5 rounded-[2rem] border border-border bg-card p-5 shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-10 shrink-0 place-items-center rounded-2xl bg-warning-soft text-warning",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-sm font-bold",
							children: "অফলাইন কিউ · স্বয়ংক্রিয় পুনঃপ্রেরণ"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
							children: "Offline queue · alerts resend when the network returns"
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 rounded-[2rem] border border-border bg-card p-5 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						lang: "ta",
						className: "text-base font-bold",
						children: "জরুরি যোগাযোগ"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
						children: "Emergency contacts"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-2",
						children: [
							{
								bn: "தமிழ்நாடு அவசர சேவை",
								en: "Tamil Nadu emergency",
								n: "112"
							},
							{
								bn: "নারী ও শিশু সহায়তা",
								en: "Women & children helpline",
								n: "109"
							},
							{
								bn: "ফায়ার সার্ভিস",
								en: "Fire service",
								n: "16163"
							},
							{
								bn: "রক্তদাতা হটলাইন",
								en: "Blood donor hotline",
								n: "01811-458893"
							}
						].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `tel:${c.n.replace(/[^0-9]/g, "")}`,
							className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-surface px-4 py-3 active:scale-[0.99]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "block truncate text-sm font-semibold",
									children: c.bn
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "block truncate text-[10px] uppercase tracking-wider text-muted-foreground",
									children: c.en
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex shrink-0 items-center gap-1.5 rounded-full bg-emergency px-3 py-1.5 text-xs font-bold text-emergency-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3.5" }), c.n]
							})]
						}, c.n))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SosCountdownModal, {
				open: countdown !== null,
				areaLabel: area,
				locating: trackStatus === "locating",
				onCancel: () => {
					setCountdown(null);
					toast.message("এসওএস বাতিল হয়েছে", { description: "SOS cancelled" });
				},
				onFire: () => {
					const kind = countdown ?? "sos";
					setCountdown(null);
					broadcast(kind);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BloodAlertModal, {
				open: bloodOpen,
				areaLabel: area,
				submitting,
				onClose: () => setBloodOpen(false),
				onSubmit: (draft) => {
					setBloodOpen(false);
					broadcast("blood", draft);
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaScopeSheet, {
				open: scopeOpen,
				onOpenChange: setScopeOpen,
				scope,
				status: geoStatus,
				accuracyKm,
				onDetect: () => void detect(),
				onApply: setManual,
				onClear: clear
			}),
			trackingId && null
		]
	});
}
export { Emergency as component };
