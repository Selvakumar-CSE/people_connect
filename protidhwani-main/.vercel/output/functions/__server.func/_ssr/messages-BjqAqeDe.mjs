import { E as supabase } from "./router-DOWvWpxr.mjs";
import { a as demoListMessages, c as findDemoPerson, d as isDemoPerson, f as isMissingSocialSchema, i as demoConversation, o as demoMarkRead, s as demoSendMessage, y as subscribeDemo } from "./PersonRow-B48qpaJp.mjs";
// node_modules/.nitro/vite/services/ssr/assets/messages-BjqAqeDe.js
var PERSON_SELECT = "id, full_name, full_name_bn, username, avatar_url, district";
/** Every message I am party to, newest first (capped for the inbox view). */
async function listMyMessages(meId, limit = 300) {
	const { data, error } = await supabase.from("messages").select("*").or(`sender_id.eq.${meId},recipient_id.eq.${meId}`).order("created_at", { ascending: false }).limit(limit);
	if (error) {
		if (isMissingSocialSchema(error)) return demoListMessages(meId);
		throw error;
	}
	return data ?? [];
}
/** Inbox: one row per conversation partner with last message + unread count. */
async function listThreads(meId) {
	const messages = await listMyMessages(meId);
	if (messages.length === 0) return [];
	const byPeer = /* @__PURE__ */ new Map();
	for (const m of messages) {
		const peerId = m.sender_id === meId ? m.recipient_id : m.sender_id;
		const entry = byPeer.get(peerId) ?? {
			last: m,
			unread: 0
		};
		if (new Date(m.created_at) > new Date(entry.last.created_at)) entry.last = m;
		if (m.recipient_id === meId && !m.read_at) entry.unread += 1;
		byPeer.set(peerId, entry);
	}
	const ids = [...byPeer.keys()];
	const people = /* @__PURE__ */ new Map();
	for (const id of ids) {
		const demo = findDemoPerson(id);
		if (demo) people.set(id, demo);
	}
	const realIds = ids.filter((id) => !isDemoPerson(id));
	if (realIds.length) {
		const { data, error } = await supabase.from("profiles").select(PERSON_SELECT).in("id", realIds);
		if (error) throw error;
		for (const p of data ?? []) people.set(p.id, p);
	}
	return ids.map((id) => {
		const entry = byPeer.get(id);
		return {
			peer: people.get(id) ?? {
				id,
				full_name: null,
				full_name_bn: null,
				username: null,
				avatar_url: null,
				district: null
			},
			last: entry.last,
			unread: entry.unread
		};
	}).sort((a, b) => +new Date(b.last.created_at) - +new Date(a.last.created_at));
}
/** Full conversation with one person, oldest first. */
async function listConversation(meId, peerId) {
	const { data, error } = await supabase.from("messages").select("*").or(`and(sender_id.eq.${meId},recipient_id.eq.${peerId}),and(sender_id.eq.${peerId},recipient_id.eq.${meId})`).order("created_at", { ascending: true }).limit(500);
	if (error) {
		if (isMissingSocialSchema(error)) return demoConversation(meId, peerId);
		throw error;
	}
	return data ?? [];
}
async function getPerson(id) {
	const demo = findDemoPerson(id);
	if (demo) return demo;
	const { data, error } = await supabase.from("profiles").select(PERSON_SELECT).eq("id", id).maybeSingle();
	if (error) throw error;
	return data ?? null;
}
async function sendMessage(meId, peerId, body) {
	const trimmed = body.trim();
	if (!trimmed) throw new Error("বার্তা লিখুন · Write a message first");
	if (trimmed.length > 4e3) throw new Error("বার্তা ৪০০০ অক্ষরের কম হতে হবে · Message must be under 4000 characters");
	if (isDemoPerson(peerId)) return demoSendMessage(meId, peerId, trimmed);
	const { data, error } = await supabase.from("messages").insert({
		sender_id: meId,
		recipient_id: peerId,
		body: trimmed
	}).select("*").single();
	if (error) {
		if (isMissingSocialSchema(error)) return demoSendMessage(meId, peerId, trimmed);
		throw error;
	}
	return data;
}
/** Mark every unread message from this peer as read. */
async function markThreadRead(meId, peerId) {
	if (isDemoPerson(peerId)) {
		demoMarkRead(meId, peerId);
		return;
	}
	const { error } = await supabase.from("messages").update({ read_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("recipient_id", meId).eq("sender_id", peerId).is("read_at", null);
	if (error && !isMissingSocialSchema(error)) throw error;
}
/** Realtime: fires whenever a message I send or receive changes. */
function subscribeToMessages(meId, onChange) {
	const channel = supabase.channel(`dm-${meId}`).on("postgres_changes", {
		event: "*",
		schema: "public",
		table: "messages",
		filter: `recipient_id=eq.${meId}`
	}, onChange).on("postgres_changes", {
		event: "*",
		schema: "public",
		table: "messages",
		filter: `sender_id=eq.${meId}`
	}, onChange).subscribe();
	const unsubDemo = subscribeDemo(onChange);
	return () => {
		unsubDemo();
		supabase.removeChannel(channel);
	};
}
export { sendMessage as a, markThreadRead as i, listConversation as n, subscribeToMessages as o, listThreads as r, getPerson as t };
