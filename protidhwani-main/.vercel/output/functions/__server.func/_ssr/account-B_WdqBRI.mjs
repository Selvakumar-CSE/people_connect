import { o as __toESM } from "../_runtime.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { K as LoaderCircle, U as LogOut, c as Upload } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Button } from "./button-CROVVTTZ.mjs";
import { t as Input } from "./input-BPXRsllN.mjs";
import { t as Label } from "./label-C2cjnS6I.mjs";
import { t as Textarea } from "./textarea-m4fVi3FC.mjs";
import { E as supabase, b as useAuth, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { i as upsertProfile, r as uploadAvatar, t as getProfile } from "./profiles-BrmM84No.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/account-B_WdqBRI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AccountPage() {
	const { user } = useAuth();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const userId = user?.id ?? "";
	const profileQuery = useQuery({
		queryKey: ["profile", userId],
		queryFn: () => getProfile(userId),
		enabled: Boolean(userId)
	});
	const [form, setForm] = (0, import_react.useState)({
		full_name_bn: "",
		full_name: "",
		username: "",
		phone: "",
		district: "",
		bio: "",
		avatar_url: ""
	});
	const [uploading, setUploading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const p = profileQuery.data;
		if (!p) return;
		setForm({
			full_name_bn: p.full_name_bn ?? "",
			full_name: p.full_name ?? "",
			username: p.username ?? "",
			phone: p.phone ?? "",
			district: p.district ?? "",
			bio: p.bio ?? "",
			avatar_url: p.avatar_url ?? ""
		});
	}, [profileQuery.data]);
	const saveMutation = useMutation({
		mutationFn: () => upsertProfile(userId, {
			full_name_bn: form.full_name_bn || null,
			full_name: form.full_name || null,
			username: form.username || null,
			phone: form.phone || null,
			district: form.district || null,
			bio: form.bio || null,
			avatar_url: form.avatar_url || null
		}),
		onSuccess: () => {
			toast.success("প্রোফাইল সংরক্ষিত — Profile saved");
			queryClient.invalidateQueries({ queryKey: ["profile", userId] });
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	async function handleAvatar(event) {
		const file = event.target.files?.[0];
		if (!file || !userId) return;
		setUploading(true);
		try {
			const url = await uploadAvatar(userId, file);
			setForm((prev) => ({
				...prev,
				avatar_url: url
			}));
			toast.success("ছবি আপলোড হয়েছে — Image uploaded");
		} catch (error) {
			const message = getErrorMessage(error);
			toast.error(/bucket not found/i.test(message) ? "ছবি স্টোরেজ প্রস্তুত নয় · Image storage is not set up yet (avatars bucket missing)" : message);
		} finally {
			setUploading(false);
			event.target.value = "";
		}
	}
	async function handleSignOut() {
		await queryClient.cancelQueries();
		queryClient.clear();
		await supabase.auth.signOut();
		navigate({
			to: "/",
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "আমার প্রোফাইল",
			en: "My account"
		},
		subtitle: user?.email ?? void 0,
		showSearch: false,
		hideComposer: true,
		showBack: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "mb-6 flex items-start justify-end gap-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				size: "sm",
				onClick: handleSignOut,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					children: "লগআউট"
				})]
			})
		}), profileQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " লোড হচ্ছে — Loading profile…"]
		}) : profileQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "alert",
			className: "rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive",
			children: getErrorMessage(profileQuery.error)
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "space-y-5 rounded-3xl border border-border bg-card p-5 sm:p-6",
			onSubmit: (e) => {
				e.preventDefault();
				saveMutation.mutate();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "size-16 overflow-hidden rounded-2xl bg-secondary",
						children: form.avatar_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: form.avatar_url,
							alt: "Profile avatar",
							className: "size-full object-cover",
							loading: "lazy"
						}) : null
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm font-medium hover:bg-secondary",
						children: [
							uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "ছবি আপলোড"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-70",
								children: "Upload"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "file",
								accept: "image/*",
								className: "hidden",
								onChange: handleAvatar,
								disabled: uploading
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "full_name_bn",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "নাম (বাংলা)"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Name (Bangla)"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "full_name_bn",
							lang: "ta",
							value: form.full_name_bn,
							onChange: (e) => setForm({
								...form,
								full_name_bn: e.target.value
							}),
							className: "mt-1.5"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "full_name",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "নাম (ইংরেজি)"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Name (English)"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "full_name",
							value: form.full_name,
							onChange: (e) => setForm({
								...form,
								full_name: e.target.value
							}),
							className: "mt-1.5"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "username",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "ইউজারনেম"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Username"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "username",
							value: form.username,
							onChange: (e) => setForm({
								...form,
								username: e.target.value
							}),
							className: "mt-1.5"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "phone",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "মোবাইল"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Phone"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "phone",
							value: form.phone,
							onChange: (e) => setForm({
								...form,
								phone: e.target.value
							}),
							className: "mt-1.5"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "district",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "জেলা"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "District"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "district",
								value: form.district,
								onChange: (e) => setForm({
									...form,
									district: e.target.value
								}),
								className: "mt-1.5"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "bio",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "পরিচিতি"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Bio"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "bio",
								rows: 3,
								value: form.bio,
								onChange: (e) => setForm({
									...form,
									bio: e.target.value
								}),
								className: "mt-1.5"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						disabled: saveMutation.isPending,
						children: [
							saveMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "সংরক্ষণ"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-70",
								children: "Save"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/complaints",
						className: "text-sm font-semibold text-primary hover:underline",
						children: "আমার অভিযোগ My complaints →"
					})]
				})
			]
		})]
	});
}
export { AccountPage as component };
