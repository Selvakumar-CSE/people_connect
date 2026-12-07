import { E as supabase } from "./router-DOWvWpxr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/community-DRYNSRR9.js
var COMMUNITY_BUCKET = "community-images";
var AUTHOR_SELECT = "id, full_name, full_name_bn, username, avatar_url";
/** Public feed read — works signed-out (RLS: posts readable by everyone). */
async function listPosts(filters = {}) {
	let query = supabase.from("posts").select(`*, author:profiles!posts_user_id_fkey(${AUTHOR_SELECT})`).limit(60);
	if (filters.kind && filters.kind !== "all") query = query.eq("kind", filters.kind);
	if (filters.district) query = query.eq("district", filters.district);
	if (filters.mine) query = query.eq("user_id", filters.mine);
	const term = filters.search?.trim();
	if (term) {
		const safe = term.replace(/[%,()]/g, " ");
		query = query.or(`title.ilike.%${safe}%,title_en.ilike.%${safe}%,body.ilike.%${safe}%,body_en.ilike.%${safe}%,location.ilike.%${safe}%,district.ilike.%${safe}%`);
	}
	if (filters.sort === "top") query = query.order("support_count", { ascending: false });
	else if (filters.sort === "discussed") query = query.order("comment_count", { ascending: false });
	else query = query.order("created_at", { ascending: false });
	const { data, error } = await query;
	if (error) throw error;
	return data ?? [];
}
async function createPost(userId, input) {
	const { data, error } = await supabase.from("posts").insert({
		...input,
		user_id: userId
	}).select("*").single();
	if (error) throw error;
	return data;
}
async function updatePost(id, input) {
	const { data, error } = await supabase.from("posts").update({
		...input,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}).eq("id", id).select("*").single();
	if (error) throw error;
	return data;
}
async function deletePost(id) {
	const { error } = await supabase.from("posts").delete().eq("id", id);
	if (error) throw error;
}
/** Photo/video helpers — media lives in one `image_urls` column. */
var IMAGE_MAX_BYTES = 5242880;
var VIDEO_MAX_BYTES = 52428800;
var VIDEO_EXT = /\.(mp4|webm|mov|m4v|ogv|quicktime)(\?|$)/i;
function isVideoUrl(url) {
	return VIDEO_EXT.test(url);
}
/** Turn raw storage errors into actionable bilingual messages. */
function explainStorageError(message, isVideo) {
	const m = message.toLowerCase();
	if (m.includes("mime") || m.includes("content type") || m.includes("not supported")) return isVideo ? "স্টোরেজ বাকেট ভিডিও গ্রহণ করছে না · The community-images bucket does not allow video MIME types. Allow video/mp4, video/webm, video/quicktime (or clear the allowed list) in Storage settings." : "স্টোরেজ বাকেট এই ফাইল টাইপ গ্রহণ করছে না · This file type is not allowed by the community-images bucket.";
	if (m.includes("bucket not found")) return "স্টোরেজ বাকেট পাওয়া যায়নি · Storage bucket `community-images` is missing. Create it (public) in Supabase Storage.";
	if (m.includes("exceeded") || m.includes("maximum allowed size")) return "ফাইলটি বাকেটের সাইজ লিমিট ছাড়িয়েছে · File exceeds the bucket's file size limit (raise it to 50 MB for video).";
	return message;
}
/** Upload one file with real progress via the Storage REST endpoint. */
async function uploadOne(userId, file, token, onProgress) {
	const isVideo = file.type.startsWith("video/");
	const limit = isVideo ? VIDEO_MAX_BYTES : IMAGE_MAX_BYTES;
	if (file.size > limit) throw new Error(isVideo ? "ভিডিও ৫০ এমবি-র কম হতে হবে · Video must be under 50 MB" : "ছবি ৫ এমবি-র কম হতে হবে · Image must be under 5 MB");
	const ext = file.name.split(".").pop()?.toLowerCase() || (isVideo ? "mp4" : "jpg");
	const path = `${userId}/${crypto.randomUUID()}.${ext}`;
	const baseUrl = "https://lwtaqrrtrhfnowodpmhh.supabase.co";
	const apiKey = "sb_publishable_VE1qut-f0-ukmj0Un28ucA_St_6lmm-";
	await new Promise((resolve, reject) => {
		const xhr = new XMLHttpRequest();
		xhr.open("POST", `${baseUrl}/storage/v1/object/${COMMUNITY_BUCKET}/${path}`);
		xhr.setRequestHeader("Authorization", `Bearer ${token}`);
		xhr.setRequestHeader("apikey", apiKey);
		xhr.setRequestHeader("x-upsert", "false");
		xhr.setRequestHeader("cache-control", "3600");
		if (file.type) xhr.setRequestHeader("content-type", file.type);
		xhr.upload.onprogress = (event) => {
			if (event.lengthComputable) onProgress(Math.round(event.loaded / event.total * 100));
		};
		xhr.onerror = () => reject(/* @__PURE__ */ new Error("নেটওয়ার্ক সমস্যা · Network error while uploading"));
		xhr.onload = () => {
			if (xhr.status >= 200 && xhr.status < 300) return resolve();
			let message = `Upload failed (${xhr.status})`;
			try {
				const parsed = JSON.parse(xhr.responseText);
				message = parsed.message ?? parsed.error ?? message;
			} catch {}
			reject(new Error(explainStorageError(message, isVideo)));
		};
		xhr.send(file);
	});
	onProgress(100);
	return supabase.storage.from(COMMUNITY_BUCKET).getPublicUrl(path).data.publicUrl;
}
/**
* Upload community photos/videos into `community-images/<uid>/<uuid>.<ext>`.
* Reports per-file progress. Throws only after attempting every file, so the
* caller can keep the successful uploads and retry just the failed ones.
*/
async function uploadPostMedia(userId, files, onProgress) {
	const items = files.map((_, index) => ({
		index,
		status: "pending",
		percent: 0
	}));
	const emit = () => onProgress?.(items.map((item) => ({ ...item })));
	emit();
	const { data: sessionData } = await supabase.auth.getSession();
	const token = sessionData.session?.access_token;
	if (!token) throw new Error("লগইন প্রয়োজন · You must be signed in to upload");
	const failures = [];
	for (let i = 0; i < files.length; i += 1) {
		items[i].status = "uploading";
		emit();
		try {
			const url = await uploadOne(userId, files[i], token, (percent) => {
				items[i].percent = percent;
				emit();
			});
			items[i] = {
				index: i,
				status: "done",
				percent: 100,
				url
			};
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			items[i] = {
				index: i,
				status: "error",
				percent: 0,
				error: message
			};
			failures.push(message);
		}
		emit();
	}
	if (failures.length) throw new Error(failures[0]);
	return items.map((item) => item.url).filter(Boolean);
}
async function toggleSupport(postId, userId) {
	const { data: existing, error: readError } = await supabase.from("post_supports").select("id").eq("post_id", postId).eq("user_id", userId).maybeSingle();
	if (readError) throw readError;
	if (existing) {
		const { error } = await supabase.from("post_supports").delete().eq("id", existing.id);
		if (error) throw error;
		return "removed";
	}
	const { error } = await supabase.from("post_supports").insert({
		post_id: postId,
		user_id: userId
	});
	if (error) throw error;
	return "added";
}
async function listMySupportedPostIds(userId) {
	const { data, error } = await supabase.from("post_supports").select("post_id").eq("user_id", userId);
	if (error) throw error;
	return (data ?? []).map((row) => row.post_id);
}
async function listPostComments(postId) {
	const { data, error } = await supabase.from("post_comments").select(`*, author:profiles!post_comments_user_id_fkey(${AUTHOR_SELECT})`).eq("post_id", postId).order("created_at", { ascending: true });
	if (error) throw error;
	return data ?? [];
}
async function addPostComment(postId, userId, body) {
	const { data, error } = await supabase.from("post_comments").insert({
		post_id: postId,
		user_id: userId,
		body
	}).select("*").single();
	if (error) throw error;
	return data;
}
async function deletePostComment(id) {
	const { error } = await supabase.from("post_comments").delete().eq("id", id);
	if (error) throw error;
}
async function flagPost(postId, userId, reason) {
	const { error } = await supabase.from("post_flags").upsert({
		post_id: postId,
		user_id: userId,
		reason
	}, { onConflict: "post_id,user_id" });
	if (error) throw error;
}
async function listMyFlaggedPostIds(userId) {
	const { data, error } = await supabase.from("post_flags").select("post_id").eq("user_id", userId);
	if (error) throw error;
	return (data ?? []).map((row) => row.post_id);
}
export { deletePostComment as a, listMyFlaggedPostIds as c, listPosts as d, toggleSupport as f, deletePost as i, listMySupportedPostIds as l, uploadPostMedia as m, addPostComment as n, flagPost as o, updatePost as p, createPost as r, isVideoUrl as s, COMMUNITY_BUCKET as t, listPostComments as u };
