import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Ft as BadgeCheck, P as Paperclip, R as MessageCircle, V as MapPin, _ as ShieldQuestionMark, bt as Clock, rt as Heart, y as ShieldAlert } from "../_libs/lucide-react.mjs";
import { t as AuthorLink } from "./AuthorLink-DBWWRKtv.mjs";
import { c as kindMeta } from "./router-DOWvWpxr.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/PostCard-i3Y4OVjc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var toneClass = {
	brand: "bg-brand-soft text-primary",
	emergency: "bg-emergency-soft text-emergency",
	verified: "bg-verified-soft text-verified",
	warning: "bg-warning-soft text-warning"
};
var levelLabel = {
	critical: {
		bn: "অতি জরুরি",
		en: "Critical"
	},
	high: {
		bn: "উচ্চ",
		en: "High"
	},
	moderate: {
		bn: "মাঝারি",
		en: "Moderate"
	}
};
function PostCard({ post }) {
	const meta = kindMeta[post.kind];
	const images = post.images ?? [];
	const [lightbox, setLightbox] = (0, import_react.useState)(null);
	const [supported, setSupported] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: cn("group rounded-[1.75rem] border border-border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift", post.kind === "emergency" && "border-emergency/30"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthorLink, {
					userId: post.author.id,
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
								className: "truncate text-sm font-bold group-hover/author:text-primary",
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
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "font-medium",
						children: post.time.bn
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/explore/$postId",
				params: { postId: post.id },
				className: "mt-4 block transition-colors hover:text-primary",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					lang: "ta",
					className: "text-lg font-bold leading-snug tracking-tight",
					children: post.title.bn
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				lang: "en",
				className: "mt-1 text-sm font-medium text-muted-foreground",
				children: post.title.en
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				lang: "ta",
				className: "mt-3 text-sm leading-relaxed text-foreground/85",
				children: post.body.bn
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				lang: "en",
				className: "mt-1 text-xs leading-relaxed text-muted-foreground",
				children: post.body.en
			}),
			post.level && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-center gap-2 rounded-2xl bg-emergency-soft px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4 shrink-0 text-emergency" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						lang: "ta",
						className: "block text-xs font-bold text-emergency",
						children: ["জরুরি মাত্রা: ", levelLabel[post.level].bn]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						lang: "en",
						className: "block text-[10px] uppercase tracking-wider text-emergency/70",
						children: ["Emergency level: ", levelLabel[post.level].en]
					})]
				})]
			}),
			images.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("mt-4 grid gap-1.5 overflow-hidden rounded-2xl", images.length === 1 && "grid-cols-1", images.length >= 2 && "grid-cols-2"),
				children: images.slice(0, 4).map((src, i) => {
					const extra = i === 3 && images.length > 4 ? images.length - 4 : 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setLightbox(i),
						className: cn("group/media relative aspect-square overflow-hidden bg-surface", images.length === 3 && i === 0 && "col-span-2"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src,
							alt: `${post.title.en} — ${i + 1}`,
							loading: "lazy",
							width: 1024,
							height: 1024,
							className: "size-full object-cover transition-transform duration-500 group-hover/media:scale-105"
						}), extra > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "absolute inset-0 grid place-items-center bg-foreground/60 text-xl font-bold text-background",
							children: ["+", extra]
						})]
					}, src + i);
				})
			}),
			lightbox !== null && images[lightbox] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-[120] grid place-items-center bg-foreground/90 p-4",
				onClick: () => setLightbox(null),
				role: "dialog",
				"aria-modal": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: images[lightbox],
					alt: post.title.en,
					className: "max-h-[85vh] w-auto max-w-full rounded-2xl object-contain"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: [post.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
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
				}, t.en)), post.evidence ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-[11px] text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "size-3" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "ta",
							className: "font-semibold",
							children: [post.evidence, "টি প্রমাণ"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							children: "Evidence"
						})
					]
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-border pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-pressed": supported,
						onClick: () => setSupported((v) => !v),
						className: cn("flex items-center gap-1.5 rounded-full px-3 py-2 text-sm transition-colors hover:bg-brand-soft hover:text-primary", supported && "bg-brand-soft text-primary"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-4", supported && "fill-current") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold tabular-nums",
								children: (post.support + (supported ? 1 : 0)).toLocaleString("bn-BD")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "text-xs text-muted-foreground",
								children: "সমর্থন"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/explore/$postId",
						params: { postId: post.id },
						className: "flex items-center gap-1.5 rounded-full px-3 py-2 text-sm transition-colors hover:bg-brand-soft hover:text-primary",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold tabular-nums",
								children: post.comments.toLocaleString("bn-BD")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "text-xs text-muted-foreground",
								children: "মন্তব্য"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold", post.status === "verified" && "bg-verified-soft text-verified", post.status === "pending" && "bg-warning-soft text-warning", post.status === "disputed" && "bg-emergency-soft text-emergency"),
					children: [post.status === "verified" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldQuestionMark, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						children: post.status === "verified" ? "যাচাইকৃত" : post.status === "pending" ? "যাচাই চলছে" : "বিতর্কিত"
					})]
				})]
			})
		]
	});
}
export { PostCard as t };
