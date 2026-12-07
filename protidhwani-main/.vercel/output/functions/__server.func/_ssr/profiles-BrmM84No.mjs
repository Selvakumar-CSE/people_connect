import { E as supabase, x as AVATAR_BUCKET } from "./router-DOWvWpxr.mjs";
import { t as COMMUNITY_BUCKET } from "./community-DRYNSRR9.mjs";
// node_modules/.nitro/vite/services/ssr/assets/profiles-BrmM84No.js
/** Read the signed-in user's profile. Returns null when the row does not exist yet. */
async function getProfile(userId) {
	const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).maybeSingle();
	if (error) throw error;
	return data;
}
/** Create-or-update the caller's own profile row (RLS: id = auth.uid()). */
async function upsertProfile(userId, input) {
	const { data, error } = await supabase.from("profiles").upsert({
		id: userId,
		...input,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}).select("*").single();
	if (error) throw error;
	return data;
}
/**
* Upload an avatar and return its public URL.
* Uses XHR against the Storage REST endpoint so we can report real upload
* progress. Prefers the dedicated `avatars` bucket and falls back to the
* community bucket when it does not exist. Every object path starts with the
* user id so the storage RLS policies (`foldername(name)[1] = auth.uid()`)
* accept the write.
*/
async function uploadAvatar(userId, file, onProgress) {
	const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
	const name = `${crypto.randomUUID()}.${ext}`;
	const attempts = [{
		bucket: AVATAR_BUCKET,
		path: `${userId}/${name}`
	}, {
		bucket: COMMUNITY_BUCKET,
		path: `${userId}/avatars/${name}`
	}];
	const { data: sessionData } = await supabase.auth.getSession();
	const token = sessionData.session?.access_token;
	if (!token) throw new Error("লগইন প্রয়োজন · You must be signed in to upload");
	const baseUrl = "https://lwtaqrrtrhfnowodpmhh.supabase.co";
	const apiKey = "sb_publishable_VE1qut-f0-ukmj0Un28ucA_St_6lmm-";
	let lastError = null;
	for (const { bucket, path } of attempts) try {
		await new Promise((resolve, reject) => {
			const xhr = new XMLHttpRequest();
			xhr.open("POST", `${baseUrl}/storage/v1/object/${bucket}/${path}`);
			xhr.setRequestHeader("Authorization", `Bearer ${token}`);
			xhr.setRequestHeader("apikey", apiKey);
			xhr.setRequestHeader("x-upsert", "false");
			xhr.setRequestHeader("cache-control", "3600");
			if (file.type) xhr.setRequestHeader("content-type", file.type);
			xhr.upload.onprogress = (event) => {
				if (event.lengthComputable) onProgress?.(Math.round(event.loaded / event.total * 100));
			};
			xhr.onerror = () => reject(/* @__PURE__ */ new Error("নেটওয়ার্ক সমস্যা · Network error while uploading"));
			xhr.onload = () => {
				if (xhr.status >= 200 && xhr.status < 300) return resolve();
				let message = `Upload failed (${xhr.status})`;
				try {
					const parsed = JSON.parse(xhr.responseText);
					message = parsed.message ?? parsed.error ?? message;
				} catch {}
				reject(new Error(message));
			};
			xhr.send(file);
		});
		onProgress?.(100);
		return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
	} catch (error) {
		lastError = error;
		const message = error instanceof Error ? error.message : String(error);
		if (!/bucket not found/i.test(message)) throw error;
		onProgress?.(0);
	}
	throw lastError;
}
/** Counts of the user's civic contributions (head-only queries, no rows fetched). */
async function getProfileStats(userId) {
	const count = async (table) => {
		const { count, error } = await supabase.from(table).select("id", {
			count: "exact",
			head: true
		}).eq("user_id", userId);
		if (error) throw error;
		return count ?? 0;
	};
	const [posts, supports, comments, complaints] = await Promise.all([
		count("posts"),
		count("post_supports"),
		count("post_comments"),
		count("complaints")
	]);
	return {
		posts,
		supports,
		comments,
		complaints
	};
}
export { upsertProfile as i, getProfileStats as n, uploadAvatar as r, getProfile as t };
