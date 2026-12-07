import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as supabase } from "./router-DOWvWpxr.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/PersonRow-B48qpaJp.js
var import_jsx_runtime = require_jsx_runtime();
var DEMO_EVENT = "protidhwani:demo-social";
var DEMO_PEOPLE = [
	{
		id: "demo-rifat",
		full_name: "Rifat Hasan",
		full_name_bn: "রিফাত হাসান",
		username: "rifat",
		avatar_url: null,
		district: "Chennai"
	},
	{
		id: "demo-nusrat",
		full_name: "Nusrat Jahan",
		full_name_bn: "নুসরাত জাহান",
		username: "nusrat",
		avatar_url: null,
		district: "Chennai"
	},
	{
		id: "demo-tanvir",
		full_name: "Tanvir Ahmed",
		full_name_bn: "তানভীর আহমেদ",
		username: "tanvir",
		avatar_url: null,
		district: "Coimbatore"
	},
	{
		id: "demo-mim",
		full_name: "Mim Akter",
		full_name_bn: "মীম আক্তার",
		username: "mim",
		avatar_url: null,
		district: "Madurai"
	},
	{
		id: "demo-sabbir",
		full_name: "Sabbir Rahman",
		full_name_bn: "সাব্বির রহমান",
		username: "sabbir",
		avatar_url: null,
		district: "Tiruchirappalli"
	},
	{
		id: "demo-farhana",
		full_name: "Farhana Islam",
		full_name_bn: "ফারহানা ইসলাম",
		username: "farhana",
		avatar_url: null,
		district: "Salem"
	},
	{
		id: "demo-jubayer",
		full_name: "Jubayer Alam",
		full_name_bn: "জুবায়ের আলম",
		username: "jubayer",
		avatar_url: null,
		district: "Tirunelveli"
	},
	{
		id: "demo-ruma",
		full_name: "Ruma Begum",
		full_name_bn: "রুমা বেগম",
		username: "ruma",
		avatar_url: null,
		district: "Erode"
	}
];
/**
* Extra demo identities registered by feed datasets (community + civic demos)
* so tapping any author in a demo post opens a real, messageable profile.
*/
var registry = /* @__PURE__ */ new Map();
for (const person of [
	{
		id: "demo-rumana",
		full_name: "Rumana Devi",
		full_name_bn: "ருமனா தேவி",
		username: "rumana",
		avatar_url: null,
		district: "Chennai"
	},
	{
		id: "demo-traffic-unit",
		full_name: "City Traffic Unit",
		full_name_bn: "সিটি ট্রাফিক ইউনিট",
		username: "traffic",
		avatar_url: null,
		district: "Dhaka"
	},
	{
		id: "demo-afsana",
		full_name: "Afsana Mim",
		full_name_bn: "আফসানা মিম",
		username: "afsana",
		avatar_url: null,
		district: "Dhaka"
	},
	{
		id: "demo-legal-aid",
		full_name: "Citizen Legal Aid",
		full_name_bn: "নাগরিক আইন সহায়তা",
		username: "legalaid",
		avatar_url: null,
		district: "Dhaka"
	},
	{
		id: "demo-ward19",
		full_name: "Ward 19 Community",
		full_name_bn: "ওয়ার্ড ১৯ কমিউনিটি",
		username: "ward19",
		avatar_url: null,
		district: "Dhaka"
	},
	{
		id: "demo-user-1",
		full_name: "Nafisa Rahman",
		full_name_bn: "নাফিসা রহমান",
		username: "nafisa",
		avatar_url: null,
		district: "Dhaka"
	},
	{
		id: "demo-user-2",
		full_name: "Tanvir Hasan",
		full_name_bn: "তানভীর হাসান",
		username: "tanvir2",
		avatar_url: null,
		district: "Dhaka"
	},
	{
		id: "demo-user-3",
		full_name: "Sadia Islam",
		full_name_bn: "সাদিয়া ইসলাম",
		username: "sadia",
		avatar_url: null,
		district: "Dhaka"
	},
	{
		id: "demo-user-4",
		full_name: "Rubel Ahmed",
		full_name_bn: "রুবেল আহমেদ",
		username: "rubel",
		avatar_url: null,
		district: "Dhaka"
	}
]) registry.set(person.id, person);
function synthesizePerson(id) {
	const slug = id.replace(/^demo-/, "").replace(/[-_]+/g, " ").trim();
	return {
		id,
		full_name: slug.replace(/\b\w/g, (c) => c.toUpperCase()) || "Citizen",
		full_name_bn: null,
		username: slug.replace(/\s+/g, ""),
		avatar_url: null,
		district: null
	};
}
function findDemoPerson(id) {
	const seeded = DEMO_PEOPLE.find((p) => p.id === id);
	if (seeded) return seeded;
	const registered = registry.get(id);
	if (registered) return registered;
	return id.startsWith("demo-") ? synthesizePerson(id) : null;
}
function isDemoPerson(id) {
	return id.startsWith("demo-");
}
var cache = /* @__PURE__ */ new Map();
function storageKey(meId) {
	return `protidhwani.demo-social.${meId || "guest"}`;
}
function minutesAgo(min) {
	return (/* @__PURE__ */ new Date(Date.now() - min * 6e4)).toISOString();
}
function link(meId, peerId, status, direction, ageMin) {
	return {
		id: `demo-link-${peerId}`,
		requester_id: direction === "out" ? meId : peerId,
		addressee_id: direction === "out" ? peerId : meId,
		status,
		created_at: minutesAgo(ageMin + 30),
		updated_at: minutesAgo(ageMin)
	};
}
function seed(meId) {
	const messages = [
		{
			id: "demo-msg-1",
			sender_id: "demo-rifat",
			recipient_id: meId,
			body: "ভাই, মিরপুর ১০ এ আজ রাস্তার আলো ঠিক হয়েছে? · Are the street lights fixed at Mirpur 10?",
			read_at: null,
			created_at: minutesAgo(58)
		},
		{
			id: "demo-msg-2",
			sender_id: meId,
			recipient_id: "demo-rifat",
			body: "দুইটা এখনো নষ্ট। আমি রিপোর্ট করেছি। · Two are still out, I filed a report.",
			read_at: minutesAgo(50),
			created_at: minutesAgo(54)
		},
		{
			id: "demo-msg-3",
			sender_id: "demo-rifat",
			recipient_id: meId,
			body: "ধন্যবাদ! কমিউনিটি পোস্টে সাপোর্ট দিলাম। · Thanks! I supported your community post.",
			read_at: null,
			created_at: minutesAgo(46)
		},
		{
			id: "demo-msg-4",
			sender_id: "demo-nusrat",
			recipient_id: meId,
			body: "আগামীকাল এলাকার নিরাপত্তা মিটিংয়ে আসছেন? · Joining tomorrow's area safety meeting?",
			read_at: null,
			created_at: minutesAgo(12)
		}
	];
	return {
		links: [
			link(meId, "demo-rifat", "accepted", "out", 240),
			link(meId, "demo-nusrat", "accepted", "in", 300),
			link(meId, "demo-tanvir", "accepted", "out", 720),
			link(meId, "demo-mim", "pending", "in", 20),
			link(meId, "demo-sabbir", "pending", "in", 90),
			link(meId, "demo-farhana", "pending", "out", 35)
		],
		messages
	};
}
function load(meId) {
	const cached = cache.get(meId);
	if (cached) return cached;
	let state = null;
	if (typeof window !== "undefined") try {
		const raw = window.localStorage.getItem(storageKey(meId));
		if (raw) state = JSON.parse(raw);
	} catch {
		state = null;
	}
	if (!state || !Array.isArray(state.links) || !Array.isArray(state.messages)) state = seed(meId);
	cache.set(meId, state);
	return state;
}
function save(meId, state) {
	cache.set(meId, state);
	if (typeof window !== "undefined") {
		try {
			window.localStorage.setItem(storageKey(meId), JSON.stringify(state));
		} catch {}
		window.dispatchEvent(new CustomEvent(DEMO_EVENT));
	}
}
/** Subscribe to any demo mutation (stands in for Supabase realtime). */
function subscribeDemo(onChange) {
	if (typeof window === "undefined") return () => {};
	const handler = () => onChange();
	window.addEventListener(DEMO_EVENT, handler);
	return () => window.removeEventListener(DEMO_EVENT, handler);
}
function demoListLinks(meId) {
	return [...load(meId).links].sort((a, b) => +new Date(b.updated_at) - +new Date(a.updated_at));
}
function demoFindLink(meId, peerId) {
	return load(meId).links.find((l) => l.requester_id === meId && l.addressee_id === peerId || l.requester_id === peerId && l.addressee_id === meId) ?? null;
}
function demoSearchPeople(meId, term) {
	const q = term.trim().toLowerCase();
	return DEMO_PEOPLE.filter((p) => p.id !== meId).filter((p) => {
		if (!q) return true;
		return [
			p.full_name,
			p.full_name_bn,
			p.username,
			p.district
		].filter(Boolean).some((v) => v.toLowerCase().includes(q));
	});
}
function demoSendFriendRequest(meId, peerId) {
	const state = load(meId);
	const existing = demoFindLink(meId, peerId);
	if (existing) {
		existing.status = existing.addressee_id === meId ? "accepted" : "pending";
		existing.updated_at = (/* @__PURE__ */ new Date()).toISOString();
		save(meId, state);
		return existing;
	}
	const created = link(meId, peerId, "pending", "out", 0);
	created.id = `demo-link-${peerId}-${Date.now()}`;
	state.links = [created, ...state.links];
	save(meId, state);
	return created;
}
function demoRespond(meId, id, status) {
	const state = load(meId);
	const found = state.links.find((l) => l.id === id);
	if (!found) throw new Error("অনুরোধ পাওয়া যায়নি · Request not found");
	found.status = status;
	found.updated_at = (/* @__PURE__ */ new Date()).toISOString();
	save(meId, state);
	return found;
}
function demoRemoveLink(meId, id) {
	const state = load(meId);
	state.links = state.links.filter((l) => l.id !== id);
	save(meId, state);
}
function demoListMessages(meId) {
	return [...load(meId).messages].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
}
function demoConversation(meId, peerId) {
	return load(meId).messages.filter((m) => m.sender_id === meId && m.recipient_id === peerId || m.sender_id === peerId && m.recipient_id === meId).sort((a, b) => +new Date(a.created_at) - +new Date(b.created_at));
}
var REPLIES = [
	"ঠিক আছে, আমি দেখছি। · Got it, I'm on it.",
	"ধন্যবাদ জানানোর জন্য! · Thanks for letting me know!",
	"আমি এলাকার গ্রুপে জানিয়ে দিচ্ছি। · I'll share this with the area group.",
	"চলুন কাল একসাথে রিপোর্ট করি। · Let's file the report together tomorrow."
];
function demoSendMessage(meId, peerId, body) {
	const state = load(meId);
	const msg = {
		id: `demo-msg-${Date.now()}`,
		sender_id: meId,
		recipient_id: peerId,
		body: body.trim(),
		read_at: null,
		created_at: (/* @__PURE__ */ new Date()).toISOString()
	};
	state.messages = [...state.messages, msg];
	save(meId, state);
	if (typeof window !== "undefined") window.setTimeout(() => {
		const s = load(meId);
		s.messages = [...s.messages, {
			id: `demo-msg-${Date.now()}-r`,
			sender_id: peerId,
			recipient_id: meId,
			body: REPLIES[Math.floor(Math.random() * REPLIES.length)],
			read_at: null,
			created_at: (/* @__PURE__ */ new Date()).toISOString()
		}];
		s.messages = s.messages.map((m) => m.sender_id === meId && m.recipient_id === peerId && !m.read_at ? {
			...m,
			read_at: (/* @__PURE__ */ new Date()).toISOString()
		} : m);
		save(meId, s);
	}, 1600);
	return msg;
}
function demoMarkRead(meId, peerId) {
	const state = load(meId);
	let changed = false;
	state.messages = state.messages.map((m) => {
		if (m.recipient_id === meId && m.sender_id === peerId && !m.read_at) {
			changed = true;
			return {
				...m,
				read_at: (/* @__PURE__ */ new Date()).toISOString()
			};
		}
		return m;
	});
	if (changed) save(meId, state);
}
var PERSON_SELECT = "id, full_name, full_name_bn, username, avatar_url, district";
/** True when the social schema (supabase/social.sql) has not been applied yet. */
function isMissingSocialSchema(error) {
	const err = error;
	if (!err) return false;
	if (err.code === "42P01" || err.code === "PGRST205") return true;
	return /relation .*(friend_requests|messages).* does not exist|could not find the table/i.test(err.message ?? "");
}
function personName(p) {
	if (!p) return {
		bn: "অজানা",
		en: "Unknown"
	};
	const en = p.full_name ?? (p.username ? `@${p.username}` : "Protidhwani user");
	return {
		bn: p.full_name_bn ?? en,
		en
	};
}
function stateFor(link, meId) {
	if (!link) return "none";
	if (link.status === "accepted") return "friends";
	if (link.status === "declined") return "declined";
	if (link.status === "blocked") return "declined";
	return link.requester_id === meId ? "outgoing" : "incoming";
}
/** Every friend link that touches me, newest first. */
async function listLinks(meId) {
	const { data, error } = await supabase.from("friend_requests").select("*").or(`requester_id.eq.${meId},addressee_id.eq.${meId}`).order("updated_at", { ascending: false });
	if (error) {
		if (isMissingSocialSchema(error)) return demoListLinks(meId);
		throw error;
	}
	return data ?? [];
}
async function peopleByIds(ids) {
	if (ids.length === 0) return /* @__PURE__ */ new Map();
	const map = /* @__PURE__ */ new Map();
	for (const id of ids) {
		const demo = DEMO_PEOPLE.find((p) => p.id === id);
		if (demo) map.set(id, demo);
	}
	const realIds = ids.filter((id) => !isDemoPerson(id));
	if (realIds.length) {
		const { data, error } = await supabase.from("profiles").select(PERSON_SELECT).in("id", realIds);
		if (error) throw error;
		for (const p of data ?? []) map.set(p.id, p);
	}
	return map;
}
/** One round-trip view of my whole social graph. */
async function getSocialGraph(meId) {
	const links = await listLinks(meId);
	const demo = links.some((l) => isDemoPerson(l.requester_id) || isDemoPerson(l.addressee_id));
	const peerIds = links.map((l) => l.requester_id === meId ? l.addressee_id : l.requester_id);
	const people = await peopleByIds([...new Set(peerIds)]);
	const friends = [];
	const incoming = [];
	const outgoing = [];
	const byPeer = /* @__PURE__ */ new Map();
	for (const link of links) {
		const peerId = link.requester_id === meId ? link.addressee_id : link.requester_id;
		byPeer.set(peerId, link);
		const person = people.get(peerId);
		if (!person) continue;
		const state = stateFor(link, meId);
		const entry = {
			...person,
			link,
			state
		};
		if (state === "friends") friends.push(entry);
		else if (state === "incoming") incoming.push(entry);
		else if (state === "outgoing") outgoing.push(entry);
	}
	return {
		demo,
		friends,
		incoming,
		outgoing,
		byPeer
	};
}
/** People search by name (bn/en), username or district — excludes me. */
async function searchPeople(meId, term) {
	const safe = term.trim().replace(/[%,()]/g, " ");
	let query = supabase.from("profiles").select(PERSON_SELECT).neq("id", meId).limit(30);
	if (safe) query = query.or(`full_name.ilike.%${safe}%,full_name_bn.ilike.%${safe}%,username.ilike.%${safe}%,district.ilike.%${safe}%`);
	let live = [];
	try {
		const { data, error } = await query;
		if (!error) live = data ?? [];
	} catch {
		live = [];
	}
	return live.length ? live : demoSearchPeople(meId, term);
}
/** Send (or re-send after a decline) a friend request. */
async function sendFriendRequest(meId, peerId) {
	const existing = await findLink(meId, peerId);
	if (existing) {
		if (existing.status === "accepted") return existing;
		if (existing.addressee_id === meId) return respondToRequest(existing.id, "accepted", meId);
		return updateLink(existing.id, "pending", meId);
	}
	if (isDemoPerson(peerId)) return demoSendFriendRequest(meId, peerId);
	const { data, error } = await supabase.from("friend_requests").insert({
		requester_id: meId,
		addressee_id: peerId,
		status: "pending"
	}).select("*").single();
	if (error) {
		if (isMissingSocialSchema(error)) return demoSendFriendRequest(meId, peerId);
		throw error;
	}
	return data;
}
async function findLink(meId, peerId) {
	const { data, error } = await supabase.from("friend_requests").select("*").or(`and(requester_id.eq.${meId},addressee_id.eq.${peerId}),and(requester_id.eq.${peerId},addressee_id.eq.${meId})`).maybeSingle();
	if (error) {
		if (isMissingSocialSchema(error)) return demoFindLink(meId, peerId);
		throw error;
	}
	return data ?? null;
}
function isDemoLinkId(id) {
	return id.startsWith("demo-link-");
}
async function updateLink(id, status, meId = "") {
	if (isDemoLinkId(id)) return demoRespond(meId, id, status === "declined" ? "declined" : "accepted");
	const { data, error } = await supabase.from("friend_requests").update({
		status,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}).eq("id", id).select("*").single();
	if (error) throw error;
	return data;
}
/** Accept or decline an incoming request. */
async function respondToRequest(id, status, meId = "") {
	return updateLink(id, status, meId);
}
/** Cancel my outgoing request, or unfriend an existing friend. */
async function removeLink(id, meId = "") {
	if (isDemoLinkId(id)) {
		demoRemoveLink(meId, id);
		return;
	}
	const { error } = await supabase.from("friend_requests").delete().eq("id", id);
	if (error) throw error;
}
/** Live updates whenever any friend link that touches me changes. */
function subscribeToFriendLinks(meId, onChange) {
	const channel = supabase.channel(`friend-links-${meId}`).on("postgres_changes", {
		event: "*",
		schema: "public",
		table: "friend_requests",
		filter: `requester_id=eq.${meId}`
	}, onChange).on("postgres_changes", {
		event: "*",
		schema: "public",
		table: "friend_requests",
		filter: `addressee_id=eq.${meId}`
	}, onChange).subscribe();
	const unsubDemo = subscribeDemo(onChange);
	return () => {
		unsubDemo();
		supabase.removeChannel(channel);
	};
}
function Avatar({ person, size = 44 }) {
	const name = personName(person);
	const initial = (name.bn || name.en).trim().charAt(0);
	return person.avatar_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: person.avatar_url,
		alt: `${name.bn} ${name.en}`,
		width: size,
		height: size,
		loading: "lazy",
		className: "shrink-0 rounded-full object-cover",
		style: {
			width: size,
			height: size
		}
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": true,
		className: "grid shrink-0 place-items-center rounded-full bg-primary/10 font-bold text-primary",
		style: {
			width: size,
			height: size,
			fontSize: size * .4
		},
		children: initial || "?"
	});
}
function PersonRow({ person, meta, actions, className }) {
	const name = personName(person);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex items-center gap-3 rounded-2xl border border-border bg-card p-3", className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/u/$userId",
				params: { userId: person.id },
				"aria-label": `${name.bn} ${name.en}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, { person })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/u/$userId",
					params: { userId: person.id },
					className: "block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "ta",
						className: "truncate text-sm font-semibold hover:text-primary",
						children: name.bn
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						lang: "en",
						className: "truncate text-xs text-muted-foreground",
						children: [name.en, person.district ? ` · ${person.district}` : ""]
					})]
				}), meta ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-1 text-xs text-muted-foreground",
					children: meta
				}) : null]
			}),
			actions ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex shrink-0 items-center gap-2",
				children: actions
			}) : null
		]
	});
}
/** Shown when friends/messages are running on the built-in demo network. */
function DemoNotice() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			lang: "ta",
			className: "font-semibold",
			children: "নমুনা প্রতিবেশী দেখানো হচ্ছে"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			lang: "en",
			className: "mt-1 text-xs text-muted-foreground",
			children: "Live accounts are active. Some of your connections are sample neighbours kept on this device — friend requests and messages with real Protidhwani accounts sync to your account everywhere."
		})]
	});
}
export { sendFriendRequest as _, demoListMessages as a, subscribeToFriendLinks as b, findDemoPerson as c, isDemoPerson as d, isMissingSocialSchema as f, searchPeople as g, respondToRequest as h, demoConversation as i, findLink as l, removeLink as m, DemoNotice as n, demoMarkRead as o, personName as p, PersonRow as r, demoSendMessage as s, Avatar as t, getSocialGraph as u, stateFor as v, subscribeDemo as y };
