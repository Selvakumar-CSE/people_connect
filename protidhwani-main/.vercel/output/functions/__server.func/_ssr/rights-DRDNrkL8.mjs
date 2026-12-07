import { L as MessageSquarePlus, ct as FileText, w as Scale } from "../_libs/lucide-react.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/rights-DRDNrkL8.js
var import_jsx_runtime = require_jsx_runtime();
var timeline = [
	{
		bn: "অভিযোগ দায়ের",
		en: "Complaint filed",
		t: "১২ মে",
		state: "done"
	},
	{
		bn: "প্রমাণ যাচাই",
		en: "Evidence verified",
		t: "১৪ মে",
		state: "done"
	},
	{
		bn: "আইনজীবী সংযুক্ত",
		en: "Legal aid assigned",
		t: "১৮ মে",
		state: "active"
	},
	{
		bn: "শুনানির অপেক্ষা",
		en: "Awaiting hearing",
		t: "—",
		state: "pending"
	}
];
function Rights() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "অধিকার ও আইন",
			en: "Rights & Legal Help"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					{
						bn: "প্রশ্ন করুন",
						en: "Ask a question",
						icon: MessageSquarePlus
					},
					{
						bn: "লঙ্ঘন জানান",
						en: "Report violation",
						icon: Scale
					},
					{
						bn: "আইনি রিসোর্স",
						en: "Legal resources",
						icon: FileText
					}
				].map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "flex items-center gap-3 rounded-3xl border border-border bg-card p-4 text-left shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift active:scale-95",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-10 shrink-0 place-items-center rounded-2xl bg-verified-soft text-verified",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(a.icon, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block truncate text-sm font-bold",
							children: a.bn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block truncate text-[10px] uppercase tracking-wider text-muted-foreground",
							children: a.en
						})]
					})]
				}, a.en))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 rounded-[2rem] border border-border bg-card p-6 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						lang: "ta",
						className: "text-base font-bold",
						children: "চলমান মামলা · ওয়ার্ড ২২ উচ্ছেদ"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
						children: "Open case · Ward 22 eviction"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-5 space-y-0",
						children: timeline.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "grid grid-cols-[auto_minmax(0,1fr)] gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("mt-1 size-3.5 shrink-0 rounded-full border-2", s.state === "done" && "border-primary bg-primary", s.state === "active" && "border-verified bg-verified pulse-ring", s.state === "pending" && "border-border bg-card") }), i < timeline.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "my-1 w-px flex-1 bg-border" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pb-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										className: "block text-sm font-bold",
										children: s.bn
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "en",
										className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
										children: s.en
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										className: "mt-1 block text-xs text-muted-foreground",
										children: s.t
									})
								]
							})]
						}, s.en))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "mt-5 space-y-3",
				children: [
					{
						bn: "গ্রেপ্তারের সময় আপনার অধিকার",
						en: "Your rights during arrest"
					},
					{
						bn: "ভাড়াটিয়া উচ্ছেদ আইন ২০২৪",
						en: "Tenant eviction law 2024"
					},
					{
						bn: "তথ্য অধিকার আবেদন কীভাবে করবেন",
						en: "How to file an RTI request"
					}
				].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-3xl border border-border bg-card p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-2 inline-block rounded-full bg-verified-soft px-3 py-1 text-[10px] font-bold text-verified",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "যাচাইকৃত রিসোর্স"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							lang: "ta",
							className: "text-base font-bold",
							children: r.bn
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "text-xs font-medium text-muted-foreground",
							children: r.en
						})
					]
				}, r.en))
			})
		]
	});
}
export { Rights as component };
