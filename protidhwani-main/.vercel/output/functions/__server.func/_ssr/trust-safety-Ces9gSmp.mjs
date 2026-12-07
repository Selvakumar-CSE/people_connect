import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { G as Lock, a as UserX, l as TriangleAlert, v as ShieldCheck } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/trust-safety-Ces9gSmp.js
var import_jsx_runtime = require_jsx_runtime();
var pillars = [
	{
		bn: "পরিচয় সুরক্ষা",
		en: "Reporter protection",
		icon: UserX,
		d: "You can post incidents anonymously. Your name and exact location are never attached to a public report unless you choose to add them."
	},
	{
		bn: "তথ্য নিরাপত্তা",
		en: "Data security",
		icon: Lock,
		d: "Accounts, posts and SOS records are stored with row-level access rules so only you — and the responders you alert — can see your private details."
	},
	{
		bn: "যাচাই ও লেবেল",
		en: "Verification labels",
		icon: ShieldCheck,
		d: "Content is labelled verified, disputed or unverified. Labels come from community editors, never from automated scoring alone."
	},
	{
		bn: "জরুরি এসকেলেশন",
		en: "Emergency escalation",
		icon: TriangleAlert,
		d: "SOS and blood alerts notify your area plus the relevant hotlines. Live location sharing stops the moment you mark yourself safe."
	}
];
var rules = [
	"কোনো হয়রানি নয় — no harassment, doxxing or threats against any person.",
	"গুজব ছড়ানো নিষিদ্ধ — unverified claims must not be presented as confirmed facts.",
	"শিশু ও ভুক্তভোগীর পরিচয় গোপন — never publish identities of minors or survivors.",
	"ভুয়া জরুরি কল নয় — false SOS or blood alerts result in immediate suspension."
];
function TrustSafetyPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "ট্রাস্ট ও নিরাপত্তা",
			en: "Trust & Safety"
		},
		showBack: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "rounded-3xl border border-border bg-card p-6 shadow-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-muted-foreground",
					children: "Civic reporting carries real risk. These are the protections and rules that keep Protidhwani usable for people who speak up."
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2",
				children: pillars.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-card p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 place-items-center rounded-2xl bg-verified-soft text-verified",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(p.icon, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mt-4 text-base font-bold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "bn",
									children: p.bn
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: p.en
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted-foreground",
							children: p.d
						})
					]
				}, p.en))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 rounded-3xl border border-border bg-card p-6 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-lg font-bold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "bn",
							children: "কমিউনিটি নিয়ম"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Community rules"
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-2 text-sm text-muted-foreground",
					children: rules.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 size-1.5 shrink-0 rounded-full bg-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r })]
					}, r))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 rounded-3xl border border-emergency/30 bg-emergency-soft p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-lg font-bold text-emergency",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "bn",
								children: "অপব্যবহার জানান"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-80",
								children: "Report abuse"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "If you see content that endangers someone, email us and we review within 24 hours. For immediate danger, call 999 first."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "mailto:ragibkuet@gmail.com?subject=Protidhwani%20abuse%20report",
							className: "rounded-2xl bg-emergency px-4 py-2.5 text-sm font-semibold text-white transition-transform active:scale-95",
							children: "ইমেইল করুন · Email the team"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/emergency",
							className: "rounded-2xl border border-border bg-card px-4 py-2.5 text-sm font-semibold transition-transform active:scale-95",
							children: "জরুরি সহায়তা · Emergency"
						})]
					})
				]
			})
		]
	});
}
export { TrustSafetyPage as component };
