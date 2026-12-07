import { C as Search, u as TrendingUp } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { t as PostCard } from "./PostCard-i3Y4OVjc.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as quickActions, u as posts } from "./router-DOWvWpxr.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as TodosPanel } from "./TodosPanel-mddlTAER.mjs";
// node_modules/.nitro/vite/services/ssr/assets/dashboard-DsXUxjcC.js
var import_jsx_runtime = require_jsx_runtime();
var toneRing = {
	emergency: "bg-emergency-soft text-emergency",
	brand: "bg-brand-soft text-primary",
	verified: "bg-verified-soft text-verified",
	warning: "bg-warning-soft text-warning"
};
/**
* Quick actions.
* Mobile: a compact one-line horizontally scrollable menu bar so the feed
* starts high on the page. Desktop (sm+): the original card grid.
*/
function QuickActionsBar() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-5 sm:mt-7",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						lang: "ta",
						className: "text-base font-bold",
						children: "দ্রুত পদক্ষেপ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
						children: "Quick Actions"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "en",
					className: "shrink-0 text-[9px] uppercase tracking-wider text-muted-foreground sm:hidden",
					children: "Swipe →"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "-mx-4 mt-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:hidden [&::-webkit-scrollbar]:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "flex w-max items-stretch gap-2",
					children: quickActions.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: a.to,
						className: "flex w-[76px] flex-col items-center gap-1.5 rounded-2xl border border-border bg-card px-2 py-2.5 shadow-card transition-transform active:scale-95",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("grid size-9 shrink-0 place-items-center rounded-xl text-base", toneRing[a.tone]),
							children: a.icon
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "line-clamp-2 text-center text-[10px] font-bold leading-tight",
							children: a.bn
						})]
					}) }, a.en))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 hidden gap-3 sm:grid sm:grid-cols-4",
				children: quickActions.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: a.to,
					className: "group flex min-h-28 flex-col justify-between rounded-3xl border border-border bg-card p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift active:scale-95",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("grid size-10 place-items-center rounded-2xl text-lg transition-transform group-hover:scale-110", toneRing[a.tone]),
						children: a.icon
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-3 block min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block truncate text-sm font-bold",
							children: a.bn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block truncate text-[9px] uppercase tracking-wider text-muted-foreground",
							children: a.en
						})]
					})]
				}, a.en))
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "প্রতিধ্বনি",
			en: "Protidhwani"
		},
		showSearch: false,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-[2rem] border border-border bg-card p-6 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "ta",
						className: "text-2xl font-bold tracking-tight",
						children: "இனிய காலை, குடிமகன்"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "mt-1 text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground",
						children: "Good morning, citizen"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-5 flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3.5 focus-within:border-primary/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground",
							placeholder: "பகுதி, சம்பவம் அல்லது வாகனம் தேடுங்கள் · Search",
							lang: "ta"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 grid grid-cols-3 gap-3",
						children: [
							{
								bn: "আজকের রিপোর্ট",
								en: "Reports today",
								v: "১,২৪৮"
							},
							{
								bn: "যাচাইকৃত",
								en: "Verified",
								v: "৮৯%"
							},
							{
								bn: "সক্রিয় সতর্কতা",
								en: "Active alerts",
								v: "১৭"
							}
						].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-surface px-3 py-3 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "block text-lg font-bold text-primary tabular-nums",
									children: s.v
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
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickActionsBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodosPanel, { compact: true })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							lang: "ta",
							className: "text-base font-bold",
							children: "কমিউনিটি ফিড"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
							children: "Community Feed"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex shrink-0 items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[11px] font-semibold text-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "সরাসরি"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 space-y-4",
					children: posts.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.id))
				})]
			})
		]
	});
}
export { Home as component };
