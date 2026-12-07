import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as BrandLogo } from "./BrandLogo-B70AAecF.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/AuthCard-DRZkK0pw.js
var import_jsx_runtime = require_jsx_runtime();
function AuthCard({ bn, en, subtitle, children, footer, englishOnly = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex min-h-dvh items-center justify-center bg-background px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "mb-6 flex flex-col items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size: 64 }),
						!englishOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "bn",
							className: "text-2xl font-bold tracking-tight text-primary",
							children: "প্রতিধ্বনি"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "text-[11px] uppercase tracking-[0.25em] text-muted-foreground",
							children: "Protidhwani"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "mb-6 text-center",
						children: [englishOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							lang: "en",
							className: "text-xl font-bold text-foreground",
							children: en
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							lang: "bn",
							className: "text-xl font-bold text-foreground",
							children: bn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "mt-1 text-sm text-muted-foreground",
							children: en
						})] }), subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: subtitle
						}) : null]
					}), children]
				}),
				footer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 text-center text-sm",
					children: footer
				}) : null
			]
		})
	});
}
function FormAlert({ tone, message }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "alert",
		className: tone === "error" ? "mb-4 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive" : "mb-4 rounded-xl border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-primary",
		children: message
	});
}
export { FormAlert as n, AuthCard as t };
