import { n as BrandLogo } from "./BrandLogo-B70AAecF.mjs";
import { f as useRouterState, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { B as Map, R as MessageCircle, U as LogOut, W as LogIn, g as Siren, i as User, jt as Car, lt as FileExclamationPoint, nt as House, o as UserPlus, q as ListTodo, r as Users, w as Scale, x as Settings, yt as Compass, z as Megaphone } from "../_libs/lucide-react.mjs";
import { b as useAuth } from "./router-DOWvWpxr.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/BottomNav-DR-ZWave.js
var import_jsx_runtime = require_jsx_runtime();
/** Primary tabs — mirrored in the mobile bottom bar and desktop rail. */
var PRIMARY_NAV = [
	{
		to: "/dashboard",
		bn: "முகப்பு",
		en: "Home"
	},
	{
		to: "/explore",
		bn: "ஆராய்ச்சி",
		en: "Explore"
	},
	{
		to: "/map",
		bn: "வரைபடம்",
		en: "Map"
	},
	{
		to: "/community",
		bn: "சமூகமக்கள்",
		en: "Community"
	},
	{
		to: "/profile",
		bn: "சுயவிவரம்",
		en: "Profile"
	}
];
/** Secondary civic tools — desktop rail plus the mobile "More" sheet. */
var TOOLS_NAV = [
	{
		to: "/report",
		bn: "சம்பவ அறிக்கை",
		en: "Report incident"
	},
	{
		to: "/verify",
		bn: "தகவல் சரிபார்ப்பு",
		en: "Verify information"
	},
	{
		to: "/emergency",
		bn: "அவசர உதவி",
		en: "Emergency"
	},
	{
		to: "/rights",
		bn: "உரிமைகள்",
		en: "Rights"
	},
	{
		to: "/protest",
		bn: "பாதுகாப்பு முறை",
		en: "Safety Mode"
	},
	{
		to: "/friends",
		bn: "நண்பர்கள்",
		en: "Friends"
	},
	{
		to: "/messages",
		bn: "செய்திகள்",
		en: "Messages"
	},
	{
		to: "/todos",
		bn: "பணிகள்",
		en: "Todos"
	},
	{
		to: "/vehicle",
		bn: "வாகனம் சரிபார்ப்பு",
		en: "Verify Vehicle"
	},
	{
		to: "/complaints",
		bn: "புகார்கள்",
		en: "Complaints"
	},
	{
		to: "/account",
		bn: "கணக்கு",
		en: "Account"
	}
];
/** Composer shortcuts → the route that actually handles each civic action. */
var COMPOSER_ROUTES = {
	Report: "/report",
	Ask: "/community",
	Discuss: "/community",
	Emergency: "/emergency",
	Rights: "/rights",
	Missing: "/community",
	Traffic: "/map",
	Protest: "/protest",
	Media: "/community"
};
/** Treats `/community/abc` as active for the `/community` tab. */
function isActivePath(pathname, to) {
	if (to === "/") return pathname === "/";
	return pathname === to || pathname.startsWith(`${to}/`);
}
var ICONS = {
	"/dashboard": House,
	"/explore": Compass,
	"/map": Map,
	"/community": Users,
	"/profile": User,
	"/emergency": Siren,
	"/rights": Scale,
	"/protest": Megaphone,
	"/vehicle": Car,
	"/complaints": FileExclamationPoint,
	"/friends": UserPlus,
	"/messages": MessageCircle,
	"/todos": ListTodo,
	"/account": Settings
};
function BottomNav() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "fixed inset-x-0 bottom-0 z-40 border-t border-border glass-panel lg:hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mx-auto flex max-w-2xl items-stretch justify-between px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2",
			children: PRIMARY_NAV.map(({ to, bn, en }) => {
				const Icon = ICONS[to] ?? House;
				const active = isActivePath(pathname, to);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "flex-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to,
						"aria-current": active ? "page" : void 0,
						className: cn("flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 transition-all duration-200 active:scale-95", active ? "bg-brand-soft text-primary" : "text-muted-foreground hover:bg-secondary"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-5 shrink-0",
								strokeWidth: active ? 2.4 : 1.8
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "text-[11px] font-semibold leading-none",
								children: bn
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "text-[8px] uppercase tracking-wider opacity-70",
								children: en
							})
						]
					})
				}, to);
			})
		})
	});
}
function SideNav() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const { user, signOut } = useAuth();
	const renderItem = (i) => {
		const Icon = ICONS[i.to] ?? House;
		const active = isActivePath(pathname, i.to);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: i.to,
			"aria-current": active ? "page" : void 0,
			className: cn("flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors", active ? "bg-brand-soft text-primary" : "text-foreground/80 hover:bg-secondary"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				className: "size-4 shrink-0",
				strokeWidth: active ? 2.4 : 1.8
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "block truncate text-sm font-semibold",
					children: i.bn
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "en",
					className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
					children: i.en
				})]
			})]
		}, i.to);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
		className: "sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-1 overflow-y-auto border-r border-border bg-surface px-4 py-6 lg:flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "mb-6 flex items-center gap-3 px-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {
					size: 40,
					className: "shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block truncate text-base font-bold text-foreground",
						children: "குடிமக்கள் குரல்"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "block text-[10px] uppercase tracking-[0.18em] text-muted-foreground",
						children: "Protidhwani"
					})]
				})]
			}),
			PRIMARY_NAV.map(renderItem),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				lang: "en",
				className: "mt-5 px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground",
				children: "Civic tools · নাগরিক সেবা"
			}),
			TOOLS_NAV.map(renderItem),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-auto border-t border-border pt-3",
				children: user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: () => void signOut(),
					className: "flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-foreground/80 transition-colors hover:bg-secondary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block text-sm font-semibold",
						children: "সাইন আউট"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
						children: "Sign out"
					})] })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/auth/login",
					className: "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-foreground/80 transition-colors hover:bg-secondary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block text-sm font-semibold",
						children: "সাইন ইন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
						children: "Sign in"
					})] })]
				})
			})
		]
	});
}
export { TOOLS_NAV as i, COMPOSER_ROUTES as n, SideNav as r, BottomNav as t };
