import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/BrandLogo-B70AAecF.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Protidhwani brand mark. Served from `public/logo.png` so it resolves on any
* static host without bundler rewrites.
*/
var LOGO_SRC = "/logo.svg";
function BrandLogo({ className, size = 36 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: LOGO_SRC,
		width: size,
		height: size,
		loading: "eager",
		decoding: "async",
		alt: "Protidhwani logo",
		className: cn("object-contain", className),
		style: {
			width: size,
			height: size
		}
	});
}
function BrandLockup({ size = 36, className, stacked = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("flex items-center gap-2.5", stacked && "flex-col gap-1.5 text-center", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, { size }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: cn("leading-tight", stacked && "leading-snug"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				lang: "ta",
				className: "block text-[15px] font-bold tracking-tight",
				children: "குடிமக்கள் குரல்"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				lang: "en",
				className: "block text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground",
				children: "Protidhwani"
			})]
		})]
	});
}
export { BrandLogo as n, BrandLockup as t };
