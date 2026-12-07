import { o as __toESM } from "../_runtime.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { C as Search, Ct as CircleX, Et as CircleAlert, Ft as BadgeCheck, J as Link2, K as LoaderCircle, S as Send, _ as ShieldQuestionMark, _t as Crosshair, d as Trash2, k as Plus, wt as CircleQuestionMark } from "../_libs/lucide-react.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { t as BiText } from "./BiText-Dvc8eWLu.mjs";
import { t as Button } from "./button-CROVVTTZ.mjs";
import { t as Input } from "./input-BPXRsllN.mjs";
import { t as Label } from "./label-C2cjnS6I.mjs";
import { t as Textarea } from "./textarea-m4fVi3FC.mjs";
import { r as resolveNearestArea } from "./bd-areas-BrDbCfc9.mjs";
import { E as supabase, b as useAuth, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/verify-BbGUG-el.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SELECT = "*, claim_sources(*), claim_status_events(*)";
function sortClaim(claim) {
	return {
		...claim,
		claim_sources: [...claim.claim_sources ?? []].sort((a, b) => a.created_at.localeCompare(b.created_at)),
		claim_status_events: [...claim.claim_status_events ?? []].sort((a, b) => a.created_at.localeCompare(b.created_at))
	};
}
async function listMyClaims(userId) {
	const { data, error } = await supabase.from("verification_claims").select(SELECT).eq("user_id", userId).order("created_at", { ascending: false }).limit(50);
	if (error) throw error;
	return (data ?? []).map(sortClaim);
}
async function listPublicClaims() {
	const { data, error } = await supabase.from("verification_claims").select(SELECT).order("created_at", { ascending: false }).limit(30);
	if (error) throw error;
	return (data ?? []).map(sortClaim);
}
async function createClaim(userId, input) {
	const { sources, ...claim } = input;
	const { data, error } = await supabase.from("verification_claims").insert({
		...claim,
		user_id: userId
	}).select("*").single();
	if (error) throw error;
	const created = data;
	if (sources.length) {
		const { error: sourceError } = await supabase.from("claim_sources").insert(sources.map((source) => ({
			...source,
			claim_id: created.id,
			user_id: userId
		})));
		if (sourceError) throw sourceError;
	}
	const { data: full, error: readError } = await supabase.from("verification_claims").select(SELECT).eq("id", created.id).single();
	if (readError) throw readError;
	return sortClaim(full);
}
var STATUS_META = {
	submitted: {
		bn: "জমা হয়েছে",
		en: "Submitted",
		tone: "border-border bg-muted/50 text-muted-foreground",
		Icon: Send
	},
	reviewing: {
		bn: "যাচাই চলছে",
		en: "Under review",
		tone: "border-amber-400/40 bg-amber-400/10 text-amber-600",
		Icon: LoaderCircle
	},
	needs_more_info: {
		bn: "আরও তথ্য দরকার",
		en: "Needs more info",
		tone: "border-amber-400/40 bg-amber-400/10 text-amber-600",
		Icon: CircleQuestionMark
	},
	verified: {
		bn: "যাচাইকৃত",
		en: "Verified true",
		tone: "border-blue-500/40 bg-blue-500/10 text-blue-600",
		Icon: BadgeCheck
	},
	misleading: {
		bn: "বিভ্রান্তিকর",
		en: "Misleading",
		tone: "border-amber-500/40 bg-amber-500/10 text-amber-700",
		Icon: CircleAlert
	},
	false: {
		bn: "মিথ্যা",
		en: "False",
		tone: "border-red-500/40 bg-red-500/10 text-red-600",
		Icon: CircleX
	},
	unverifiable: {
		bn: "যাচাই অসম্ভব",
		en: "Unverifiable",
		tone: "border-border bg-muted/50 text-muted-foreground",
		Icon: ShieldQuestionMark
	}
};
var CATEGORIES = [
	{
		key: "news",
		bn: "সংবাদ",
		en: "News"
	},
	{
		key: "photo",
		bn: "ছবি/ভিডিও",
		en: "Photo / Video"
	},
	{
		key: "rumour",
		bn: "গুজব",
		en: "Rumour"
	},
	{
		key: "health",
		bn: "স্বাস্থ্য",
		en: "Health"
	},
	{
		key: "politics",
		bn: "রাজনীতি",
		en: "Politics"
	},
	{
		key: "scam",
		bn: "প্রতারণা",
		en: "Scam"
	}
];
var SOURCE_KINDS = [
	{
		key: "link",
		bn: "লিংক",
		en: "Link"
	},
	{
		key: "image",
		bn: "ছবি",
		en: "Image"
	},
	{
		key: "document",
		bn: "নথি",
		en: "Document"
	},
	{
		key: "witness",
		bn: "সাক্ষী",
		en: "Witness"
	}
];
function newSource() {
	return {
		key: Math.random().toString(36).slice(2),
		kind: "link",
		label: "",
		url: "",
		note: ""
	};
}
function StatusBadge({ status }) {
	const meta = STATUS_META[status];
	const Icon = meta.Icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold", meta.tone),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				lang: "ta",
				children: meta.bn
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "opacity-70",
				children: meta.en
			})
		]
	});
}
function formatWhen(iso) {
	return new Date(iso).toLocaleString("en-GB", {
		day: "2-digit",
		month: "short",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function ClaimCard({ claim }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-3xl border border-border bg-card p-5 shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					lang: "ta",
					className: "min-w-0 flex-1 text-base font-semibold leading-snug",
					children: claim.claim_text
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: claim.status })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-xs text-muted-foreground",
				children: [
					formatWhen(claim.created_at),
					claim.district ? ` · ${[claim.area, claim.district].filter(Boolean).join(", ")}` : "",
					` · REF ${claim.id.slice(0, 8).toUpperCase()}`
				]
			}),
			claim.context ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 whitespace-pre-wrap text-sm text-muted-foreground",
				children: claim.context
			}) : null,
			claim.claim_sources.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-2",
				children: claim.claim_sources.map((source) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-start gap-2 rounded-2xl border border-border bg-background px-3 py-2 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "mt-0.5 size-4 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate font-medium",
								children: source.label || source.url || source.kind
							}),
							source.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: source.url,
								target: "_blank",
								rel: "noreferrer noopener",
								className: "block truncate text-xs text-primary underline-offset-2 hover:underline",
								children: source.url
							}) : null,
							source.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: source.note
							}) : null
						]
					})]
				}, source.id))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setOpen((value) => !value),
				className: "mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-primary",
				children: open ? "টাইমলাইন লুকান · Hide timeline" : "স্ট্যাটাস টাইমলাইন · Status timeline"
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-4 space-y-4 border-l border-dashed border-border pl-5",
				children: claim.claim_status_events.map((event) => {
					const meta = STATUS_META[event.status];
					const Icon = meta.Icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: cn("absolute -left-[30px] grid size-6 place-items-center rounded-full border bg-background", meta.tone),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
								bn: meta.bn,
								en: meta.en,
								className: "text-sm"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-0.5 text-xs text-muted-foreground",
								children: [formatWhen(event.created_at), event.actor_label ? ` · ${event.actor_label}` : ""]
							}),
							event.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm",
								children: event.note
							}) : null
						]
					}, event.id);
				})
			}) : null
		]
	});
}
function VerifyPage() {
	const { user } = useAuth();
	const userId = user?.id ?? "";
	const queryClient = useQueryClient();
	const [tab, setTab] = (0, import_react.useState)("submit");
	const [claimText, setClaimText] = (0, import_react.useState)("");
	const [context, setContext] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)(null);
	const [place, setPlace] = (0, import_react.useState)("");
	const [geoDistrict, setGeoDistrict] = (0, import_react.useState)(null);
	const [geoArea, setGeoArea] = (0, import_react.useState)(null);
	const [locating, setLocating] = (0, import_react.useState)(false);
	const [sources, setSources] = (0, import_react.useState)([newSource()]);
	const [reference, setReference] = (0, import_react.useState)(null);
	const myClaims = useQuery({
		queryKey: [
			"claims",
			"mine",
			userId
		],
		queryFn: () => listMyClaims(userId),
		enabled: Boolean(userId)
	});
	const deskClaims = useQuery({
		queryKey: ["claims", "public"],
		queryFn: listPublicClaims,
		enabled: tab === "desk"
	});
	const cleanSources = (0, import_react.useMemo)(() => sources.filter((source) => (source.url ?? "").trim() || (source.note ?? "").trim() || (source.label ?? "").trim()).map((source) => ({
		kind: source.kind,
		label: (source.label ?? "").trim() || null,
		url: (source.url ?? "").trim() || null,
		note: (source.note ?? "").trim() || null
	})), [sources]);
	function detectLocation() {
		if (typeof navigator === "undefined" || !navigator.geolocation) {
			toast.error("এই ডিভাইসে লোকেশন নেই · Location unavailable on this device");
			return;
		}
		setLocating(true);
		navigator.geolocation.getCurrentPosition((position) => {
			const near = resolveNearestArea(position.coords.latitude, position.coords.longitude);
			setGeoDistrict(near?.district.en ?? null);
			setGeoArea(near?.union.en ?? null);
			setPlace([near?.union.en, near?.district.en].filter(Boolean).join(", "));
			setLocating(false);
			toast.success("এলাকা যুক্ত হয়েছে · Area attached");
		}, () => {
			setLocating(false);
			toast.error("লোকেশন পাওয়া যায়নি — এলাকা লিখুন · Location denied, type the area");
		}, {
			enableHighAccuracy: true,
			timeout: 1e4,
			maximumAge: 6e4
		});
	}
	const submit = useMutation({
		mutationFn: () => createClaim(userId, {
			claim_text: claimText.trim(),
			context: context.trim() || null,
			category,
			district: geoDistrict ?? (place.trim() || null),
			area: geoArea,
			sources: cleanSources
		}),
		onSuccess: (claim) => {
			setReference(claim.id);
			queryClient.invalidateQueries({ queryKey: ["claims"] });
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	function resetForm() {
		setClaimText("");
		setContext("");
		setCategory(null);
		setPlace("");
		setGeoArea(null);
		setGeoDistrict(null);
		setSources([newSource()]);
		setReference(null);
	}
	const valid = claimText.trim().length >= 10 && cleanSources.length > 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "তথ্য যাচাই",
			en: "Verify information"
		},
		hideComposer: true,
		showBack: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-5 grid grid-cols-3 gap-2 rounded-2xl border border-border bg-card p-1.5",
				children: [
					{
						key: "submit",
						bn: "দাবি জমা",
						en: "Submit"
					},
					{
						key: "mine",
						bn: "আমার দাবি",
						en: "My claims"
					},
					{
						key: "desk",
						bn: "যাচাই ডেস্ক",
						en: "Desk"
					}
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-pressed": tab === item.key,
					onClick: () => setTab(item.key),
					className: cn("rounded-xl px-3 py-2 text-center text-xs transition-colors", tab === item.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block text-sm font-semibold",
						children: item.bn
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-[10px] uppercase tracking-[0.1em] opacity-80",
						children: item.en
					})]
				}, item.key))
			}),
			tab === "submit" && reference ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-border bg-card p-6 text-center shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mx-auto grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-7" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
						as: "h2",
						bn: "দাবি যাচাইয়ের সারিতে গেছে",
						en: "Your claim is queued for verification",
						className: "mt-4 text-xl"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block",
							children: "যাচাই ডেস্ক প্রতিটি ধাপ টাইমলাইনে জানাবে।"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-xs",
							children: "The desk posts every step to your status timeline."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-4 inline-flex items-center gap-2 rounded-2xl border border-border bg-muted/40 px-4 py-2 font-mono text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "uppercase tracking-widest text-muted-foreground",
							children: "Ref"
						}), reference.slice(0, 8).toUpperCase()]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 grid gap-2 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							className: "rounded-2xl",
							onClick: () => {
								resetForm();
								setTab("mine");
							},
							children: "টাইমলাইন দেখুন · View timeline"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "rounded-2xl",
							onClick: resetForm,
							children: "আরেকটি দাবি · Submit another"
						})]
					})
				]
			}) : null,
			tab === "submit" && !reference ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "space-y-4",
				onSubmit: (event) => {
					event.preventDefault();
					if (!valid) {
						toast.error("দাবি ও অন্তত একটি সূত্র দিন · Add the claim and at least one source");
						return;
					}
					submit.mutate();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-3xl border border-border bg-card p-5 shadow-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
							bn: "কোন তথ্য যাচাই করতে চান?",
							en: "What should we verify?",
							className: "text-lg"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "claim-text",
									children: "দাবি · Claim"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "claim-text",
									value: claimText,
									rows: 3,
									maxLength: 600,
									onChange: (event) => setClaimText(event.target.value),
									placeholder: "যে দাবিটি ছড়াচ্ছে, হুবহু লিখুন · Write the circulating claim exactly",
									className: "mt-1.5 rounded-2xl"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "claim-context",
									children: "প্রেক্ষাপট · Context"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "claim-context",
									value: context,
									rows: 3,
									maxLength: 2e3,
									onChange: (event) => setContext(event.target.value),
									placeholder: "কোথায় দেখলেন, কারা ছড়াচ্ছে · Where you saw it and who is sharing",
									className: "mt-1.5 rounded-2xl"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "ধরন · Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 flex flex-wrap gap-2",
									children: CATEGORIES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": category === item.key,
										onClick: () => setCategory(category === item.key ? null : item.key),
										className: cn("rounded-full border px-3 py-1.5 text-xs transition-colors", category === item.key ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												lang: "ta",
												className: "font-semibold",
												children: item.bn
											}),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "opacity-70",
												children: item.en
											})
										]
									}, item.key))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "claim-place",
									children: "এলাকা · Area"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1.5 flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "claim-place",
										value: place,
										onChange: (event) => {
											setPlace(event.target.value);
											setGeoArea(null);
											setGeoDistrict(null);
										},
										placeholder: "জেলা / উপজেলা · District or upazila",
										className: "rounded-2xl"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "outline",
										className: "shrink-0 rounded-2xl",
										onClick: detectLocation,
										disabled: locating,
										children: locating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "size-4" })
									})]
								})] })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "rounded-3xl border border-border bg-card p-5 shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
								bn: "সূত্র যুক্ত করুন",
								en: "Attach sources",
								className: "text-lg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "অন্তত একটি সূত্র দিন · At least one source is required"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 space-y-3",
								children: sources.map((source, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-border p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [SOURCE_KINDS.map((kind) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												"aria-pressed": source.kind === kind.key,
												onClick: () => setSources((list) => list.map((item, i) => i === index ? {
													...item,
													kind: kind.key
												} : item)),
												className: cn("rounded-full border px-2.5 py-1 text-[11px] transition-colors", source.kind === kind.key ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														lang: "ta",
														className: "font-semibold",
														children: kind.bn
													}),
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "opacity-70",
														children: kind.en
													})
												]
											}, kind.key)), sources.length > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "সূত্র সরান / Remove source",
												onClick: () => setSources((list) => list.filter((_, i) => i !== index)),
												className: "ml-auto grid size-8 place-items-center rounded-full border border-border text-muted-foreground hover:text-destructive",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
											}) : null]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: source.label ?? "",
											onChange: (event) => setSources((list) => list.map((item, i) => i === index ? {
												...item,
												label: event.target.value
											} : item)),
											placeholder: "সূত্রের নাম · Source name",
											className: "mt-3 rounded-2xl"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: source.url ?? "",
											inputMode: "url",
											onChange: (event) => setSources((list) => list.map((item, i) => i === index ? {
												...item,
												url: event.target.value
											} : item)),
											placeholder: "https://…",
											className: "mt-2 rounded-2xl"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: source.note ?? "",
											onChange: (event) => setSources((list) => list.map((item, i) => i === index ? {
												...item,
												note: event.target.value
											} : item)),
											placeholder: "নোট · Note (optional)",
											className: "mt-2 rounded-2xl"
										})
									]
								}, source.key))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "outline",
								className: "mt-3 w-full rounded-2xl",
								onClick: () => setSources((list) => [...list, newSource()]),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "mr-1.5 size-4" }), "আরেকটি সূত্র · Add source"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						className: "w-full rounded-2xl",
						disabled: !valid || submit.isPending,
						children: [submit.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "mr-2 size-4" }), "যাচাইয়ের জন্য পাঠান · Send for verification"]
					})
				]
			}) : null,
			tab === "mine" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: myClaims.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-10 text-center text-sm text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto size-5 animate-spin" })
				}) : myClaims.data?.length ? myClaims.data.map((claim) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClaimCard, { claim }, claim.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-dashed border-border p-10 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "mx-auto size-6 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
						bn: "এখনো কোনো দাবি জমা দেননি",
						en: "You have not submitted a claim yet",
						className: "mt-3 text-sm"
					})]
				})
			}) : null,
			tab === "desk" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: deskClaims.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-10 text-center text-sm text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto size-5 animate-spin" })
				}) : deskClaims.data?.length ? deskClaims.data.map((claim) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClaimCard, { claim }, claim.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-3xl border border-dashed border-border p-10 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
						bn: "ডেস্কে এখনো কিছু নেই",
						en: "Nothing on the desk yet",
						className: "text-sm"
					})
				})
			}) : null
		]
	});
}
export { VerifyPage as component };
