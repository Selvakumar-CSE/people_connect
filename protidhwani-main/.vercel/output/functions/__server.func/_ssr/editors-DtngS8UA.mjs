import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Ft as BadgeCheck, r as Users, ut as Eye, xt as ClipboardCheck } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/editors-DtngS8UA.js
var import_jsx_runtime = require_jsx_runtime();
var desks = [
	{
		bn: "ঢাকা ডেস্ক",
		en: "Dhaka desk",
		members: 14,
		focus: "Traffic, utilities, harassment reports"
	},
	{
		bn: "চট্টগ্রাম ডেস্ক",
		en: "Chattogram desk",
		members: 9,
		focus: "Port area, waterlogging, safety"
	},
	{
		bn: "উত্তরাঞ্চল ডেস্ক",
		en: "Northern desk",
		members: 7,
		focus: "Flood, agriculture, local governance"
	},
	{
		bn: "জাতীয় ফ্যাক্ট-চেক",
		en: "National fact-check",
		members: 11,
		focus: "Viral claims, images, official notices"
	}
];
var standard = [
	{
		bn: "দুইটি স্বাধীন সূত্র",
		en: "Two independent sources",
		d: "Every verified label needs at least two independent confirmations."
	},
	{
		bn: "মূল প্রমাণ",
		en: "Original evidence",
		d: "Photos and videos are checked for origin, date and location before publishing."
	},
	{
		bn: "স্বার্থের দ্বন্দ্ব",
		en: "Conflict of interest",
		d: "Editors recuse themselves from reports involving their own ward or employer."
	},
	{
		bn: "সংশোধন নীতি",
		en: "Corrections policy",
		d: "Mistakes are corrected publicly with a visible edit note, never silently deleted."
	}
];
function EditorsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "সম্পাদক দল",
			en: "Community Editors"
		},
		showBack: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-border bg-card p-6 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5 rounded-full bg-verified/10 px-2.5 py-1 text-xs font-semibold text-verified",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-3.5" }), " যাচাই দল · Verification team"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm leading-relaxed text-muted-foreground",
					children: "Protidhwani has no newsroom. Reports are reviewed by volunteer editors from the same districts they cover — teachers, students, lawyers, journalists and first responders who give a few hours a week to keep civic information trustworthy."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2",
				children: desks.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-card p-5 shadow-card",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-base font-bold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "bn",
									children: d.bn
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: d.en
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3.5" }),
								" ",
								d.members
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: d.focus
					})]
				}, d.en))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 rounded-3xl border border-border bg-card p-6 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "flex items-center gap-2 text-lg font-bold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "size-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "bn",
							children: "যাচাই মানদণ্ড"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Verification standard"
						})
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-3 text-sm text-muted-foreground",
					children: standard.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-semibold text-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "bn",
									children: s.bn
								}),
								" ",
								"— ",
								s.en,
								"."
							]
						}),
						" ",
						s.d
					] }, s.en))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 rounded-3xl border border-border bg-card p-6 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 text-lg font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-5 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "bn",
								children: "সম্পাদক হতে চান?"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Join the team"
							})
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Write to us with your district, the topics you can review and roughly how many hours a week you can give."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "mailto:ragibkuet@gmail.com?subject=Protidhwani%20editor%20application",
							className: "rounded-2xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform active:scale-95",
							children: "আবেদন করুন · Apply by email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/trust-safety",
							className: "rounded-2xl border border-border px-4 py-2.5 text-sm font-semibold transition-transform active:scale-95",
							children: "ট্রাস্ট ও নিরাপত্তা · Trust & safety"
						})]
					})
				]
			})
		]
	});
}
export { EditorsPage as component };
