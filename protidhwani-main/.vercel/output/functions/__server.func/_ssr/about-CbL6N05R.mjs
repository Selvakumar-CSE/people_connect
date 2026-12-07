import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { at as HeartHandshake, r as Users, v as ShieldCheck, yt as Compass } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/about-CbL6N05R.js
var import_jsx_runtime = require_jsx_runtime();
var values = [
	{
		bn: "সত্য",
		en: "Truth",
		d: "প্রতিটি রিপোর্ট যাচাই হয় — every report is checked by community editors before it is marked verified.",
		icon: ShieldCheck
	},
	{
		bn: "সাহস",
		en: "Courage",
		d: "নাগরিকের কণ্ঠ সুরক্ষিত — citizens can report anonymously and still be heard.",
		icon: Compass
	},
	{
		bn: "সংহতি",
		en: "Solidarity",
		d: "এলাকা-ভিত্তিক সংগঠন — neighbourhoods organise, respond and help each other in real time.",
		icon: HeartHandshake
	},
	{
		bn: "অন্তর্ভুক্তি",
		en: "Inclusion",
		d: "বাংলা প্রথম — Bangla-first design so the platform works for everyone, everywhere.",
		icon: Users
	}
];
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "আমাদের লক্ষ্য",
			en: "Our Mission"
		},
		showBack: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-border bg-card p-6 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					lang: "ta",
					className: "bn text-2xl font-bold leading-snug",
					children: "প্রতিধ্বনি — নাগরিকের কণ্ঠ, যাচাই করা তথ্য, সম্মিলিত পদক্ষেপ।"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-muted-foreground",
					children: "Protidhwani (প্রতিধ্বনি, “echo”) is an independent, citizen-powered civic network for Bangladesh. We help people discuss local issues, report incidents, verify information, request emergency help, protect their rights and organise their communities — all in one place, in Bangla first."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid gap-3 sm:grid-cols-2",
				children: values.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-card p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-10 place-items-center rounded-2xl bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(v.icon, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "mt-4 text-lg font-bold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "bn",
									children: v.bn
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: v.en
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted-foreground",
							children: v.d
						})
					]
				}, v.en))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 rounded-3xl border border-border bg-card p-6 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-lg font-bold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "bn",
								children: "কীভাবে কাজ করে"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "How it works"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "mt-3 space-y-3 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "১. রিপোর্ট — Report."
							}), " Citizens post incidents, complaints and questions from their own area."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "২. যাচাই — Verify."
							}), " Volunteer editors cross-check evidence and label each item verified, disputed or unverified."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "৩. পদক্ষেপ — Act."
							}), " Communities respond: SOS alerts, blood requests, legal help, organised follow-up."] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "rounded-2xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform active:scale-95",
							children: "যোগাযোগ করুন · Contact us"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/editors",
							className: "rounded-2xl border border-border px-4 py-2.5 text-sm font-semibold transition-transform active:scale-95",
							children: "সম্পাদক দল · Editors"
						})]
					})
				]
			})
		]
	});
}
export { AboutPage as component };
