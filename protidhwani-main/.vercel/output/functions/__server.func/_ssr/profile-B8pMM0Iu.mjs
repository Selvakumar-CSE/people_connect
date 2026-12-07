import { o as __toESM } from "../_runtime.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Dt as ChevronRight, Ft as BadgeCheck, K as LoaderCircle, M as Pencil, U as LogOut, W as LogIn, c as Upload, v as ShieldCheck } from "../_libs/lucide-react.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { t as Button } from "./button-CROVVTTZ.mjs";
import { t as Input } from "./input-BPXRsllN.mjs";
import { t as Label } from "./label-C2cjnS6I.mjs";
import { t as Textarea } from "./textarea-m4fVi3FC.mjs";
import { E as supabase, b as useAuth, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { d as listPosts } from "./community-DRYNSRR9.mjs";
import { i as upsertProfile, n as getProfileStats, r as uploadAvatar, t as getProfile } from "./profiles-BrmM84No.mjs";
import { t as toBnNumber } from "./bn-RD69e3AN.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/profile-B8pMM0Iu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function initials(name) {
	return name.trim().slice(0, 2) || "প্র";
}
function Profile() {
	const { user, loading: authLoading } = useAuth();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const userId = user?.id ?? "";
	const profileQuery = useQuery({
		queryKey: ["profile", userId],
		queryFn: () => getProfile(userId),
		enabled: Boolean(userId)
	});
	const statsQuery = useQuery({
		queryKey: ["profile-stats", userId],
		queryFn: () => getProfileStats(userId),
		enabled: Boolean(userId)
	});
	const myPostsQuery = useQuery({
		queryKey: ["my-posts", userId],
		queryFn: () => listPosts({
			mine: userId,
			sort: "recent"
		}),
		enabled: Boolean(userId)
	});
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [uploadPct, setUploadPct] = (0, import_react.useState)(0);
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [uploadError, setUploadError] = (0, import_react.useState)(null);
	const [pendingFile, setPendingFile] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)({
		full_name_bn: "",
		full_name: "",
		username: "",
		phone: "",
		district: "",
		bio: "",
		avatar_url: ""
	});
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
	(0, import_react.useEffect)(() => () => {
		if (preview) URL.revokeObjectURL(preview);
	}, [preview]);
	const saveMutation = useMutation({
		mutationFn: () => upsertProfile(userId, {
			full_name_bn: form.full_name_bn.trim() || null,
			full_name: form.full_name.trim() || null,
			username: form.username.trim() || null,
			phone: form.phone.trim() || null,
			district: form.district.trim() || null,
			bio: form.bio.trim() || null,
			avatar_url: form.avatar_url || null
		}),
		onSuccess: () => {
			toast.success("প্রোফাইল সংরক্ষিত · Profile saved");
			setEditing(false);
			queryClient.invalidateQueries({ queryKey: ["profile", userId] });
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	async function runUpload(file) {
		setUploading(true);
		setUploadPct(0);
		setUploadError(null);
		try {
			const url = await uploadAvatar(userId, file, setUploadPct);
			await upsertProfile(userId, { avatar_url: url });
			setForm((prev) => ({
				...prev,
				avatar_url: url
			}));
			setPendingFile(null);
			await queryClient.invalidateQueries({ queryKey: ["profile", userId] });
			toast.success("ছবি আপলোড হয়েছে · Photo uploaded");
		} catch (error) {
			const message = getErrorMessage(error);
			const friendly = /bucket not found/i.test(message) ? "ছবি স্টোরেজ প্রস্তুত নয় · Image storage is not set up yet" : /row-level security|unauthorized|jwt/i.test(message) ? "অনুমতি নেই · Permission denied — sign in again and retry" : message;
			setUploadError(friendly);
			toast.error(`${friendly} · আবার চেষ্টা করুন · Tap retry`);
		} finally {
			setUploading(false);
		}
	}
	async function handleAvatar(event) {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file || !userId) return;
		if (!file.type.startsWith("image/")) {
			toast.error("শুধু ছবি ফাইল · Only image files are allowed");
			return;
		}
		if (file.size > 5242880) {
			toast.error("ছবি ৫ এমবি-র কম হতে হবে · Image must be under 5 MB");
			return;
		}
		if (preview) URL.revokeObjectURL(preview);
		setPreview(URL.createObjectURL(file));
		setPendingFile(file);
		await runUpload(file);
	}
	async function handleSignOut() {
		await queryClient.cancelQueries();
		queryClient.clear();
		await supabase.auth.signOut();
		toast.success("লগআউট হয়েছে · Signed out");
		navigate({
			to: "/",
			replace: true
		});
	}
	if (authLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: {
			bn: "প্রোফাইল",
			en: "Profile"
		},
		showSearch: false,
		hideComposer: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 py-16 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " লোড হচ্ছে · Loading…"]
		})
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: {
			bn: "প্রোফাইল",
			en: "Profile"
		},
		showSearch: false,
		hideComposer: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-[2rem] border border-border bg-card p-8 text-center shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-auto grid size-14 place-items-center rounded-3xl bg-brand-soft text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "size-6" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					lang: "ta",
					className: "mt-4 text-lg font-bold",
					children: "প্রোফাইল দেখতে লগইন করুন"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					lang: "en",
					className: "mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground",
					children: "Sign in to view your civic profile"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/auth/login",
							search: { redirect: "/profile" },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "লগইন"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "opacity-70",
									children: "Login"
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/auth/signup",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "নিবন্ধন"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "opacity-70",
									children: "Sign up"
								})
							]
						})
					})]
				})
			]
		})
	});
	const profile = profileQuery.data;
	const nameBn = profile?.full_name_bn?.trim() || profile?.username?.trim() || "নাগরিক";
	const nameEn = profile?.full_name?.trim() || user.email || "Citizen";
	const stats = statsQuery.data;
	const verified = (stats?.posts ?? 0) + (stats?.complaints ?? 0) >= 3;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "প্রোফাইল",
			en: "Profile"
		},
		subtitle: profile?.district ?? void 0,
		showSearch: false,
		hideComposer: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-[2rem] border border-border bg-card p-6 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "relative grid size-16 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-3xl bg-brand-soft text-xl font-bold text-primary",
								children: [
									preview ?? form.avatar_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: preview ?? form.avatar_url,
										alt: `${nameEn} avatar`,
										className: `size-full object-cover transition-opacity ${uploading ? "opacity-60" : ""}`,
										loading: "lazy"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: initials(nameBn)
									}),
									uploading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "absolute inset-0 grid place-items-center bg-foreground/45 text-[10px] font-bold text-background",
										children: [uploadPct, "%"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute inset-x-0 bottom-0 grid h-5 place-items-center bg-foreground/60 text-background",
										children: uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-3" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										className: "hidden",
										onChange: handleAvatar,
										disabled: uploading,
										"aria-label": "ছবি আপলোড · Upload avatar"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											lang: "ta",
											className: "truncate text-lg font-bold",
											children: nameBn
										}), verified && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-5 shrink-0 text-verified" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										lang: "en",
										className: "block truncate text-[11px] uppercase tracking-[0.14em] text-muted-foreground",
										children: [nameEn, profile?.district ? ` · ${profile.district}` : ""]
									}),
									profile?.bio ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										lang: "ta",
										className: "mt-2 text-sm text-muted-foreground",
										children: profile.bio
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => setEditing((v) => !v),
								className: "shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "সম্পাদনা"
								})]
							})
						]
					}),
					uploading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-1.5 w-full overflow-hidden rounded-full bg-secondary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full bg-primary transition-[width] duration-200",
								style: { width: `${uploadPct}%` }
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1.5 text-[11px] text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "ছবি আপলোড হচ্ছে…"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									lang: "en",
									className: "uppercase tracking-wider",
									children: [
										"Uploading ",
										uploadPct,
										"%"
									]
								})
							]
						})]
					}),
					!uploading && uploadError && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-emergency/30 bg-emergency-soft px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "min-w-0 flex-1 text-xs font-semibold text-emergency",
							children: uploadError
						}), pendingFile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							size: "sm",
							variant: "outline",
							onClick: () => pendingFile && runUpload(pendingFile),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "আবার চেষ্টা"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "opacity-70",
									children: "Retry"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex items-center gap-2 rounded-2xl bg-verified-soft px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 shrink-0 text-verified" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "ta",
							className: "block text-xs font-bold text-verified",
							children: [
								verified ? "যাচাইকৃত নাগরিক" : "নতুন নাগরিক",
								" · স্তর",
								" ",
								toBnNumber(verified ? 2 : 1)
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "en",
							className: "block text-[10px] uppercase tracking-wider text-verified/70",
							children: [
								verified ? "Verified citizen" : "New citizen",
								" · Level ",
								verified ? 2 : 1
							]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4",
						children: [
							{
								bn: "পোস্ট",
								en: "Posts",
								v: stats?.posts
							},
							{
								bn: "রিপোর্ট",
								en: "Reports",
								v: stats?.complaints
							},
							{
								bn: "সমর্থন",
								en: "Support given",
								v: stats?.supports
							},
							{
								bn: "মন্তব্য",
								en: "Comments",
								v: stats?.comments
							}
						].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-surface px-3 py-3 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "block text-lg font-bold text-primary",
									children: statsQuery.isLoading ? "…" : toBnNumber(s.v ?? 0)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "block text-[11px] font-semibold",
									children: s.bn
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "block text-[9px] uppercase tracking-wider text-muted-foreground",
									children: s.en
								})
							]
						}, s.en))
					})
				]
			}),
			editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-5 space-y-4 rounded-[2rem] border border-border bg-card p-6 shadow-card",
				onSubmit: (e) => {
					e.preventDefault();
					saveMutation.mutate();
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "p_name_bn",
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
							id: "p_name_bn",
							lang: "ta",
							value: form.full_name_bn,
							onChange: (e) => setForm({
								...form,
								full_name_bn: e.target.value
							}),
							className: "mt-1.5"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "p_name",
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
							id: "p_name",
							value: form.full_name,
							onChange: (e) => setForm({
								...form,
								full_name: e.target.value
							}),
							className: "mt-1.5"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "p_username",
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
							id: "p_username",
							value: form.username,
							onChange: (e) => setForm({
								...form,
								username: e.target.value
							}),
							className: "mt-1.5"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "p_district",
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
							id: "p_district",
							value: form.district,
							onChange: (e) => setForm({
								...form,
								district: e.target.value
							}),
							className: "mt-1.5"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "p_phone",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "মোবাইল নম্বর"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Phone"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "p_phone",
							type: "tel",
							inputMode: "tel",
							placeholder: "01XXXXXXXXX",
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
								htmlFor: "p_bio",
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
								id: "p_bio",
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
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-3",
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
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "ghost",
						onClick: () => setEditing(false),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "বাতিল"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-70",
								children: "Cancel"
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 rounded-[2rem] border border-border bg-card p-6 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-baseline gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "text-base font-bold",
						children: "আমার পোস্ট"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "text-[10px] uppercase tracking-wider text-muted-foreground",
						children: "My posts"
					})]
				}), myPostsQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 flex items-center gap-2 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " লোড হচ্ছে · Loading…"]
				}) : (myPostsQuery.data?.length ?? 0) === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "এখনও কোনো পোস্ট নেই।"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/community",
							search: { post: void 0 },
							className: "font-semibold text-primary hover:underline",
							children: "প্রথম পোস্ট করুন · Create your first post"
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2",
					children: myPostsQuery.data.slice(0, 6).map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/community",
						search: { post: post.id },
						className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl bg-surface px-4 py-3 transition-colors hover:bg-secondary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block truncate text-sm font-semibold",
								children: post.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "en",
								className: "block truncate text-[10px] uppercase tracking-wider text-muted-foreground",
								children: [
									toBnNumber(post.support_count),
									" support ·",
									" ",
									toBnNumber(post.comment_count),
									" comments"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 shrink-0 text-muted-foreground" })]
					}) }, post.id))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mt-5 overflow-hidden rounded-[2rem] border border-border bg-card shadow-card",
				children: [
					{
						bn: "বন্ধুরা ও অনুরোধ",
						en: "Friends & requests",
						to: "/friends"
					},
					{
						bn: "বার্তা",
						en: "Messages",
						to: "/messages"
					},
					{
						bn: "আমার অভিযোগ",
						en: "My reports",
						to: "/complaints"
					},
					{
						bn: "অ্যাকাউন্ট সেটিংস",
						en: "Account settings",
						to: "/account"
					},
					{
						bn: "জরুরি যোগাযোগ",
						en: "Emergency contacts",
						to: "/emergency"
					},
					{
						bn: "অধিকার সহায়িকা",
						en: "Rights guide",
						to: "/rights"
					},
					{
						bn: "নিরাপত্তা মানচিত্র",
						en: "Safety map",
						to: "/map"
					}
				].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: r.to,
					className: "grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border px-5 py-4 text-left transition-colors last:border-0 hover:bg-secondary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block truncate text-sm font-semibold",
							children: r.bn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block truncate text-[10px] uppercase tracking-wider text-muted-foreground",
							children: r.en
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4 shrink-0 text-muted-foreground" })]
				}, r.en))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				className: "mt-5 w-full",
				onClick: handleSignOut,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						children: "লগআউট"
					}),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "opacity-70",
						children: "Sign out"
					})
				]
			})
		]
	});
}
export { Profile as component };
