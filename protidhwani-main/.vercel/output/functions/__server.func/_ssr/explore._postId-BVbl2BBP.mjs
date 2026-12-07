import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/explore._postId-BVbl2BBP.js
var import_jsx_runtime = require_jsx_runtime();
function PostNotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: {
			bn: "পাওয়া যায়নি",
			en: "Not found"
		},
		showBack: true,
		hideComposer: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-[2rem] border border-dashed border-border bg-card px-6 py-12 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					lang: "ta",
					className: "text-base font-bold",
					children: "এই পোস্টটি আর নেই"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					lang: "en",
					className: "mt-1 text-[11px] uppercase tracking-wider text-muted-foreground",
					children: "This post is unavailable"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/explore",
					className: "mt-5 inline-block rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "অন্বেষণে ফিরুন"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "opacity-80",
							children: "· Back to Explore"
						})
					]
				})
			]
		})
	});
}
export { PostNotFound as notFoundComponent };
