import { o as __toESM } from "../_runtime.mjs";
import { t as __exportAll } from "./rolldown-runtime-D3KUYPsf.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { r as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { Gt as notFound, Ht as redirect, S as useRouter, _ as createFileRoute, d as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, u as Scripts, v as createRootRouteWithContext, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as Toaster$1 } from "../_libs/sonner.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { a as createTanStackListToolsHandler, c as _enum, d as number, f as object, i as createTanStackInvokeToolHandler, l as array, n as defineMcp, o as createTanStackMcpHandler, p as string, r as defineTool, s as createTanStackOAuthProtectedResourceMetadataHandler, t as auth, u as boolean } from "../_libs/@lovable.dev/mcp-js+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-DOWvWpxr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Toaster = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var supabaseUrl = "https://lwtaqrrtrhfnowodpmhh.supabase.co";
var supabaseAnonKey = "sb_publishable_VE1qut-f0-ukmj0Un28ucA_St_6lmm-";
var isSupabaseConfigured = Boolean(!/your-project-ref|your-anon-or-publishable-key/i.test(`${supabaseUrl} ${supabaseAnonKey}`));
var SUPABASE_CONFIG_ERROR = "Supabase is not configured. Set your project URL and anon/publishable key in .env, then restart the dev server.";
/**
* Single shared browser client. Auth state is persisted in localStorage and all
* queries run under the signed-in user's JWT, so Row Level Security applies.
*/
var supabase = createClient(supabaseUrl, supabaseAnonKey, { auth: {
	persistSession: true,
	autoRefreshToken: true,
	detectSessionInUrl: true,
	storageKey: "protidhwani-auth"
} });
var AVATAR_BUCKET = "avatars";
var COMPLAINT_BUCKET = "complaint-images";
/** Turns any thrown value into a human-readable message for the UI. */
function getErrorMessage(error) {
	if (!error) return "Unknown error";
	if (typeof error === "string") return error;
	if (error instanceof Error) return error.message;
	if (typeof error === "object" && "message" in error) return String(error.message);
	return "Unknown error";
}
var AuthContext = (0, import_react.createContext)(void 0);
function AuthProvider({ children }) {
	const router = useRouter();
	const [session, setSession] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((event, nextSession) => {
			setSession(nextSession);
			setLoading(false);
			if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "USER_UPDATED") router.invalidate();
		});
		supabase.auth.getSession().then(({ data }) => {
			setSession(data.session);
			setLoading(false);
		});
		return () => sub.subscription.unsubscribe();
	}, [router]);
	const value = (0, import_react.useMemo)(() => ({
		session,
		user: session?.user ?? null,
		loading,
		signOut: async () => {
			await supabase.auth.signOut();
			await router.navigate({
				to: "/",
				replace: true
			});
		}
	}), [
		session,
		loading,
		router
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthContext.Provider, {
		value,
		children
	});
}
function useAuth() {
	const ctx = (0, import_react.useContext)(AuthContext);
	if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
	return ctx;
}
var styles_default = "/assets/styles-CQ1wH2Oj.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	window.__lovableReportRuntimeError?.({
		message,
		stack: error instanceof Error ? error.stack : void 0,
		filename: window.location.pathname
	});
}
var LanguageContext = (0, import_react.createContext)(null);
function LanguageProvider({ children }) {
	const [language, setLanguageState] = (0, import_react.useState)("ta");
	(0, import_react.useEffect)(() => {
		const saved = window.localStorage.getItem("protidhwani-language");
		if (saved === "en" || saved === "ta") setLanguageState(saved);
	}, []);
	(0, import_react.useEffect)(() => {
		window.localStorage.setItem("protidhwani-language", language);
		document.documentElement.lang = language;
		document.documentElement.dataset.language = language;
	}, [language]);
	const setLanguage = (nextLanguage) => {
		setLanguageState(nextLanguage);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageContext.Provider, {
		value: {
			language,
			setLanguage
		},
		children
	});
}
function useLanguage() {
	const context = (0, import_react.useContext)(LanguageContext);
	if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
	return context;
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$35 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Protidhwani — குடிமக்கள் குரல் | Citizen Civic Network for Tamil Nadu" },
			{
				name: "description",
				content: "Protidhwani is a citizen-powered civic network for Tamil Nadu. Report incidents, know your rights, verify information, and stay safe with your community."
			},
			{
				name: "author",
				content: "Protidhwani"
			},
			{
				property: "og:site_name",
				content: "Protidhwani"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "theme-color",
				content: "#0F766E"
			},
			{
				property: "og:title",
				content: "Protidhwani — குடிமக்கள் குரல் | Citizen Civic Network for Tamil Nadu"
			},
			{
				name: "twitter:title",
				content: "Protidhwani — குடிமக்கள் குரல் | Citizen Civic Network for Tamil Nadu"
			},
			{
				property: "og:description",
				content: "Protidhwani is a citizen-powered civic network for Tamil Nadu. Report incidents, know your rights, verify information, and stay safe with your community."
			},
			{
				name: "twitter:description",
				content: "Protidhwani is a citizen-powered civic network for Tamil Nadu. Report incidents, know your rights, verify information, and stay safe with your community."
			},
			{
				property: "og:image",
				content: "https://storage.googleapis.com/gpt-engineer-file-uploads/VrRZZeFEaGMZarAAmyTRtnjEbPv2/social-images/social-1785396605747-1000108184.webp"
			},
			{
				name: "twitter:image",
				content: "https://storage.googleapis.com/gpt-engineer-file-uploads/VrRZZeFEaGMZarAAmyTRtnjEbPv2/social-images/social-1785396605747-1000108184.webp"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "apple-touch-icon",
				href: "/logo.svg"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$35.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
			position: "top-center",
			richColors: true
		})] }) })
	});
}
var $$splitComponentImporter$30 = () => import("./routes-Co_wkiXl.mjs");
var Route$34 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Protidhwani — குடிமக்கள் குரல் | Citizen Civic Network for Tamil Nadu" },
		{
			name: "description",
			content: "Protidhwani is a citizen-powered civic network for Tamil Nadu. Report incidents, know your rights, verify information, and stay safe with your community."
		},
		{
			property: "og:title",
			content: "Protidhwani — குடிமக்கள் குரல் | Citizen Civic Network for Tamil Nadu"
		},
		{
			property: "og:description",
			content: "Protidhwani is a citizen-powered civic network for Tamil Nadu. Report incidents, know your rights, verify information, and stay safe with your community."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$30, "component")
});
var $$splitComponentImporter$29 = () => import("./route-DZf-ZM5Z.mjs");
var Route$33 = createFileRoute("/_authenticated")({
	ssr: false,
	beforeLoad: async ({ location }) => {
		const { data, error } = await supabase.auth.getUser();
		if (error || !data.user) throw redirect({
			to: "/auth/login",
			search: { redirect: location.href }
		});
		return { user: data.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$29, "component")
});
var $$splitComponentImporter$28 = () => import("./about-CbL6N05R.mjs");
var Route$32 = createFileRoute("/about")({
	head: () => ({ meta: [
		{ title: "আমাদের লক্ষ্য · Our Mission — Protidhwani" },
		{
			name: "description",
			content: "Protidhwani is an independent, citizen-powered civic network for Bangladesh. Read our mission, values and how the platform is built."
		},
		{
			property: "og:title",
			content: "আমাদের লক্ষ্য · Our Mission — Protidhwani"
		},
		{
			property: "og:description",
			content: "Why Protidhwani exists: verified civic information, safety and collective action for Bangladesh."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$28, "component")
});
var $$splitComponentImporter$27 = () => import("./community-Bqn3yNKH.mjs");
var Route$31 = createFileRoute("/community")({
	validateSearch: (search) => ({ post: typeof search.post === "string" ? search.post : void 0 }),
	head: () => ({ meta: [
		{ title: "কমিউনিটি · Community — Protidhwani" },
		{
			name: "description",
			content: "Live community feed of civic reports, emergencies, discussions and verified information from citizens across Bangladesh."
		},
		{
			property: "og:title",
			content: "কমিউনিটি · Community — Protidhwani"
		},
		{
			property: "og:description",
			content: "Reports, discussions, polls and events from citizens across Bangladesh."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$27, "component")
});
var $$splitComponentImporter$26 = () => import("./contact-obh7BKmt.mjs");
var CONTACT_EMAIL = "ragibkuet@gmail.com";
var Route$30 = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "যোগাযোগ · Contact — Protidhwani" },
		{
			name: "description",
			content: "Contact the Protidhwani team at ragibkuet@gmail.com for press, partnerships, editor applications, abuse reports and product feedback."
		},
		{
			property: "og:title",
			content: "যোগাযোগ · Contact — Protidhwani"
		},
		{
			property: "og:description",
			content: "Reach the Protidhwani civic network team by email at ragibkuet@gmail.com."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$26, "component")
});
var $$splitComponentImporter$25 = () => import("./dashboard-DsXUxjcC.mjs");
var Route$29 = createFileRoute("/dashboard")({
	head: () => ({ meta: [
		{ title: "குடிமக்கள் குரல் · Protidhwani — Civic Network for Tamil Nadu" },
		{
			name: "description",
			content: "Report incidents, verify information, request emergency help and protect rights with Protidhwani, a citizen-powered civic network for Tamil Nadu."
		},
		{
			property: "og:title",
			content: "প্রতিধ্বনি · Protidhwani"
		},
		{
			property: "og:description",
			content: "A citizen-powered civic network for Tamil Nadu — report, verify, organise, stay safe."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$25, "component")
});
var $$splitComponentImporter$24 = () => import("./editors-DtngS8UA.mjs");
var Route$28 = createFileRoute("/editors")({
	head: () => ({ meta: [
		{ title: "সম্পাদক দল · Community Editors — Protidhwani" },
		{
			name: "description",
			content: "Meet the volunteer editors who verify reports on Protidhwani, learn the verification standard and apply to join the review team."
		},
		{
			property: "og:title",
			content: "সম্পাদক দল · Community Editors — Protidhwani"
		},
		{
			property: "og:description",
			content: "How Protidhwani verifies civic reports, and how to join the volunteer editor team."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$24, "component")
});
var $$splitComponentImporter$23 = () => import("./emergency-CV-wnUG8.mjs");
var Route$27 = createFileRoute("/emergency")({
	head: () => ({ meta: [
		{ title: "জরুরি সহায়তা · Emergency Help — Protidhwani" },
		{
			name: "description",
			content: "One-tap SOS and blood alerts that notify your whole community and emergency offices with live location tracking."
		},
		{
			property: "og:title",
			content: "জরুরি সহায়তা · Emergency Help"
		},
		{
			property: "og:description",
			content: "SOS broadcast, blood alerts, live tracking and 112 in one screen."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$23, "component")
});
var $$splitComponentImporter$22 = () => import("./founder-BpKWG0rq.mjs");
var Route$26 = createFileRoute("/founder")({
	head: () => ({ meta: [
		{ title: "প্রতিষ্ঠাতা · Meet Ragib Abid | Protidhwani" },
		{
			name: "description",
			content: "Meet Ragib Abid — student-engineer at KUET and founder of Protidhwani, the citizen-powered civic network for Bangladesh."
		},
		{
			property: "og:title",
			content: "প্রতিষ্ঠাতা · Meet Ragib Abid"
		},
		{
			property: "og:description",
			content: "The student-engineer building Protidhwani — a Bangla-first civic network for safety, verification and emergency response."
		},
		{
			property: "og:type",
			content: "profile"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
var $$splitComponentImporter$21 = () => import("./friends-Ceu-5jgn.mjs");
var Route$25 = createFileRoute("/friends")({
	head: () => ({ meta: [
		{ title: "বন্ধুরা Friends — Protidhwani" },
		{
			name: "description",
			content: "Find neighbours, send friend requests and grow your civic network on Protidhwani."
		},
		{
			property: "og:title",
			content: "বন্ধুরা Friends — Protidhwani"
		},
		{
			property: "og:description",
			content: "Send and accept friend requests across the Protidhwani civic network."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var $$splitComponentImporter$20 = () => import("./july36-BHpAz8eb.mjs");
var Route$24 = createFileRoute("/july36")({
	head: () => ({ meta: [
		{ title: "জুলাই ৩৬ · July 36 — History | Protidhwani" },
		{
			name: "description",
			content: "জুলাই অভ্যুত্থানের শহীদদের স্মরণে · A public archive of the martyrs of the July revolution in Bangladesh."
		},
		{
			property: "og:title",
			content: "জুলাই ৩৬ · July 36 — History"
		},
		{
			property: "og:description",
			content: "জুলাই অভ্যুত্থানের শহীদদের স্মরণে · A public archive of the martyrs of the July revolution in Bangladesh."
		},
		{
			property: "og:type",
			content: "article"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$20, "component")
});
var $$splitComponentImporter$19 = () => import("./map-B9Uf0up_.mjs");
var Route$23 = createFileRoute("/map")({
	ssr: false,
	component: lazyRouteComponent($$splitComponentImporter$19, "component"),
	head: () => ({ meta: [
		{ title: "কমিউনিটি নিরাপত্তা মানচিত্র · Community Safety Map | Protidhwani" },
		{
			name: "description",
			content: "Explore Tamil Nadu's community safety intelligence map — area safety scores, live layers, safer route comparison and citizen reports in Tamil and English."
		},
		{
			property: "og:title",
			content: "কমিউনিটি নিরাপত্তা মানচিত্র · Community Safety Map"
		},
		{
			property: "og:description",
			content: "Area safety scores, women's safety and infrastructure layers, safer routes and citizen reports across Tamil Nadu."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] })
});
/**
* Supabase connection details. VITE_* values are inlined by Vite at build time;
* process.env is the fallback for the server runtime. Never read at module scope
* in a way that throws — the MCP entry is evaluated during build/cold start.
*/
function config() {
	const env = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/",
		"VITE_SUPABASE_ANON_KEY": "sb_publishable_VE1qut-f0-ukmj0Un28ucA_St_6lmm-",
		"VITE_SUPABASE_URL": "https://lwtaqrrtrhfnowodpmhh.supabase.co"
	};
	return {
		url: env.VITE_SUPABASE_URL ?? process.env.VITE_SUPABASE_URL ?? process.env.SUPABASE_URL,
		key: env.VITE_SUPABASE_ANON_KEY ?? process.env.VITE_SUPABASE_ANON_KEY ?? process.env.SUPABASE_PUBLISHABLE_KEY
	};
}
/** Project ref used to build the OAuth issuer (direct supabase.co host). */
function supabaseProjectRef() {
	const { url } = config();
	return (url?.match(/https:\/\/([a-z0-9-]+)\.supabase\.co/i))?.[1] ?? "project-ref-unset";
}
/**
* Supabase client that acts as the MCP caller: the verified bearer token is
* forwarded, so Row Level Security runs as that user.
*/
function supabaseForUser(ctx) {
	const { url, key } = config();
	if (!url || !key) throw new Error("Supabase is not configured on the server");
	return createClient(url, key, {
		global: { headers: { Authorization: `Bearer ${ctx.getToken()}` } },
		auth: {
			persistSession: false,
			autoRefreshToken: false
		}
	});
}
function textResult(value) {
	return { content: [{
		type: "text",
		text: JSON.stringify(value, null, 2)
	}] };
}
function errorResult(message) {
	return {
		content: [{
			type: "text",
			text: message
		}],
		isError: true
	};
}
function requireAuth(ctx) {
	return ctx.isAuthenticated() ? ctx.getUserId() ?? null : null;
}
var comment_on_post_default = defineTool({
	name: "comment_on_post",
	title: "Comment on a community post",
	description: "Add a comment to a Protidhwani community post as the signed-in citizen.",
	inputSchema: {
		post_id: string().describe("UUID of the post to comment on."),
		body: string().describe("Comment text, 1-2000 characters.")
	},
	annotations: {
		readOnlyHint: false,
		destructiveHint: false,
		openWorldHint: false
	},
	handler: async ({ post_id, body }, ctx) => {
		const userId = requireAuth(ctx);
		if (!userId) return errorResult("Not authenticated");
		const text = body.trim();
		if (text.length < 1 || text.length > 2e3) return errorResult("Comment must be between 1 and 2000 characters");
		const { data, error } = await supabaseForUser(ctx).from("post_comments").insert({
			post_id,
			user_id: userId,
			body: text
		}).select("*").single();
		if (error) return errorResult(error.message);
		return {
			...textResult(data),
			structuredContent: { comment: data }
		};
	}
});
var create_complaint_default = defineTool({
	name: "create_complaint",
	title: "File a civic complaint",
	description: "File a civic complaint on Protidhwani as the signed-in citizen (roads, water, electricity, waste and similar issues).",
	inputSchema: {
		title: string().describe("Short complaint title."),
		description: string().describe("Full description of the civic issue."),
		location: string().optional().describe("Area / street / landmark."),
		district: string().optional().describe("District name."),
		category_id: string().optional().describe("Optional category UUID.")
	},
	annotations: {
		readOnlyHint: false,
		destructiveHint: false,
		openWorldHint: false
	},
	handler: async (input, ctx) => {
		const userId = requireAuth(ctx);
		if (!userId) return errorResult("Not authenticated");
		const title = input.title.trim();
		const description = input.description.trim();
		if (title.length < 3) return errorResult("Title must be at least 3 characters");
		if (description.length < 5) return errorResult("Description must be at least 5 characters");
		const { data, error } = await supabaseForUser(ctx).from("complaints").insert({
			user_id: userId,
			title,
			description,
			location: input.location?.trim() || null,
			district: input.district?.trim() || null,
			category_id: input.category_id || null,
			image_url: null
		}).select("*").single();
		if (error) return errorResult(error.message);
		return {
			...textResult(data),
			structuredContent: { complaint: data }
		};
	}
});
var create_post_default = defineTool({
	name: "create_community_post",
	title: "Create a community post",
	description: "Publish a post to the Protidhwani community feed as the signed-in citizen. Bangla title/body are required; English versions are optional.",
	inputSchema: {
		kind: _enum([
			"report",
			"emergency",
			"verified",
			"discussion",
			"rights",
			"missing",
			"poll",
			"event"
		]).describe("Post kind."),
		title: string().describe("Bangla title, 3-200 characters."),
		body: string().describe("Bangla body, 5-5000 characters."),
		title_en: string().optional().describe("Optional English title."),
		body_en: string().optional().describe("Optional English body."),
		location: string().optional().describe("Area / street / landmark."),
		district: string().optional().describe("District name."),
		tags: array(string()).optional().describe("Topic tags."),
		level: _enum([
			"critical",
			"high",
			"moderate"
		]).optional().describe("Urgency level for report/emergency posts.")
	},
	annotations: {
		readOnlyHint: false,
		destructiveHint: false,
		openWorldHint: false
	},
	handler: async (input, ctx) => {
		const userId = requireAuth(ctx);
		if (!userId) return errorResult("Not authenticated");
		const title = input.title.trim();
		const body = input.body.trim();
		if (title.length < 3 || title.length > 200) return errorResult("Title must be between 3 and 200 characters");
		if (body.length < 5 || body.length > 5e3) return errorResult("Body must be between 5 and 5000 characters");
		const { data, error } = await supabaseForUser(ctx).from("posts").insert({
			user_id: userId,
			kind: input.kind,
			title,
			body,
			title_en: input.title_en?.trim() || null,
			body_en: input.body_en?.trim() || null,
			location: input.location?.trim() || null,
			district: input.district?.trim() || null,
			tags: input.tags ?? [],
			image_urls: [],
			level: input.level ?? null
		}).select("*").single();
		if (error) return errorResult(error.message);
		return {
			...textResult(data),
			structuredContent: { post: data }
		};
	}
});
var get_my_profile_default = defineTool({
	name: "get_my_profile",
	title: "Get my citizen profile",
	description: "Read the signed-in citizen's Protidhwani profile plus counts of their posts, comments and complaints.",
	inputSchema: {},
	annotations: {
		readOnlyHint: true,
		idempotentHint: true,
		openWorldHint: false
	},
	handler: async (_input, ctx) => {
		const userId = requireAuth(ctx);
		if (!userId) return errorResult("Not authenticated");
		const supabase = supabaseForUser(ctx);
		const [profile, posts, comments, complaints] = await Promise.all([
			supabase.from("profiles").select("*").eq("id", userId).maybeSingle(),
			supabase.from("posts").select("id", {
				count: "exact",
				head: true
			}).eq("user_id", userId),
			supabase.from("post_comments").select("id", {
				count: "exact",
				head: true
			}).eq("user_id", userId),
			supabase.from("complaints").select("id", {
				count: "exact",
				head: true
			}).eq("user_id", userId)
		]);
		if (profile.error) return errorResult(profile.error.message);
		const result = {
			email: ctx.getUserEmail() ?? null,
			profile: profile.data ?? null,
			stats: {
				posts: posts.count ?? 0,
				comments: comments.count ?? 0,
				complaints: complaints.count ?? 0
			}
		};
		return {
			...textResult(result),
			structuredContent: result
		};
	}
});
var get_post_default = defineTool({
	name: "get_community_post",
	title: "Get a community post",
	description: "Read one Protidhwani community post together with its most recent comments.",
	inputSchema: {
		post_id: string().describe("UUID of the post."),
		comment_limit: number().int().optional().describe("Comments to include (0-50, default 10).")
	},
	annotations: {
		readOnlyHint: true,
		idempotentHint: true,
		openWorldHint: false
	},
	handler: async ({ post_id, comment_limit }, ctx) => {
		if (!requireAuth(ctx)) return errorResult("Not authenticated");
		const supabase = supabaseForUser(ctx);
		const { data: post, error } = await supabase.from("posts").select("*").eq("id", post_id).maybeSingle();
		if (error) return errorResult(error.message);
		if (!post) return errorResult("Post not found");
		const limit = Math.min(Math.max(comment_limit ?? 10, 0), 50);
		let comments = [];
		if (limit > 0) {
			const { data, error: commentError } = await supabase.from("post_comments").select("id, body, created_at, user_id").eq("post_id", post_id).order("created_at", { ascending: false }).limit(limit);
			if (commentError) return errorResult(commentError.message);
			comments = data ?? [];
		}
		return {
			...textResult({
				post,
				comments
			}),
			structuredContent: {
				post,
				comments
			}
		};
	}
});
var list_complaints_default = defineTool({
	name: "list_complaints",
	title: "List civic complaints",
	description: "List civic complaints filed on Protidhwani, optionally only the signed-in citizen's own complaints or a given status.",
	inputSchema: {
		mine: boolean().optional().describe("Only complaints filed by the signed-in user."),
		status: _enum([
			"open",
			"in_progress",
			"resolved",
			"rejected"
		]).optional().describe("Filter by complaint status."),
		district: string().optional().describe("Filter by district."),
		limit: number().int().optional().describe("Max complaints to return (1-50, default 20).")
	},
	annotations: {
		readOnlyHint: true,
		idempotentHint: true,
		openWorldHint: false
	},
	handler: async (input, ctx) => {
		const userId = requireAuth(ctx);
		if (!userId) return errorResult("Not authenticated");
		const limit = Math.min(Math.max(input.limit ?? 20, 1), 50);
		let query = supabaseForUser(ctx).from("complaints").select("id, title, description, location, district, status, vote_count, created_at").order("created_at", { ascending: false }).limit(limit);
		if (input.mine) query = query.eq("user_id", userId);
		if (input.status) query = query.eq("status", input.status);
		if (input.district) query = query.eq("district", input.district);
		const { data, error } = await query;
		if (error) return errorResult(error.message);
		return {
			...textResult(data ?? []),
			structuredContent: { complaints: data ?? [] }
		};
	}
});
var list_posts_default = defineTool({
	name: "list_community_posts",
	title: "List community posts",
	description: "List posts from the Protidhwani community feed (বাংলা/English), optionally filtered by kind, district or a text search.",
	inputSchema: {
		kind: _enum([
			"report",
			"emergency",
			"verified",
			"discussion",
			"rights",
			"missing",
			"poll",
			"event"
		]).optional().describe("Filter by post kind."),
		district: string().optional().describe("Filter by district name."),
		search: string().optional().describe("Free-text search over title, body and location."),
		mine: boolean().optional().describe("Only posts created by the signed-in user."),
		sort: _enum([
			"recent",
			"top",
			"discussed"
		]).optional().describe("Sort order; defaults to recent."),
		limit: number().int().optional().describe("Max posts to return (1-50, default 20).")
	},
	annotations: {
		readOnlyHint: true,
		idempotentHint: true,
		openWorldHint: false
	},
	handler: async (input, ctx) => {
		const userId = requireAuth(ctx);
		if (!userId) return errorResult("Not authenticated");
		const limit = Math.min(Math.max(input.limit ?? 20, 1), 50);
		let query = supabaseForUser(ctx).from("posts").select("id, kind, title, title_en, body, body_en, location, district, tags, level, status, support_count, comment_count, created_at").limit(limit);
		if (input.kind) query = query.eq("kind", input.kind);
		if (input.district) query = query.eq("district", input.district);
		if (input.mine) query = query.eq("user_id", userId);
		const term = input.search?.trim();
		if (term) {
			const safe = term.replace(/[%,()]/g, " ");
			query = query.or(`title.ilike.%${safe}%,title_en.ilike.%${safe}%,body.ilike.%${safe}%,body_en.ilike.%${safe}%,location.ilike.%${safe}%,district.ilike.%${safe}%`);
		}
		if (input.sort === "top") query = query.order("support_count", { ascending: false });
		else if (input.sort === "discussed") query = query.order("comment_count", { ascending: false });
		else query = query.order("created_at", { ascending: false });
		const { data, error } = await query;
		if (error) return errorResult(error.message);
		return {
			...textResult(data ?? []),
			structuredContent: { posts: data ?? [] }
		};
	}
});
var support_post_default = defineTool({
	name: "support_post",
	title: "Support or unsupport a post",
	description: "Add or remove the signed-in citizen's support (upvote) on a Protidhwani community post.",
	inputSchema: {
		post_id: string().describe("UUID of the post."),
		supported: boolean().describe("true to support, false to remove support.")
	},
	annotations: {
		readOnlyHint: false,
		destructiveHint: false,
		idempotentHint: true
	},
	handler: async ({ post_id, supported }, ctx) => {
		const userId = requireAuth(ctx);
		if (!userId) return errorResult("Not authenticated");
		const supabase = supabaseForUser(ctx);
		if (supported) {
			const { error } = await supabase.from("post_supports").upsert({
				post_id,
				user_id: userId
			}, { onConflict: "post_id,user_id" });
			if (error) return errorResult(error.message);
		} else {
			const { error } = await supabase.from("post_supports").delete().eq("post_id", post_id).eq("user_id", userId);
			if (error) return errorResult(error.message);
		}
		const { data } = await supabase.from("posts").select("id, support_count").eq("id", post_id).maybeSingle();
		return {
			...textResult({
				post_id,
				supported,
				support_count: data?.support_count ?? null
			}),
			structuredContent: {
				post_id,
				supported,
				support_count: data?.support_count ?? null
			}
		};
	}
});
var mcp_default = defineMcp({
	name: "civic-connect-bangladesh",
	title: "Civic Connect Bangladesh",
	version: "0.1.0",
	instructions: "Tools for Protidhwani (প্রতিধ্বনি), a citizen-powered civic network for Bangladesh. Read and publish community posts, comment, support posts, file and track civic complaints, and read the signed-in citizen's profile. Content is bilingual: Bangla first, English second.",
	auth: auth.oauth.issuer({
		issuer: `https://${supabaseProjectRef()}.supabase.co/auth/v1`,
		acceptedAudiences: "authenticated"
	}),
	tools: [
		list_posts_default,
		get_post_default,
		create_post_default,
		comment_on_post_default,
		support_post_default,
		list_complaints_default,
		create_complaint_default,
		get_my_profile_default
	]
});
var Route$22 = createFileRoute("/mcp")({ server: { handlers: { ANY: createTanStackMcpHandler(mcp_default, {
	resourcePath: "/mcp",
	metadataPath: "/.well-known/oauth-protected-resource",
	trustForwardedHost: true
}) } } });
var $$splitComponentImporter$18 = () => import("./messages-DtahZnQq.mjs");
var Route$21 = createFileRoute("/messages")({
	validateSearch: (search) => ({ peer: typeof search.peer === "string" && search.peer ? search.peer : void 0 }),
	head: () => ({ meta: [
		{ title: "বার্তা Messages — Protidhwani" },
		{
			name: "description",
			content: "Private bilingual messaging between Protidhwani citizens and neighbours."
		},
		{
			property: "og:title",
			content: "বার্তা Messages — Protidhwani"
		},
		{
			property: "og:description",
			content: "Chat privately with your civic network on Protidhwani."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var $$splitComponentImporter$17 = () => import("./profile-B8pMM0Iu.mjs");
var Route$20 = createFileRoute("/profile")({
	ssr: false,
	head: () => ({ meta: [
		{ title: "প্রোফাইল · Profile — Protidhwani" },
		{
			name: "description",
			content: "Your civic profile: contributions, verification level and tracked reports on Protidhwani."
		},
		{
			property: "og:title",
			content: "প্রোফাইল · Profile — Protidhwani"
		},
		{
			property: "og:description",
			content: "Civic contributions, verification level and tracked reports."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./protest-C2WxPQly.mjs");
var Route$19 = createFileRoute("/protest")({
	head: () => ({ meta: [
		{ title: "প্রতিবাদ মোড · Protest Mode — Protidhwani" },
		{
			name: "description",
			content: "Live safe routes, crowd updates and verified announcements during demonstrations, with an offline queue that sends when you reconnect."
		},
		{
			property: "og:title",
			content: "প্রতিবাদ মোড · Protest Mode"
		},
		{
			property: "og:description",
			content: "Safe routes, crowd updates and verified-only announcements with offline queue."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./reset-password-DfVIK9pH.mjs");
var Route$18 = createFileRoute("/reset-password")({
	ssr: false,
	head: () => ({ meta: [
		{ title: "নতুন পাসওয়ার্ড New password — Protidhwani" },
		{
			name: "description",
			content: "Set a new password for your Protidhwani account."
		},
		{
			property: "og:title",
			content: "নতুন পাসওয়ার্ড New password — Protidhwani"
		},
		{
			property: "og:description",
			content: "Choose a new password to secure your account."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./rights-DRDNrkL8.mjs");
var Route$17 = createFileRoute("/rights")({
	head: () => ({ meta: [
		{ title: "অধিকার ও আইন · Rights & Legal Help — Protidhwani" },
		{
			name: "description",
			content: "Ask legal questions, report rights violations and follow verified public cases on a civic timeline."
		},
		{
			property: "og:title",
			content: "অধিকার ও আইন · Rights & Legal Help"
		},
		{
			property: "og:description",
			content: "Community legal help, verified resources and tracked rights cases."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./todos-B_IpQODd.mjs");
var Route$16 = createFileRoute("/todos")({
	ssr: false,
	head: () => ({ meta: [{ title: "Todos — Protidhwani" }] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./trust-safety-Ces9gSmp.mjs");
var Route$15 = createFileRoute("/trust-safety")({
	head: () => ({ meta: [
		{ title: "ট্রাস্ট ও নিরাপত্তা · Trust & Safety — Protidhwani" },
		{
			name: "description",
			content: "How Protidhwani protects reporters: anonymity, data handling, moderation rules, emergency escalation and how to report abuse."
		},
		{
			property: "og:title",
			content: "ট্রাস্ট ও নিরাপত্তা · Trust & Safety — Protidhwani"
		},
		{
			property: "og:description",
			content: "Safety, privacy and moderation policies for citizens reporting on Protidhwani."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./vehicle-CcsijqDW.mjs");
var Route$14 = createFileRoute("/vehicle")({
	head: () => ({ meta: [
		{ title: "যানবাহন যাচাই · Verify Vehicle — Protidhwani" },
		{
			name: "description",
			content: "Check registration status, public safety reports and ownership verification for any vehicle number."
		},
		{
			property: "og:title",
			content: "যানবাহন যাচাই · Verify Vehicle"
		},
		{
			property: "og:description",
			content: "Registration, status, reports and history for any Tamil Nadu vehicle number."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var Route$13 = createFileRoute("/.mcp/list-tools")({ server: { handlers: { ANY: createTanStackListToolsHandler(mcp_default, {
	resourcePath: "/mcp",
	metadataPath: "/.well-known/oauth-protected-resource",
	trustForwardedHost: true
}) } } });
var Route$12 = createFileRoute("/.well-known/oauth-protected-resource")({ server: { handlers: { ANY: createTanStackOAuthProtectedResourceMetadataHandler(mcp_default, {
	resourcePath: "/mcp",
	metadataPath: "/.well-known/oauth-protected-resource",
	trustForwardedHost: true
}) } } });
var $$splitComponentImporter$10 = () => import("./account-B_WdqBRI.mjs");
var Route$11 = createFileRoute("/_authenticated/account")({
	head: () => ({ meta: [
		{ title: "আমার প্রোফাইল My profile — Protidhwani" },
		{
			name: "description",
			content: "Manage your Protidhwani profile, avatar and district."
		},
		{
			property: "og:title",
			content: "আমার প্রোফাইল My profile — Protidhwani"
		},
		{
			property: "og:description",
			content: "Update your civic identity on Protidhwani."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./complaints-Cahng7fQ.mjs");
var Route$10 = createFileRoute("/_authenticated/complaints")({
	head: () => ({ meta: [
		{ title: "অভিযোগ Complaints — Protidhwani" },
		{
			name: "description",
			content: "Report civic issues with photos, and upvote complaints raised by your neighbours."
		},
		{
			property: "og:title",
			content: "অভিযোগ Complaints — Protidhwani"
		},
		{
			property: "og:description",
			content: "Citizen complaints, verified and prioritised by community votes."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./report-D2pSHTvu.mjs");
var Route$9 = createFileRoute("/_authenticated/report")({
	head: () => ({ meta: [
		{ title: "ঘটনা রিপোর্ট Report an incident — Protidhwani" },
		{
			name: "description",
			content: "Report a civic incident in Bangladesh with a photo, precise location and category — reviewed by your community and local desks."
		},
		{
			property: "og:title",
			content: "ঘটনা রিপোর্ট Report an incident — Protidhwani"
		},
		{
			property: "og:description",
			content: "Photo, location and category in three steps. Your neighbourhood sees it instantly."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./verify-BbGUG-el.mjs");
var Route$8 = createFileRoute("/_authenticated/verify")({
	head: () => ({ meta: [
		{ title: "তথ্য যাচাই Verify information — Protidhwani" },
		{
			name: "description",
			content: "Submit a claim, attach sources and follow a transparent status timeline as Protidhwani's community desk verifies it."
		},
		{
			property: "og:title",
			content: "তথ্য যাচাই Verify information — Protidhwani"
		},
		{
			property: "og:description",
			content: "Claim in, sources attached, verdict tracked step by step."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./auth.forgot-password-C5aq1tHC.mjs");
var Route$7 = createFileRoute("/auth/forgot-password")({
	ssr: false,
	head: () => ({ meta: [
		{ title: "পাসওয়ার্ড রিসেট Reset password — Protidhwani" },
		{
			name: "description",
			content: "Request a password reset link for your Protidhwani civic account."
		},
		{
			property: "og:title",
			content: "পাসওয়ার্ড রিসেট Reset password — Protidhwani"
		},
		{
			property: "og:description",
			content: "Recover access to your Protidhwani account."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./auth.login-DeYotXvl.mjs");
var searchSchema = object({ redirect: string().optional() });
var Route$6 = createFileRoute("/auth/login")({
	ssr: false,
	validateSearch: searchSchema,
	head: () => ({ meta: [
		{ title: "Login — Protidhwani" },
		{
			name: "description",
			content: "Sign in to Protidhwani to report civic issues, vote and organise your community."
		},
		{
			property: "og:title",
			content: "Login — Protidhwani"
		},
		{
			property: "og:description",
			content: "Sign in to Protidhwani, the citizen-powered civic network for Bangladesh."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./auth.signup-BG7vuSYo.mjs");
var Route$5 = createFileRoute("/auth/signup")({
	ssr: false,
	head: () => ({ meta: [
		{ title: "Sign up — Protidhwani" },
		{
			name: "description",
			content: "Create a Protidhwani account to report incidents and organise with your community."
		},
		{
			property: "og:title",
			content: "Sign up — Protidhwani"
		},
		{
			property: "og:description",
			content: "Join the citizen-powered civic network for Bangladesh."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./explore.index-BmPDAIPk.mjs");
var Route$4 = createFileRoute("/explore/")({
	head: () => ({ meta: [
		{ title: "অন্বেষণ · Explore — Protidhwani" },
		{
			name: "description",
			content: "Explore verified civic reports, alerts and misinformation checks across Bangladesh."
		},
		{
			property: "og:title",
			content: "অন্বেষণ · Explore — Protidhwani"
		},
		{
			property: "og:description",
			content: "Verified civic reports, nearby alerts and misinformation checks."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var explore_gasleak_default = "/assets/explore-gasleak-Dl2G_Ryr.jpg";
var explore_traffic_default = "/assets/explore-traffic-Dwjt4Eev.jpg";
var explore_missing_default = "/assets/explore-missing-CjXy2Nfh.jpg";
var explore_legal_default = "/assets/explore-legal-rDaQuO5u.jpg";
var explore_poll_default = "/assets/explore-poll-D9Cpjokm.jpg";
var community_relief_default = "/assets/community-relief-ZHGZuRsN.jpg";
var community_road_default = "/assets/community-road-BAwx0Vtr.jpg";
var community_streetlight_default = "/assets/community-streetlight-XijcTqco.jpg";
var community_waterlogging_default = "/assets/community-waterlogging-C2paFPx-.jpg";
var kindMeta = {
	report: {
		bn: "অভিযোগ",
		en: "Report",
		tone: "brand"
	},
	emergency: {
		bn: "জরুরি",
		en: "Emergency",
		tone: "emergency"
	},
	verified: {
		bn: "যাচাইকৃত তথ্য",
		en: "Verified Info",
		tone: "verified"
	},
	discussion: {
		bn: "আলোচনা",
		en: "Discussion",
		tone: "brand"
	},
	rights: {
		bn: "অধিকার",
		en: "Rights",
		tone: "verified"
	},
	missing: {
		bn: "নিখোঁজ",
		en: "Missing Person",
		tone: "warning"
	},
	poll: {
		bn: "জনমত",
		en: "Poll",
		tone: "brand"
	},
	event: {
		bn: "কর্মসূচি",
		en: "Event",
		tone: "warning"
	}
};
var posts = [
	{
		id: "1",
		images: [
			explore_gasleak_default,
			community_road_default,
			community_streetlight_default
		],
		kind: "emergency",
		author: {
			id: "demo-rumana",
			bn: "রুমানা হক",
			en: "Rumana Haque",
			initials: "রু",
			verified: true
		},
		location: {
			bn: "அயனாவரம், சென்னை",
			en: "Ayanavaram, Chennai"
		},
		time: {
			bn: "৪ মিনিট আগে",
			en: "4 minutes ago"
		},
		title: {
			bn: "গ্যাস লিক থেকে আগুনের ঝুঁকি",
			en: "Fire risk from gas leak on main road"
		},
		body: {
			bn: "মূল সড়কের পাশে গ্যাস লাইনে লিক ধরা পড়েছে। ফায়ার সার্ভিসকে জানানো হয়েছে, এলাকা এড়িয়ে চলুন।",
			en: "A gas line leak has been detected beside the main road. Fire service notified — please avoid the area."
		},
		tags: [{
			bn: "অগ্নিঝুঁকি",
			en: "Fire risk"
		}, {
			bn: "அயனாவரம்",
			en: "Ayanavaram"
		}],
		support: 412,
		comments: 63,
		status: "verified",
		level: "critical",
		evidence: 3
	},
	{
		id: "2",
		images: [explore_traffic_default],
		kind: "verified",
		author: {
			id: "demo-traffic-unit",
			bn: "সিটি ট্রাফিক ইউনিট",
			en: "City Traffic Unit",
			initials: "সি",
			verified: true
		},
		location: {
			bn: "காந்திபுரம், கோயம்புத்தூர்",
			en: "Gandhipuram, Coimbatore"
		},
		time: {
			bn: "২৫ মিনিট আগে",
			en: "25 minutes ago"
		},
		title: {
			bn: "বিকল্প রুট চালু হয়েছে",
			en: "Alternate route opened for evening commute"
		},
		body: {
			bn: "মেরামত কাজের কারণে দুইটি লেন বন্ধ থাকবে আজ রাত ১০টা পর্যন্ত। বিকল্প রুট মানচিত্রে যুক্ত করা হয়েছে।",
			en: "Two lanes stay closed until 10 PM for repairs. The alternate route is now marked on the safety map."
		},
		tags: [{
			bn: "ট্রাফিক",
			en: "Traffic"
		}, {
			bn: "যাচাইকৃত",
			en: "Verified"
		}],
		support: 1284,
		comments: 96,
		status: "verified",
		evidence: 1
	},
	{
		id: "3",
		images: [explore_missing_default, community_waterlogging_default],
		kind: "missing",
		author: {
			id: "demo-afsana",
			bn: "আফসানা মিম",
			en: "Afsana Mim",
			initials: "আ",
			verified: false
		},
		location: {
			bn: "மதுரை",
			en: "Madurai"
		},
		time: {
			bn: "১ ঘন্টা আগে",
			en: "1 hour ago"
		},
		title: {
			bn: "নিখোঁজ: তানভীর, বয়স ১২",
			en: "Missing: Tanvir, age 12"
		},
		body: {
			bn: "গতকাল বিকেল থেকে নিখোঁজ। পরনে নীল স্কুল ইউনিফর্ম। তথ্য থাকলে অনুগ্রহ করে জানান।",
			en: "Missing since yesterday afternoon, wearing a blue school uniform. Please share any information."
		},
		tags: [{
			bn: "নিখোঁজ",
			en: "Missing"
		}, {
			bn: "শিশু",
			en: "Child"
		}],
		support: 3120,
		comments: 214,
		status: "pending",
		level: "high",
		evidence: 2
	},
	{
		id: "4",
		images: [explore_legal_default],
		kind: "rights",
		author: {
			id: "demo-legal-aid",
			bn: "নাগরিক আইন সহায়তা",
			en: "Citizen Legal Aid",
			initials: "না",
			verified: true
		},
		location: {
			bn: "திருச்சிராப்பள்ளி",
			en: "Tiruchirappalli"
		},
		time: {
			bn: "৩ ঘন্টা আগে",
			en: "3 hours ago"
		},
		title: {
			bn: "শ্রমিকের বকেয়া মজুরি আদায়ের উপায়",
			en: "How to recover unpaid wages legally"
		},
		body: {
			bn: "শ্রম আদালতে অভিযোগ দায়েরের ধাপগুলো এবং প্রয়োজনীয় কাগজপত্রের যাচাইকৃত তালিকা।",
			en: "Verified checklist of documents and the step-by-step process for filing at the labour court."
		},
		tags: [{
			bn: "শ্রম অধিকার",
			en: "Labour rights"
		}, {
			bn: "আইন",
			en: "Legal"
		}],
		support: 878,
		comments: 41,
		status: "verified"
	},
	{
		id: "5",
		images: [
			explore_poll_default,
			community_relief_default,
			community_waterlogging_default,
			community_road_default,
			community_streetlight_default
		],
		kind: "poll",
		author: {
			id: "demo-ward19",
			bn: "ওয়ার্ড ১৯ কমিউনিটি",
			en: "Ward 19 Community",
			initials: "ও",
			verified: false
		},
		location: {
			bn: "சேலம்",
			en: "Salem"
		},
		time: {
			bn: "৫ ঘন্টা আগে",
			en: "5 hours ago"
		},
		title: {
			bn: "আপনার এলাকার সবচেয়ে বড় সমস্যা কী?",
			en: "What is the biggest problem in your area?"
		},
		body: {
			bn: "জলাবদ্ধতা · সড়কবাতি · বর্জ্য ব্যবস্থাপনা · নিরাপত্তা — মতামত দিন, ফল সিটি কর্পোরেশনে পাঠানো হবে।",
			en: "Waterlogging · Street lights · Waste · Safety — results will be forwarded to the city corporation."
		},
		tags: [{
			bn: "জনমত",
			en: "Poll"
		}, {
			bn: "ওয়ার্ড ১৯",
			en: "Ward 19"
		}],
		support: 642,
		comments: 130,
		status: "pending"
	}
];
var quickActions = [
	{
		icon: "🚨",
		bn: "এসওএস",
		en: "SOS",
		to: "/emergency",
		tone: "emergency"
	},
	{
		icon: "📢",
		bn: "অভিযোগ জানান",
		en: "Report Incident",
		to: "/community",
		tone: "brand"
	},
	{
		icon: "⚠️",
		bn: "ভুল তথ্য",
		en: "Report Misinformation",
		to: "/explore",
		tone: "warning"
	},
	{
		icon: "👤",
		bn: "নিখোঁজ ব্যক্তি",
		en: "Missing Person",
		to: "/community",
		tone: "warning"
	},
	{
		icon: "🚓",
		bn: "যানবাহন যাচাই",
		en: "Verify Vehicle",
		to: "/vehicle",
		tone: "verified"
	},
	{
		icon: "🛡️",
		bn: "অধিকার ও আইন",
		en: "Rights & Legal Help",
		to: "/rights",
		tone: "verified"
	},
	{
		icon: "📍",
		bn: "কাছের সতর্কতা",
		en: "Nearby Alerts",
		to: "/explore",
		tone: "brand"
	},
	{
		icon: "🗺️",
		bn: "নিরাপত্তা মানচিত্র",
		en: "Safety Map",
		to: "/map",
		tone: "brand"
	}
];
var composerOptions = [
	{
		icon: "📢",
		bn: "অভিযোগ",
		en: "Report"
	},
	{
		icon: "❓",
		bn: "প্রশ্ন",
		en: "Ask"
	},
	{
		icon: "💬",
		bn: "আলোচনা",
		en: "Discuss"
	},
	{
		icon: "🚨",
		bn: "জরুরি",
		en: "Emergency"
	},
	{
		icon: "🛡️",
		bn: "অধিকার",
		en: "Rights"
	},
	{
		icon: "👤",
		bn: "নিখোঁজ",
		en: "Missing"
	},
	{
		icon: "🚦",
		bn: "যানজট",
		en: "Traffic"
	},
	{
		icon: "✊",
		bn: "প্রতিবাদ",
		en: "Protest"
	},
	{
		icon: "🖼️",
		bn: "মিডিয়া",
		en: "Media"
	}
];
/** Demo discussion threads for the Explore post detail pages. */
var postComments = {
	"1": [{
		id: "1-c1",
		author: {
			bn: "ফায়ার সার্ভিস ইউনিট",
			en: "Fire Service Unit",
			initials: "ফা"
		},
		time: {
			bn: "২ মিনিট আগে",
			en: "2 minutes ago"
		},
		body: {
			bn: "দুইটি ইউনিট ঘটনাস্থলে পৌঁছেছে, গ্যাস সরবরাহ বন্ধ করা হয়েছে।",
			en: "Two units have reached the site and the gas supply has been shut off."
		}
	}, {
		id: "1-c2",
		author: {
			bn: "সাব্বির আহমেদ",
			en: "Sabbir Ahmed",
			initials: "সা"
		},
		time: {
			bn: "৫ মিনিট আগে",
			en: "5 minutes ago"
		},
		body: {
			bn: "মিরপুর ১০ গোলচত্বর এড়িয়ে কাজীপাড়া হয়ে যান।",
			en: "Avoid the Mirpur 10 roundabout and take the Kazipara route instead."
		}
	}],
	"2": [{
		id: "2-c1",
		author: {
			bn: "নুসরাত জাহান",
			en: "Nusrat Jahan",
			initials: "নু"
		},
		time: {
			bn: "১০ মিনিট আগে",
			en: "10 minutes ago"
		},
		body: {
			bn: "বিকল্প রুটে যানজট কম, ধন্যবাদ আপডেটের জন্য।",
			en: "The alternate route is much clearer, thanks for the update."
		}
	}],
	"3": [{
		id: "3-c1",
		author: {
			bn: "রুবেল হোসেন",
			en: "Rubel Hossain",
			initials: "রু"
		},
		time: {
			bn: "৪০ মিনিট আগে",
			en: "40 minutes ago"
		},
		body: {
			bn: "থানায় জিডি করা হয়েছে কি? প্রয়োজনে সহায়তা করতে পারি।",
			en: "Has a general diary been filed? I can help if needed."
		}
	}, {
		id: "3-c2",
		author: {
			id: "demo-afsana",
			bn: "আফসানা মিম",
			en: "Afsana Mim",
			initials: "আ"
		},
		time: {
			bn: "২০ মিনিট আগে",
			en: "20 minutes ago"
		},
		body: {
			bn: "হ্যাঁ, কোতোয়ালী থানায় জিডি হয়েছে। ছবি শেয়ার করুন সবার সাথে।",
			en: "Yes, a diary is filed at Kotwali. Please share the photo widely."
		}
	}],
	"4": [{
		id: "4-c1",
		author: {
			bn: "শ্রমিক ঐক্য",
			en: "Sromik Oikko",
			initials: "শ্র"
		},
		time: {
			bn: "১ ঘন্টা আগে",
			en: "1 hour ago"
		},
		body: {
			bn: "নিয়োগপত্র ও হাজিরা খাতার কপি সংরক্ষণ করা জরুরি।",
			en: "Keeping a copy of the appointment letter and attendance register is essential."
		}
	}],
	"5": [{
		id: "5-c1",
		author: {
			id: "demo-ward19",
			bn: "ওয়ার্ড ১৯ কমিউনিটি",
			en: "Ward 19 Community",
			initials: "ও"
		},
		time: {
			bn: "৩ ঘন্টা আগে",
			en: "3 hours ago"
		},
		body: {
			bn: "এখন পর্যন্ত জলাবদ্ধতা সবচেয়ে বেশি ভোট পেয়েছে।",
			en: "Waterlogging is leading the vote so far."
		}
	}]
};
var FEED_AREAS = [
	{
		bn: "উত্তরা সেক্টর ৭, ঢাকা",
		en: "Uttara Sector 7, Dhaka"
	},
	{
		bn: "আগ্রাবাদ, চট্টগ্রাম",
		en: "Agrabad, Chattogram"
	},
	{
		bn: "জিন্দাবাজার, সিলেট",
		en: "Zindabazar, Sylhet"
	},
	{
		bn: "সোনাডাঙ্গা, খুলনা",
		en: "Sonadanga, Khulna"
	},
	{
		bn: "সাহেব বাজার, রাজশাহী",
		en: "Saheb Bazar, Rajshahi"
	},
	{
		bn: "বগুড়া সদর",
		en: "Bogura Sadar"
	},
	{
		bn: "কোতোয়ালী, বরিশাল",
		en: "Kotwali, Barishal"
	},
	{
		bn: "মেডিকেল মোড়, রংপুর",
		en: "Medical More, Rangpur"
	}
];
var FEED_TIMES = [
	{
		bn: "৭ ঘন্টা আগে",
		en: "7 hours ago"
	},
	{
		bn: "১১ ঘন্টা আগে",
		en: "11 hours ago"
	},
	{
		bn: "১৫ ঘন্টা আগে",
		en: "15 hours ago"
	},
	{
		bn: "১ দিন আগে",
		en: "1 day ago"
	},
	{
		bn: "২ দিন আগে",
		en: "2 days ago"
	},
	{
		bn: "৩ দিন আগে",
		en: "3 days ago"
	}
];
/**
* Paginated demo feed. The five hand-written posts stay on top, followed by
* area-shifted variants so infinite scroll on /explore has enough material.
*/
var feedPosts = [...posts, ...Array.from({ length: 24 }, (_, i) => {
	const base = posts[i % posts.length];
	const area = FEED_AREAS[i % FEED_AREAS.length];
	const time = FEED_TIMES[i % FEED_TIMES.length];
	const page = Math.floor(i / posts.length) + 2;
	return {
		...base,
		id: `${base.id}-${page}`,
		location: area,
		time,
		support: Math.max(12, Math.round(base.support * (.35 + i * 7 % 9 / 10))),
		comments: Math.max(3, Math.round(base.comments * (.3 + i * 5 % 8 / 10))),
		title: {
			bn: `${base.title.bn} — ${area.bn}`,
			en: `${base.title.en} — ${area.en}`
		},
		images: base.images ? base.images.slice(0, i % 3 + 1) : void 0
	};
})];
var $$splitComponentImporter$2 = () => import("./explore._postId-DkXEowwC.mjs");
var $$splitNotFoundComponentImporter = () => import("./explore._postId-BVbl2BBP.mjs");
var Route$3 = createFileRoute("/explore/$postId")({
	loader: ({ params }) => {
		const post = feedPosts.find((p) => p.id === params.postId);
		if (!post) throw notFound();
		return { post };
	},
	head: ({ loaderData }) => {
		if (!loaderData) return { meta: [{ title: "পাওয়া যায়নি · Not found — Protidhwani" }, {
			name: "robots",
			content: "noindex"
		}] };
		const { post } = loaderData;
		const title = `${post.title.bn} · ${post.title.en} — Protidhwani`;
		return { meta: [
			{ title },
			{
				name: "description",
				content: post.body.en
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: post.body.en
			},
			{
				property: "og:type",
				content: "article"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] };
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./u._userId-D1K8qX0X.mjs");
var Route$2 = createFileRoute("/u/$userId")({
	ssr: false,
	head: () => ({ meta: [
		{ title: "নাগরিক প্রোফাইল · Citizen profile — Protidhwani" },
		{
			name: "description",
			content: "View a Protidhwani citizen profile, send a friend request and start a private message."
		},
		{
			property: "og:title",
			content: "নাগরিক প্রোফাইল · Citizen profile — Protidhwani"
		},
		{
			property: "og:description",
			content: "Connect with neighbours on the Protidhwani civic network."
		},
		{
			property: "og:type",
			content: "profile"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
function oauthApi() {
	return supabase.auth.oauth;
}
var $$splitErrorComponentImporter = () => import("../_._lovable.oauth.consent-CgyV1uAn.mjs");
var $$splitComponentImporter = () => import("../_._lovable.oauth.consent-BFmzWTL3.mjs");
var Route$1 = createFileRoute("/.lovable/oauth/consent")({
	ssr: false,
	validateSearch: (s) => ({ authorization_id: typeof s.authorization_id === "string" ? s.authorization_id : "" }),
	beforeLoad: async ({ search, location }) => {
		if (!search.authorization_id) throw new Error("Missing authorization_id");
		const { data } = await supabase.auth.getSession();
		if (!data.session) {
			const next = location.pathname + location.searchStr;
			throw redirect({
				to: "/auth/login",
				search: { redirect: next }
			});
		}
	},
	loader: async ({ location }) => {
		const authorizationId = new URLSearchParams(location.search).get("authorization_id");
		const { data, error } = await oauthApi().getAuthorizationDetails(authorizationId);
		if (error) throw error;
		const immediate = data?.redirect_url ?? data?.redirect_to;
		if (immediate && !data?.client) throw redirect({ href: immediate });
		return data;
	},
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent")
});
var Route = createFileRoute("/.mcp/invoke-tool/$tool")({ server: { handlers: { ANY: createTanStackInvokeToolHandler(mcp_default, {
	resourcePath: "/mcp",
	metadataPath: "/.well-known/oauth-protected-resource",
	trustForwardedHost: true
}) } } });
var IndexRoute = Route$34.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$35
});
var AuthenticatedRouteRoute = Route$33.update({
	id: "/_authenticated",
	getParentRoute: () => Route$35
});
var AboutRoute = Route$32.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$35
});
var CommunityRoute = Route$31.update({
	id: "/community",
	path: "/community",
	getParentRoute: () => Route$35
});
var ContactRoute = Route$30.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$35
});
var DashboardRoute = Route$29.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => Route$35
});
var EditorsRoute = Route$28.update({
	id: "/editors",
	path: "/editors",
	getParentRoute: () => Route$35
});
var EmergencyRoute = Route$27.update({
	id: "/emergency",
	path: "/emergency",
	getParentRoute: () => Route$35
});
var FounderRoute = Route$26.update({
	id: "/founder",
	path: "/founder",
	getParentRoute: () => Route$35
});
var FriendsRoute = Route$25.update({
	id: "/friends",
	path: "/friends",
	getParentRoute: () => Route$35
});
var July36Route = Route$24.update({
	id: "/july36",
	path: "/july36",
	getParentRoute: () => Route$35
});
var MapRoute = Route$23.update({
	id: "/map",
	path: "/map",
	getParentRoute: () => Route$35
});
var McpRoute = Route$22.update({
	id: "/mcp",
	path: "/mcp",
	getParentRoute: () => Route$35
});
var MessagesRoute = Route$21.update({
	id: "/messages",
	path: "/messages",
	getParentRoute: () => Route$35
});
var ProfileRoute = Route$20.update({
	id: "/profile",
	path: "/profile",
	getParentRoute: () => Route$35
});
var ProtestRoute = Route$19.update({
	id: "/protest",
	path: "/protest",
	getParentRoute: () => Route$35
});
var ResetPasswordRoute = Route$18.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$35
});
var RightsRoute = Route$17.update({
	id: "/rights",
	path: "/rights",
	getParentRoute: () => Route$35
});
var TodosRoute = Route$16.update({
	id: "/todos",
	path: "/todos",
	getParentRoute: () => Route$35
});
var TrustSafetyRoute = Route$15.update({
	id: "/trust-safety",
	path: "/trust-safety",
	getParentRoute: () => Route$35
});
var VehicleRoute = Route$14.update({
	id: "/vehicle",
	path: "/vehicle",
	getParentRoute: () => Route$35
});
var Char91DotmcpChar93ListToolsRoute = Route$13.update({
	id: "/.mcp/list-tools",
	path: "/.mcp/list-tools",
	getParentRoute: () => Route$35
});
var Char91DotwellKnownChar93OauthProtectedResourceRoute = Route$12.update({
	id: "/.well-known/oauth-protected-resource",
	path: "/.well-known/oauth-protected-resource",
	getParentRoute: () => Route$35
});
var AuthenticatedAccountRoute = Route$11.update({
	id: "/account",
	path: "/account",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedComplaintsRoute = Route$10.update({
	id: "/complaints",
	path: "/complaints",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedReportRoute = Route$9.update({
	id: "/report",
	path: "/report",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthenticatedVerifyRoute = Route$8.update({
	id: "/verify",
	path: "/verify",
	getParentRoute: () => AuthenticatedRouteRoute
});
var AuthForgotPasswordRoute = Route$7.update({
	id: "/auth/forgot-password",
	path: "/auth/forgot-password",
	getParentRoute: () => Route$35
});
var AuthLoginRoute = Route$6.update({
	id: "/auth/login",
	path: "/auth/login",
	getParentRoute: () => Route$35
});
var AuthSignupRoute = Route$5.update({
	id: "/auth/signup",
	path: "/auth/signup",
	getParentRoute: () => Route$35
});
var ExploreIndexRoute = Route$4.update({
	id: "/explore/",
	path: "/explore/",
	getParentRoute: () => Route$35
});
var ExplorePostIdRoute = Route$3.update({
	id: "/explore/$postId",
	path: "/explore/$postId",
	getParentRoute: () => Route$35
});
var UUserIdRoute = Route$2.update({
	id: "/u/$userId",
	path: "/u/$userId",
	getParentRoute: () => Route$35
});
var DotlovableOauthConsentRoute = Route$1.update({
	id: "/.lovable/oauth/consent",
	path: "/.lovable/oauth/consent",
	getParentRoute: () => Route$35
});
var Char91DotmcpChar93InvokeToolToolRoute = Route.update({
	id: "/.mcp/invoke-tool/$tool",
	path: "/.mcp/invoke-tool/$tool",
	getParentRoute: () => Route$35
});
var AuthenticatedRouteRouteChildren = {
	AuthenticatedAccountRoute,
	AuthenticatedComplaintsRoute,
	AuthenticatedReportRoute,
	AuthenticatedVerifyRoute
};
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AboutRoute,
	CommunityRoute,
	ContactRoute,
	DashboardRoute,
	EditorsRoute,
	EmergencyRoute,
	FounderRoute,
	FriendsRoute,
	July36Route,
	MapRoute,
	McpRoute,
	MessagesRoute,
	ProfileRoute,
	ProtestRoute,
	ResetPasswordRoute,
	RightsRoute,
	TodosRoute,
	TrustSafetyRoute,
	VehicleRoute,
	Char91DotmcpChar93ListToolsRoute,
	Char91DotwellKnownChar93OauthProtectedResourceRoute,
	AuthForgotPasswordRoute,
	AuthLoginRoute,
	AuthSignupRoute,
	ExplorePostIdRoute,
	UUserIdRoute,
	ExploreIndexRoute,
	DotlovableOauthConsentRoute,
	Char91DotmcpChar93InvokeToolToolRoute
};
var routeTree = Route$35._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
export { SUPABASE_CONFIG_ERROR as C, supabase as E, COMPLAINT_BUCKET as S, isSupabaseConfigured as T, CONTACT_EMAIL as _, Route$3 as a, useAuth as b, kindMeta as c, quickActions as d, community_waterlogging_default as f, Route$21 as g, community_relief_default as h, Route$2 as i, postComments as l, community_road_default as m, Route$1 as n, composerOptions as o, community_streetlight_default as p, oauthApi as r, feedPosts as s, router_exports as t, posts as u, Route$31 as v, getErrorMessage as w, AVATAR_BUCKET as x, useLanguage as y };
