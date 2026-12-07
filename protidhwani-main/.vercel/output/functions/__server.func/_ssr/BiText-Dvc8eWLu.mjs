import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/BiText-Dvc8eWLu.js
var import_jsx_runtime = require_jsx_runtime();
/** Tamil-dominant bilingual text block used throughout Protidhwani. */
function BiText({ bn, en, className, bnClassName, enClassName, as: Tag = "div" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tag, {
		className: cn("leading-tight", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			lang: "ta",
			className: cn("block font-semibold tracking-tight", bnClassName),
			children: bn
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			lang: "en",
			className: cn("mt-0.5 block text-[0.72em] font-medium uppercase tracking-[0.08em] text-muted-foreground", enClassName),
			children: en
		})]
	});
}
export { BiText as t };
