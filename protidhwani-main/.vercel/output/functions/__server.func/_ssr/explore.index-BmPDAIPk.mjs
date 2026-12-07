import { o as __toESM } from "../_runtime.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { t as PostCard } from "./PostCard-i3Y4OVjc.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { C as Search, V as MapPin, pt as Earth } from "../_libs/lucide-react.mjs";
import { s as feedPosts } from "./router-DOWvWpxr.mjs";
// node_modules/.nitro/vite/services/ssr/assets/explore.index-BmPDAIPk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Placeholder that mirrors the PostCard layout (avatar + meta, title, body,
* 1:1 media, action row) so the feed does not jump while the next page loads.
*/
function PostCardSkeleton({ withMedia = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"aria-hidden": "true",
		className: "animate-pulse overflow-hidden rounded-[2rem] border border-border bg-card p-5 shadow-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "size-11 shrink-0 rounded-2xl bg-surface" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3.5 w-32 rounded-full bg-surface" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-2.5 w-20 rounded-full bg-surface" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-6 w-16 rounded-full bg-surface" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-4 w-[85%] rounded-full bg-surface" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-3 w-[70%] rounded-full bg-surface" })]
			}),
			withMedia && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 aspect-square w-full rounded-2xl bg-surface" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex items-center gap-2",
				children: [
					64,
					64,
					56
				].map((w, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: cn("h-8 rounded-full bg-surface"),
					style: { width: w }
				}, i))
			})
		]
	});
}
function PostCardSkeletonList({ count }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "status",
		"aria-live": "polite",
		"aria-busy": "true",
		"aria-label": "আরও পোস্ট লোড হচ্ছে · Loading more posts",
		className: "space-y-4",
		children: Array.from({ length: Math.max(1, count) }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCardSkeleton, { withMedia: i % 2 === 0 }, i))
	});
}
var chips = [
	{
		bn: "সব",
		en: "All",
		match: () => true
	},
	{
		bn: "যাচাইকৃত",
		en: "Verified",
		match: (p) => p.status === "verified"
	},
	{
		bn: "জরুরি",
		en: "Emergency",
		match: (p) => p.kind === "emergency"
	},
	{
		bn: "ভুল তথ্য",
		en: "Misinformation",
		match: (p) => p.status !== "verified"
	},
	{
		bn: "অধিকার",
		en: "Rights",
		match: (p) => p.kind === "rights"
	},
	{
		bn: "নিখোঁজ",
		en: "Missing",
		match: (p) => p.kind === "missing"
	}
];
var PAGE_SIZE = 6;
function Explore() {
	const [active, setActive] = (0, import_react.useState)("All");
	const [query, setQuery] = (0, import_react.useState)("");
	const [page, setPage] = (0, import_react.useState)(1);
	const [loadingMore, setLoadingMore] = (0, import_react.useState)(false);
	const sentinelRef = (0, import_react.useRef)(null);
	const listRef = (0, import_react.useRef)(null);
	const timerRef = (0, import_react.useRef)(null);
	const filterKey = `${active}::${query.trim().toLowerCase()}`;
	const keyRef = (0, import_react.useRef)(filterKey);
	const [renderedKey, setRenderedKey] = (0, import_react.useState)(filterKey);
	if (renderedKey !== filterKey) {
		keyRef.current = filterKey;
		if (timerRef.current !== null) {
			window.clearTimeout(timerRef.current);
			timerRef.current = null;
		}
		setRenderedKey(filterKey);
		setPage(1);
		setLoadingMore(false);
	}
	const matches = (0, import_react.useMemo)(() => {
		const chip = chips.find((c) => c.en === active) ?? chips[0];
		const term = query.trim().toLowerCase();
		return feedPosts.filter((p) => {
			if (!chip.match(p)) return false;
			if (!term) return true;
			return [
				p.title.bn,
				p.title.en,
				p.body.bn,
				p.body.en,
				p.location.bn,
				p.location.en,
				...p.tags.flatMap((t) => [t.bn, t.en])
			].some((v) => v.toLowerCase().includes(term));
		});
	}, [active, query]);
	(0, import_react.useEffect)(() => {
		const el = listRef.current;
		if (!el) return;
		const top = el.getBoundingClientRect().top + window.scrollY - 12;
		if (window.scrollY > top) window.scrollTo({
			top,
			behavior: "auto"
		});
	}, [filterKey]);
	(0, import_react.useEffect)(() => () => {
		if (timerRef.current !== null) window.clearTimeout(timerRef.current);
	}, []);
	const visible = (0, import_react.useMemo)(() => {
		const seen = /* @__PURE__ */ new Set();
		return matches.slice(0, page * PAGE_SIZE).filter((p) => {
			if (seen.has(p.id)) return false;
			seen.add(p.id);
			return true;
		});
	}, [matches, page]);
	const hasMore = visible.length < matches.length;
	const pendingCount = Math.min(PAGE_SIZE, matches.length - visible.length);
	const loadMore = (0, import_react.useCallback)(() => {
		const startedFor = keyRef.current;
		setLoadingMore((busy) => {
			if (busy) return busy;
			timerRef.current = window.setTimeout(() => {
				timerRef.current = null;
				if (keyRef.current !== startedFor) return;
				setPage((p) => p + 1);
				setLoadingMore(false);
			}, 350);
			return true;
		});
	}, []);
	(0, import_react.useEffect)(() => {
		const el = sentinelRef.current;
		if (!el || !hasMore) return;
		const io = new IntersectionObserver((entries) => {
			if (entries.some((e) => e.isIntersecting)) loadMore();
		}, { rootMargin: "320px 0px" });
		io.observe(el);
		return () => io.disconnect();
	}, [
		hasMore,
		loadMore,
		filterKey
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "অন্বেষণ",
			en: "Explore"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mb-4 flex items-start gap-3 rounded-[1.75rem] border border-border bg-card p-4 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-10 shrink-0 place-items-center rounded-2xl bg-brand-soft text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "ta",
							className: "text-sm font-bold",
							children: "সারা দেশের ফিড"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "text-[10px] uppercase tracking-wider text-muted-foreground",
							children: "Nationwide · reports from every district"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/community",
						search: { post: void 0 },
						className: "flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-[11px] font-bold text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "আমার এলাকা"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-center gap-2 rounded-full border border-border bg-card px-4 py-3 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (e) => setQuery(e.target.value),
					placeholder: "খুঁজুন · Search reports, areas, tags",
					className: "w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]",
				children: chips.map((c) => {
					const count = feedPosts.filter((p) => c.match(p)).length;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setActive(c.en),
						className: cn("shrink-0 rounded-full border px-4 py-2 text-left transition-all active:scale-95", active === c.en ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/40"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "ta",
							className: "block text-xs font-bold leading-none",
							children: [
								c.bn,
								" (",
								count,
								")"
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[9px] uppercase tracking-wider opacity-70",
							children: c.en
						})]
					}, c.en);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 rounded-[2rem] border border-border bg-card p-5 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						lang: "ta",
						className: "text-base font-bold",
						children: "কাছের সতর্কতা"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
						children: "Nearby Alerts"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-3",
						children: [
							{
								bn: "ধানমন্ডিতে জলাবদ্ধতা",
								en: "Waterlogging in Dhanmondi",
								tone: "warning"
							},
							{
								bn: "উত্তরায় ছিনতাইয়ের রিপোর্ট",
								en: "Snatching reported in Uttara",
								tone: "emergency"
							},
							{
								bn: "সদরঘাটে যাচাইকৃত ত্রাণ কেন্দ্র",
								en: "Verified relief centre at Sadarghat",
								tone: "verified"
							}
						].map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 rounded-2xl bg-surface px-4 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("size-2.5 shrink-0 rounded-full", a.tone === "warning" && "bg-warning", a.tone === "emergency" && "bg-emergency pulse-ring", a.tone === "verified" && "bg-verified") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "block truncate text-sm font-semibold",
									children: a.bn
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "block truncate text-[10px] uppercase tracking-wider text-muted-foreground",
									children: a.en
								})]
							})]
						}, a.en))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				ref: listRef,
				className: "mt-5 space-y-4",
				children: [
					visible.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.id)),
					hasMore && loadingMore && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCardSkeletonList, { count: pendingCount }),
					hasMore && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: sentinelRef,
						className: "py-2",
						children: loadingMore ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "mr-2 text-xs normal-case tracking-normal",
								children: "আরও পোস্ট লোড হচ্ছে…"
							}), "Loading more posts"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-[2rem] border border-border bg-card px-6 py-6 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									lang: "ta",
									className: "text-sm font-bold",
									children: "আরও পোস্ট আছে"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									lang: "en",
									className: "mt-1 text-[10px] uppercase tracking-wider text-muted-foreground",
									children: [matches.length - visible.length, " more reports"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: loadMore,
									className: "mt-4 rounded-full border border-border px-5 py-2 text-xs font-semibold transition-colors hover:border-primary/50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "আরও দেখুন"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "en",
										className: "ml-1.5 text-[10px] uppercase tracking-wider text-muted-foreground",
										children: "Load more"
									})]
								})
							]
						})
					}),
					!hasMore && visible.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "py-4 text-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "mr-2 text-xs normal-case tracking-normal",
							children: "সব পোস্ট দেখা হয়েছে"
						}), "End of feed"]
					}),
					visible.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-[2rem] border border-dashed border-border bg-card px-6 py-10 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "ta",
							className: "text-sm font-bold",
							children: "কোনো ফলাফল পাওয়া যায়নি"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "mt-1 text-[11px] uppercase tracking-wider text-muted-foreground",
							children: "No matching reports"
						})]
					})
				]
			})
		]
	});
}
export { Explore as component };
