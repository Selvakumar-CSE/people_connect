import { o as __toESM } from "../_runtime.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { At as Check, Ft as BadgeCheck, K as LoaderCircle, S as Send, T as Route, V as MapPin, k as Plus, m as Stethoscope, n as WifiOff, r as Users, t as X, w as Scale, z as Megaphone } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell, v as relativeTime, y as toBnNumber } from "./AppShell-BKkdJa6K.mjs";
import { n as AreaScopeSheet, r as useAreaScope } from "./useAreaScope-CZux9Wh8.mjs";
import { E as supabase, b as useAuth } from "./router-DOWvWpxr.mjs";
import { i as scopeLabel } from "./bd-areas-BrDbCfc9.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/protest-C2WxPQly.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PROTEST_DEMO_EVENT = "protidhwani:demo-protest";
var STORE_KEY = "protidhwani:protest-demo";
function minutesAgo(m) {
	return (/* @__PURE__ */ new Date(Date.now() - m * 6e4)).toISOString();
}
function seed() {
	return [
		{
			id: "demo-protest-1",
			user_id: "demo-shahbagh-desk",
			author: {
				bn: "சென்னை தன்னார்வ உதவி மையம்",
				en: "Chennai volunteer desk"
			},
			kind: "route",
			title_bn: "শাহবাগ মোড়ে বিকল্প নিরাপদ রুট খোলা",
			title_en: "Alternate safe route open at Shahbagh",
			body: "কাঁটাবন হয়ে নীলক্ষেত পর্যন্ত হাঁটার পথ পরিষ্কার · Walking path clear via Katabon to Nilkhet",
			place: "தியாகராய நகர் · T. Nagar",
			district: "Chennai",
			upazila: "T. Nagar",
			lat: 13.0418,
			lng: 80.2341,
			verified: true,
			confirmations: 6,
			created_at: minutesAgo(2),
			updated_at: minutesAgo(2),
			is_demo: true
		},
		{
			id: "demo-protest-2",
			user_id: "demo-tsc",
			author: {
				bn: "টিএসসি মেডিকেল টিম",
				en: "TSC medical team"
			},
			kind: "firstaid",
			title_bn: "প্রাথমিক চিকিৎসা কেন্দ্র · টিএসসি",
			title_en: "First aid point at TSC",
			body: "স্যালাইন, ব্যান্ডেজ ও চোখ ধোয়ার ব্যবস্থা আছে · Saline, bandages and eye wash available",
			place: "টিএসসি · TSC",
			district: "Chennai",
			upazila: "Ramna",
			lat: 23.7333,
			lng: 90.3936,
			verified: true,
			confirmations: 5,
			created_at: minutesAgo(11),
			updated_at: minutesAgo(11),
			is_demo: true
		},
		{
			id: "demo-protest-3",
			user_id: "demo-coord",
			author: {
				bn: "সমন্বয় দল",
				en: "Coordination team"
			},
			kind: "announcement",
			title_bn: "স্বেচ্ছাসেবক সমন্বয় সভা রাত ৮টা",
			title_en: "Volunteer coordination at 8 PM",
			body: "প্রতিটি ওয়ার্ড থেকে দুজন প্রতিনিধি আসুন · Two representatives from each ward",
			place: "দোয়েল চত্বর · Doel Chattar",
			district: "Chennai",
			upazila: "Ramna",
			lat: 23.7275,
			lng: 90.4,
			verified: true,
			confirmations: 4,
			created_at: minutesAgo(35),
			updated_at: minutesAgo(35),
			is_demo: true
		},
		{
			id: "demo-protest-4",
			user_id: "demo-crowd",
			author: {
				bn: "নাগরিক পর্যবেক্ষক",
				en: "Citizen observer"
			},
			kind: "crowd",
			title_bn: "মৎস্য ভবন মোড়ে ভিড় বাড়ছে",
			title_en: "Crowd building near Matsya Bhaban",
			body: "যানবাহন ঘুরিয়ে দেওয়া হচ্ছে · Traffic is being diverted",
			place: "মৎস্য ভবন · Matsya Bhaban",
			district: "Chennai",
			upazila: "Ramna",
			lat: 23.7355,
			lng: 90.4055,
			verified: false,
			confirmations: 2,
			created_at: minutesAgo(6),
			updated_at: minutesAgo(6),
			is_demo: true
		}
	];
}
function read() {
	if (typeof window === "undefined") return seed();
	try {
		const raw = window.localStorage.getItem(STORE_KEY);
		if (!raw) {
			const initial = seed();
			window.localStorage.setItem(STORE_KEY, JSON.stringify(initial));
			return initial;
		}
		return JSON.parse(raw);
	} catch {
		return seed();
	}
}
function write(rows) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(STORE_KEY, JSON.stringify(rows));
	window.dispatchEvent(new CustomEvent(PROTEST_DEMO_EVENT));
}
function isDemoUpdate(id) {
	return id.startsWith("demo-protest");
}
function demoListUpdates() {
	return read().sort((a, b) => b.created_at.localeCompare(a.created_at));
}
function demoCreateUpdate(input) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const row = {
		id: `demo-protest-${crypto.randomUUID()}`,
		verified: false,
		confirmations: 0,
		created_at: now,
		updated_at: now,
		is_demo: true,
		...input
	};
	write([row, ...read()]);
	return row;
}
/** Toggle a confirmation for the local reader; auto-verifies at 3. */
function demoToggleConfirm(id, on) {
	const rows = read();
	const row = rows.find((r) => r.id === id);
	if (!row) return null;
	row.confirmations = Math.max(0, row.confirmations + (on ? 1 : -1));
	row.verified = row.confirmations >= 3;
	row.updated_at = (/* @__PURE__ */ new Date()).toISOString();
	write(rows);
	return row;
}
function subscribeDemoProtest(onChange) {
	if (typeof window === "undefined") return () => {};
	const handler = () => onChange();
	window.addEventListener(PROTEST_DEMO_EVENT, handler);
	window.addEventListener("storage", handler);
	return () => {
		window.removeEventListener(PROTEST_DEMO_EVENT, handler);
		window.removeEventListener("storage", handler);
	};
}
var PROTEST_KINDS = {
	route: {
		bn: "নিরাপদ রুট",
		en: "Safe route"
	},
	crowd: {
		bn: "জনসমাগম",
		en: "Crowd update"
	},
	announcement: {
		bn: "ঘোষণা",
		en: "Announcement"
	},
	firstaid: {
		bn: "প্রাথমিক চিকিৎসা",
		en: "First aid"
	},
	legal: {
		bn: "আইনি সহায়তা",
		en: "Legal help"
	}
};
/** True when supabase/protest.sql has not been applied yet. */
function isMissingProtestSchema(error) {
	const err = error;
	if (!err) return false;
	if (err.code === "42P01" || err.code === "PGRST205" || err.code === "PGRST200") return true;
	return /relation .*protest_(updates|confirmations).* does not exist|could not find the table/i.test(err.message ?? "");
}
var ROW_SELECT = "*, profile:profiles!protest_updates_user_id_fkey(full_name, full_name_bn, username)";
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
/** Live + demo updates, newest first. District-scoped when known. */
async function listUpdates(district) {
	const demo = demoScoped(district);
	try {
		let query = supabase.from("protest_updates").select(ROW_SELECT).order("created_at", { ascending: false }).limit(60);
		if (district) query = query.eq("district", district);
		const { data, error } = await query;
		if (error) throw error;
		return [...(data ?? []).map((r) => mapRow(r)), ...demo].sort((a, b) => b.created_at.localeCompare(a.created_at));
	} catch (error) {
		if (isMissingProtestSchema(error)) return demo;
		throw error;
	}
}
function demoScoped(district) {
	const all = demoListUpdates();
	if (!district) return all;
	return all.filter((u) => !u.district || u.district === district);
}
async function postUpdate(userId, identity, input) {
	if (!userId) return demoCreateUpdate({
		...input,
		user_id: "demo-guest",
		author: identity
	});
	try {
		const { data, error } = await supabase.from("protest_updates").insert({
			...input,
			user_id: userId
		}).select(ROW_SELECT).single();
		if (error) throw error;
		return mapRow(data);
	} catch (error) {
		if (isMissingProtestSchema(error)) return demoCreateUpdate({
			...input,
			user_id: userId,
			author: identity
		});
		throw error;
	}
}
/** Which live updates the reader has already confirmed. */
async function listMyConfirmations(userId) {
	if (!userId) return /* @__PURE__ */ new Set();
	try {
		const { data, error } = await supabase.from("protest_confirmations").select("update_id").eq("user_id", userId);
		if (error) throw error;
		return new Set((data ?? []).map((r) => r.update_id));
	} catch (error) {
		if (isMissingProtestSchema(error)) return /* @__PURE__ */ new Set();
		throw error;
	}
}
/** "আমিও দেখেছি" — three independent confirmations mark an update verified. */
async function toggleConfirmation(update, userId, on) {
	if (!userId || update.is_demo || isDemoUpdate(update.id)) {
		demoToggleConfirm(update.id, on);
		return;
	}
	try {
		if (on) {
			const { error } = await supabase.from("protest_confirmations").insert({
				update_id: update.id,
				user_id: userId
			});
			if (error && error.code !== "23505") throw error;
		} else {
			const { error } = await supabase.from("protest_confirmations").delete().eq("update_id", update.id).eq("user_id", userId);
			if (error) throw error;
		}
	} catch (error) {
		if (isMissingProtestSchema(error)) {
			demoToggleConfirm(update.id, on);
			return;
		}
		throw error;
	}
}
function subscribeUpdates(onChange) {
	const offDemo = subscribeDemoProtest(onChange);
	const channel = supabase.channel("protest-updates").on("postgres_changes", {
		event: "*",
		schema: "public",
		table: "protest_updates"
	}, onChange).on("postgres_changes", {
		event: "*",
		schema: "public",
		table: "protest_confirmations"
	}, onChange).subscribe();
	return () => {
		offDemo();
		supabase.removeChannel(channel);
	};
}
var QUEUE_KEY = "protidhwani:protest-queue";
function readQueue() {
	if (typeof window === "undefined") return [];
	try {
		return JSON.parse(window.localStorage.getItem(QUEUE_KEY) ?? "[]");
	} catch {
		return [];
	}
}
function writeQueue(rows) {
	if (typeof window === "undefined") return;
	window.localStorage.setItem(QUEUE_KEY, JSON.stringify(rows));
}
function enqueueUpdate(input) {
	const row = {
		...input,
		queued_at: (/* @__PURE__ */ new Date()).toISOString(),
		local_id: crypto.randomUUID()
	};
	writeQueue([...readQueue(), row]);
	return row;
}
/** Flush every queued update; returns how many were delivered. */
async function flushQueue(userId, identity) {
	const queue = readQueue();
	if (queue.length === 0) return 0;
	const remaining = [];
	let sent = 0;
	for (const item of queue) try {
		const { queued_at: _q, local_id: _l, ...input } = item;
		await postUpdate(userId, identity, input);
		sent += 1;
	} catch {
		remaining.push(item);
	}
	writeQueue(remaining);
	return sent;
}
var KIND_ICON = {
	route: Route,
	crowd: Users,
	announcement: Megaphone,
	firstaid: Stethoscope,
	legal: Scale
};
var KIND_ORDER = [
	"route",
	"crowd",
	"announcement",
	"firstaid",
	"legal"
];
function Protest() {
	const { user } = useAuth();
	const { scope, setManual, detect, clear, accuracyKm, status: geoStatus } = useAreaScope();
	const [updates, setUpdates] = (0, import_react.useState)([]);
	const [confirmed, setConfirmed] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [verifiedOnly, setVerifiedOnly] = (0, import_react.useState)(false);
	const [composerOpen, setComposerOpen] = (0, import_react.useState)(false);
	const [scopeOpen, setScopeOpen] = (0, import_react.useState)(false);
	const [queued, setQueued] = (0, import_react.useState)(0);
	const [online, setOnline] = (0, import_react.useState)(true);
	const identity = (0, import_react.useMemo)(() => ({
		bn: user?.user_metadata?.full_name_bn || user?.user_metadata?.full_name || "একজন নাগরিক",
		en: user?.user_metadata?.full_name || user?.email || "A citizen"
	}), [user]);
	const area = scope ? scopeLabel(scope) : {
		bn: "தமிழ்நாடு",
		en: "Tamil Nadu"
	};
	const load = (0, import_react.useCallback)(async () => {
		try {
			const [rows, mine] = await Promise.all([listUpdates(scope?.district ?? null), listMyConfirmations(user?.id ?? null)]);
			setUpdates(rows);
			setConfirmed(mine);
		} catch (error) {
			toast.error("আপডেট লোড হয়নি · Could not load updates", { description: error.message });
		} finally {
			setLoading(false);
		}
	}, [scope?.district, user?.id]);
	(0, import_react.useEffect)(() => {
		load();
	}, [load]);
	(0, import_react.useEffect)(() => subscribeUpdates(() => void load()), [load]);
	(0, import_react.useEffect)(() => {
		setOnline(navigator.onLine);
		setQueued(readQueue().length);
		const goOnline = async () => {
			setOnline(true);
			const sent = await flushQueue(user?.id ?? null, identity);
			setQueued(readQueue().length);
			if (sent > 0) {
				toast.success(`${toBnNumber(sent)}টি সারিবদ্ধ আপডেট পাঠানো হয়েছে`, { description: `${sent} queued update${sent > 1 ? "s" : ""} delivered` });
				load();
			}
		};
		const goOffline = () => setOnline(false);
		window.addEventListener("online", goOnline);
		window.addEventListener("offline", goOffline);
		if (navigator.onLine) goOnline();
		return () => {
			window.removeEventListener("online", goOnline);
			window.removeEventListener("offline", goOffline);
		};
	}, [
		identity,
		load,
		user?.id
	]);
	const visible = (0, import_react.useMemo)(() => updates.filter((u) => (filter === "all" || u.kind === filter) && (!verifiedOnly || u.verified)), [
		updates,
		filter,
		verifiedOnly
	]);
	const counts = (0, import_react.useMemo)(() => ({
		route: updates.filter((u) => u.kind === "route").length,
		crowd: updates.filter((u) => u.kind === "crowd").length,
		announcement: updates.filter((u) => u.kind === "announcement").length
	}), [updates]);
	const handleConfirm = async (update) => {
		const on = !confirmed.has(update.id);
		setConfirmed((prev) => {
			const next = new Set(prev);
			if (on) next.add(update.id);
			else next.delete(update.id);
			return next;
		});
		setUpdates((prev) => prev.map((u) => u.id === update.id ? {
			...u,
			confirmations: Math.max(0, u.confirmations + (on ? 1 : -1)),
			verified: Math.max(0, u.confirmations + (on ? 1 : -1)) >= 3
		} : u));
		try {
			await toggleConfirmation(update, user?.id ?? null, on);
			load();
		} catch (error) {
			toast.error("নিশ্চিতকরণ ব্যর্থ · Confirmation failed", { description: error.message });
			load();
		}
	};
	const handleSubmit = async (draft) => {
		const input = {
			kind: draft.kind,
			title_bn: draft.title_bn.trim(),
			title_en: draft.title_en.trim() || null,
			body: draft.body.trim() || null,
			place: draft.place.trim() || null,
			district: scope?.district ?? null,
			upazila: scope?.upazila ?? null,
			lat: null,
			lng: null
		};
		if (!navigator.onLine) {
			enqueueUpdate(input);
			setQueued(readQueue().length);
			setComposerOpen(false);
			toast("অফলাইন — আপডেট সারিতে রাখা হয়েছে", { description: "Offline — update queued and will send when you reconnect" });
			return;
		}
		try {
			await postUpdate(user?.id ?? null, identity, input);
			setComposerOpen(false);
			toast.success("আপডেট প্রকাশিত হয়েছে", { description: "Update published to your community" });
			load();
		} catch (error) {
			enqueueUpdate(input);
			setQueued(readQueue().length);
			setComposerOpen(false);
			toast.error("পাঠানো যায়নি — সারিতে রাখা হলো", { description: `Could not send, queued instead · ${error.message}` });
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "প্রতিবাদ মোড",
			en: "Protest Mode"
		},
		showSearch: false,
		hideComposer: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-[2rem] border border-warning/40 bg-card p-6 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setVerifiedOnly((v) => !v),
						className: cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors", verifiedOnly ? "bg-verified/15 text-verified" : "bg-warning-soft text-warning"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-2 rounded-full", verifiedOnly ? "bg-verified" : "bg-warning") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: verifiedOnly ? "কেবল যাচাইকৃত আপডেট" : "সব আপডেট দেখছেন"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						lang: "ta",
						className: "mt-3 text-xl font-bold",
						children: "নিরাপদ থাকুন, সংগঠিত থাকুন"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-[11px] uppercase tracking-[0.14em] text-muted-foreground",
						children: "Stay safe, stay organised"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setScopeOpen(true),
							className: "inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 text-xs font-semibold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5 text-primary" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: area.bn
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "text-[10px] uppercase tracking-wider text-muted-foreground",
									children: area.en
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/emergency",
							className: "inline-flex items-center gap-2 rounded-full bg-emergency px-3 py-2 text-xs font-bold text-emergency-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "জরুরি সহায়তা"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "text-[10px] uppercase tracking-wider opacity-80",
								children: "SOS"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center gap-2 rounded-2xl bg-surface px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, { className: cn("size-4 shrink-0", online ? "text-muted-foreground" : "text-warning") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-xs font-bold",
							children: online ? "অনলাইন · বার্তা সরাসরি যাচ্ছে" : "অফলাইন বার্তা কিউ সক্রিয়"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "en",
							className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
							children: [
								online ? "Online · sending live" : "Offline message queue active",
								" ·",
								" ",
								queued,
								" queued"
							]
						})] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-3",
				children: [
					{
						key: "route",
						bn: "নিরাপদ রুট",
						en: "Safe routes",
						icon: Route,
						v: counts.route
					},
					{
						key: "crowd",
						bn: "জনসমাগম",
						en: "Crowd updates",
						icon: Users,
						v: counts.crowd
					},
					{
						key: "announcement",
						bn: "ঘোষণা",
						en: "Announcements",
						icon: Megaphone,
						v: counts.announcement
					}
				].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => setFilter((f) => f === c.key ? "all" : c.key),
					className: cn("rounded-3xl border bg-card p-5 text-left shadow-card transition-all hover:-translate-y-0.5", filter === c.key ? "border-primary ring-2 ring-primary/20" : "border-border"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 place-items-center rounded-2xl bg-brand-soft text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(c.icon, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "mt-3 block text-2xl font-bold text-primary",
							children: toBnNumber(c.v)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-sm font-semibold",
							children: c.bn
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
							children: c.en
						})
					]
				}, c.en))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
					active: filter === "all",
					onClick: () => setFilter("all"),
					bn: "সব",
					en: "All"
				}), KIND_ORDER.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
					active: filter === k,
					onClick: () => setFilter(k),
					bn: PROTEST_KINDS[k].bn,
					en: PROTEST_KINDS[k].en
				}, k))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mt-5 space-y-3 pb-24",
				children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid place-items-center rounded-3xl border border-border bg-card py-14",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-5 animate-spin text-primary" })
				}) : visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-dashed border-border bg-card p-8 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "ta",
						className: "text-sm font-bold",
						children: "এই ফিল্টারে কোনো আপডেট নেই"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-xs text-muted-foreground",
						children: "No updates match this filter yet"
					})]
				}) : visible.map((u) => {
					const Icon = KIND_ICON[u.kind];
					const t = relativeTime(u.created_at);
					const mine = confirmed.has(u.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-3xl border border-border bg-card p-5 shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-2 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-[10px] font-bold text-primary",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: PROTEST_KINDS[u.kind].bn
									})]
								}), u.verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-verified",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-3.5" }), " Verified"]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-bold uppercase tracking-wider text-warning",
									children: "Unverified"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								lang: "ta",
								className: "text-base font-bold",
								children: u.title_bn
							}),
							u.title_en && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								lang: "en",
								className: "text-xs font-medium text-muted-foreground",
								children: u.title_en
							}),
							u.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-foreground/80",
								children: u.body
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground",
								children: [
									u.place && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3" }),
											" ",
											u.place
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: t.bn
									}),
									u.author && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										lang: "ta",
										children: ["· ", u.author.bn]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									onClick: () => void handleConfirm(u),
									className: cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors", mine ? "border-verified bg-verified/10 text-verified" : "border-border text-muted-foreground hover:text-primary"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: mine ? "নিশ্চিত করেছেন" : "আমিও দেখেছি"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										lang: "ta",
										children: [toBnNumber(u.confirmations), " জন নিশ্চিত করেছেন"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										lang: "en",
										children: [
											" · ",
											u.confirmations,
											" confirmations"
										]
									})]
								})]
							})
						]
					}, u.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				onClick: () => setComposerOpen(true),
				"aria-label": "নতুন আপডেট / Post update",
				className: "fixed bottom-24 right-20 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3.5 font-bold text-primary-foreground shadow-lg lg:bottom-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-5" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "text-sm",
						children: "আপডেট দিন"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "text-[10px] uppercase tracking-wider opacity-80",
						children: "Post update"
					})
				]
			}),
			composerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpdateComposer, {
				onClose: () => setComposerOpen(false),
				onSubmit: handleSubmit,
				areaBn: area.bn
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
			})
		]
	});
}
function FilterChip({ active, onClick, bn, en }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick,
		className: cn("shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors", active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			lang: "ta",
			children: bn
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			lang: "en",
			className: "ml-1.5 text-[10px] uppercase tracking-wider opacity-70",
			children: en
		})]
	});
}
function UpdateComposer({ onClose, onSubmit, areaBn }) {
	const [kind, setKind] = (0, import_react.useState)("route");
	const [titleBn, setTitleBn] = (0, import_react.useState)("");
	const [titleEn, setTitleEn] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	const [place, setPlace] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const submit = async () => {
		if (!titleBn.trim()) {
			toast.error("বাংলা শিরোনাম দিন · Bangla headline required");
			return;
		}
		setSending(true);
		try {
			await onSubmit({
				kind,
				title_bn: titleBn,
				title_en: titleEn,
				body,
				place
			});
		} finally {
			setSending(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 p-0 backdrop-blur-sm sm:items-center sm:p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] border border-border bg-card p-6 shadow-xl sm:rounded-[2rem]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						lang: "ta",
						className: "text-lg font-bold",
						children: "প্রতিবাদ আপডেট দিন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						lang: "en",
						className: "text-[11px] uppercase tracking-[0.14em] text-muted-foreground",
						children: ["Post a protest update · ", areaBn]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: onClose,
						"aria-label": "বন্ধ / Close",
						className: "rounded-full p-2 text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex flex-wrap gap-2",
					children: KIND_ORDER.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setKind(k),
						className: cn("rounded-full border px-3 py-2 text-xs font-semibold", kind === k ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: PROTEST_KINDS[k].bn
						})
					}, k))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-4 block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "text-xs font-bold",
						children: "বাংলা শিরোনাম *"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: titleBn,
						onChange: (e) => setTitleBn(e.target.value),
						placeholder: "যেমন: শাহবাগে বিকল্প নিরাপদ রুট",
						className: "mt-1 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground",
						children: "English headline"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: titleEn,
						onChange: (e) => setTitleEn(e.target.value),
						placeholder: "Alternate safe route at Shahbagh",
						className: "mt-1 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "text-xs font-bold",
						children: "বিস্তারিত · Details"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: body,
						onChange: (e) => setBody(e.target.value),
						rows: 3,
						className: "mt-1 w-full resize-none rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "mt-3 block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "text-xs font-bold",
						children: "স্থান · Place"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: place,
						onChange: (e) => setPlace(e.target.value),
						placeholder: "শাহবাগ · Shahbagh",
						className: "mt-1 w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => void submit(),
					disabled: sending,
					className: "mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 font-bold text-primary-foreground disabled:opacity-60",
					children: [
						sending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "প্রকাশ করুন"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "text-[11px] uppercase tracking-wider opacity-80",
							children: "Publish"
						})
					]
				})
			]
		})
	});
}
export { Protest as component };
