import { Q as Languages } from "../_libs/lucide-react.mjs";
import { y as useLanguage } from "./router-DOWvWpxr.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/LanguageSwitcher-ryfmphX6.js
var import_jsx_runtime = require_jsx_runtime();
function LanguageSwitcher({ className = "" }) {
	const { language, setLanguage } = useLanguage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => setLanguage(language === "ta" ? "en" : "ta"),
		className: `inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary ${className}`,
		"aria-label": language === "ta" ? "Switch to English" : "தமிழுக்கு மாற்று",
		title: language === "ta" ? "English" : "தமிழ்",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Languages, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: language === "ta" ? "EN" : "தமிழ்" })]
	});
}
export { LanguageSwitcher as t };
