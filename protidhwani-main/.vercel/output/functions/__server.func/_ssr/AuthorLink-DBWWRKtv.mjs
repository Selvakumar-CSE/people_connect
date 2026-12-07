import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/AuthorLink-DBWWRKtv.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Facebook-style author lockup: tapping the avatar or the name opens that
* citizen's profile. Falls back to a plain block when the post has no
* resolvable author id (anonymous or legacy demo rows).
*/
function AuthorLink({ userId, children, className }) {
	const base = "flex min-w-0 items-center gap-3";
	if (!userId) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn(base, className),
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/u/$userId",
		params: { userId },
		className: cn(base, "group/author rounded-2xl outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring", className),
		"aria-label": "প্রোফাইল দেখুন · View profile",
		children
	});
}
export { AuthorLink as t };
