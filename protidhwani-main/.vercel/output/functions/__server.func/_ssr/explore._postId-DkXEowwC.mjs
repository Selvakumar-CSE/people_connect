import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { Ft as BadgeCheck, R as MessageCircle, S as Send, V as MapPin, b as Share2, bt as Clock, rt as Heart } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { a as Route$3, c as kindMeta, l as postComments } from "./router-DOWvWpxr.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/explore._postId-DkXEowwC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var toneClass = {
	brand: "bg-brand-soft text-primary",
	emergency: "bg-emergency-soft text-emergency",
	verified: "bg-verified-soft text-verified",
	warning: "bg-warning-soft text-warning"
};
var statusLabel = {
	verified: {
		bn: "যাচাইকৃত",
		en: "Verified",
		cls: "bg-verified-soft text-verified"
	},
	pending: {
		bn: "যাচাই চলছে",
		en: "Under review",
		cls: "bg-warning-soft text-warning"
	},
	disputed: {
		bn: "বিতর্কিত",
		en: "Disputed",
		cls: "bg-emergency-soft text-emergency"
	}
};
function PostDetail() {
	const { post } = Route$3.useLoaderData();
	const meta = kindMeta[post.kind];
	const status = statusLabel[post.status];
	const images = post.images ?? [];
	const seeded = (0, import_react.useMemo)(() => postComments[post.id] ?? postComments[post.id.split("-")[0]] ?? [], [post.id]);
	const [added, setAdded] = (0, import_react.useState)([]);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [supported, setSupported] = (0, import_react.useState)(false);
	const [lightbox, setLightbox] = (0, import_react.useState)(null);
	const [shared, setShared] = (0, import_react.useState)(false);
	const thread = [...seeded, ...added];
	const supportCount = post.support + (supported ? 1 : 0);
	const commentCount = post.comments + added.length;
	function submit(e) {
		e.preventDefault();
		const body = draft.trim();
		if (!body) return;
		setAdded((prev) => [...prev, {
			id: `local-${Date.now()}`,
			author: {
				bn: "আপনি",
				en: "You",
				initials: "আপ"
			},
			time: {
				bn: "এইমাত্র",
				en: "just now"
			},
			body: {
				bn: body,
				en: body
			}
		}]);
		setDraft("");
	}
	async function share() {
		const url = typeof window !== "undefined" ? window.location.href : "";
		try {
			if (navigator.share) await navigator.share({
				title: post.title.en,
				url
			});
			else await navigator.clipboard.writeText(url);
		} catch {}
		setShared(true);
		setTimeout(() => setShared(false), 2e3);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "পোস্ট বিস্তারিত",
			en: "Post detail"
		},
		showBack: true,
		hideComposer: true,
		showSearch: false,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-[1.75rem] border border-border bg-card p-5 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-base font-bold text-primary",
								children: post.author.initials
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										className: "truncate text-sm font-bold",
										children: post.author.bn
									}), post.author.verified && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-4 shrink-0 text-verified" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "block truncate text-[10px] uppercase tracking-wider text-muted-foreground",
									children: post.author.en
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: cn("shrink-0 rounded-full px-3 py-1.5 text-center", toneClass[meta.tone]),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block text-[11px] font-bold leading-none",
								children: meta.bn
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "block text-[8px] uppercase tracking-wider opacity-80",
								children: meta.en
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "font-medium",
									children: post.location.bn
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									lang: "en",
									className: "opacity-70",
									children: ["· ", post.location.en]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "font-medium",
									children: post.time.bn
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									lang: "en",
									className: "opacity-70",
									children: ["· ", post.time.en]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						lang: "ta",
						className: "mt-4 text-2xl font-bold leading-snug tracking-tight",
						children: post.title.bn
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "mt-1 text-sm font-medium text-muted-foreground",
						children: post.title.en
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "ta",
						className: "mt-4 text-[15px] leading-relaxed text-foreground/90",
						children: post.body.bn
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "mt-2 text-xs leading-relaxed text-muted-foreground",
						children: post.body.en
					}),
					images.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: cn("mt-4 grid gap-1.5 overflow-hidden rounded-2xl", images.length === 1 ? "grid-cols-1" : "grid-cols-2"),
						children: images.map((src, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setLightbox(i),
							className: cn("group/media relative aspect-square overflow-hidden bg-surface", images.length === 3 && i === 0 && "col-span-2"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src,
								alt: `${post.title.en} — ${i + 1}`,
								loading: "lazy",
								width: 1024,
								height: 1024,
								className: "size-full object-cover transition-transform duration-500 group-hover/media:scale-105"
							})
						}, src + i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: post.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "rounded-full border border-border bg-surface px-3 py-1 text-[11px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "ta",
								className: "font-semibold",
								children: ["#", t.bn]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "ml-1 text-muted-foreground",
								children: t.en
							})]
						}, t.en))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-surface px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block text-lg font-bold tabular-nums",
								children: supportCount.toLocaleString("bn-BD")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
								children: "Supports · সমর্থন"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-surface px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block text-lg font-bold tabular-nums",
								children: commentCount.toLocaleString("bn-BD")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
								children: "Comments · মন্তব্য"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-pressed": supported,
								onClick: () => setSupported((v) => !v),
								className: cn("flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:bg-brand-soft hover:text-primary", supported && "border-primary bg-brand-soft text-primary"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-4", supported && "fill-current") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										className: "font-semibold",
										children: "সমর্থন"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "en",
										className: "text-[10px] uppercase tracking-wider opacity-70",
										children: "Support"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: share,
								className: "flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:bg-brand-soft hover:text-primary",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										className: "font-semibold",
										children: shared ? "লিংক কপি হয়েছে" : "শেয়ার"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "en",
										className: "text-[10px] uppercase tracking-wider opacity-70",
										children: shared ? "Copied" : "Share"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: cn("ml-auto flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold", status.cls),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-3.5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: status.bn
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										lang: "en",
										className: "opacity-70",
										children: ["· ", status.en]
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 rounded-[1.75rem] border border-border bg-card p-5 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						lang: "ta",
						className: "flex items-center gap-2 text-base font-bold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4 text-primary" }),
							"মন্তব্য (",
							commentCount.toLocaleString("bn-BD"),
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
						children: "Comments"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submit,
						className: "mt-4 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: draft,
							onChange: (e) => setDraft(e.target.value),
							placeholder: "মন্তব্য লিখুন · Write a comment",
							className: "min-w-0 flex-1 rounded-full border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: !draft.trim(),
							"aria-label": "মন্তব্য পাঠান / Send comment",
							className: "grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-40",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3",
						children: [thread.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-3 rounded-2xl bg-surface p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-sm font-bold text-primary",
								children: c.author.initials
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex flex-wrap items-baseline gap-x-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												lang: "ta",
												className: "text-sm font-bold",
												children: c.author.bn
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												lang: "en",
												className: "text-[10px] uppercase tracking-wider text-muted-foreground",
												children: c.author.en
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												lang: "ta",
												className: "text-[10px] text-muted-foreground",
												children: ["· ", c.time.bn]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										lang: "ta",
										className: "mt-1 text-sm leading-relaxed text-foreground/90",
										children: c.body.bn
									}),
									c.body.en !== c.body.bn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										lang: "en",
										className: "mt-0.5 text-xs leading-relaxed text-muted-foreground",
										children: c.body.en
									})
								]
							})]
						}, c.id)), thread.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "rounded-2xl border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "font-semibold",
								children: "প্রথম মন্তব্যটি করুন"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "ml-1",
								children: "· Be the first to comment"
							})]
						})]
					})
				]
			}),
			lightbox !== null && images[lightbox] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[120] grid place-items-center bg-foreground/90 p-4",
				role: "dialog",
				"aria-modal": "true",
				onClick: () => setLightbox(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: images[lightbox],
					alt: post.title.en,
					className: "max-h-[85vh] w-auto max-w-full rounded-2xl object-contain"
				})
			})
		]
	});
}
export { PostDetail as component };
