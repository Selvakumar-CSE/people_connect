import { o as __toESM } from "./_runtime.mjs";
import { n as Route$1, r as oauthApi } from "./_ssr/router-DOWvWpxr.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { t as Button } from "./_ssr/button-CROVVTTZ.mjs";
import { F as require_jsx_runtime } from "./_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/_._lovable.oauth.consent-BFmzWTL3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ConsentPage() {
	const details = Route$1.useLoaderData();
	const { authorization_id } = Route$1.useSearch();
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const clientName = details?.client?.name ?? "একটি অ্যাপ · an app";
	async function decide(approve) {
		setBusy(true);
		setError(null);
		const api = oauthApi();
		const { data, error: decisionError } = approve ? await api.approveAuthorization(authorization_id) : await api.denyAuthorization(authorization_id);
		if (decisionError) {
			setBusy(false);
			setError(decisionError.message);
			return;
		}
		const target = data?.redirect_url ?? data?.redirect_to;
		if (!target) {
			setBusy(false);
			setError("No redirect returned by the authorization server.");
			return;
		}
		window.location.href = target;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex min-h-screen items-center justify-center bg-background px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-semibold uppercase tracking-wide text-primary",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "সংযোগের অনুমতি"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-muted-foreground",
							children: "Connection request"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-3 text-xl font-semibold leading-snug text-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						lang: "ta",
						children: [clientName, " আপনার প্রতিধ্বনি অ্যাকাউন্টে যুক্ত হতে চায়"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-1 block text-base font-medium text-muted-foreground",
						children: [clientName, " wants to connect to your Protidhwani account"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "অনুমতি দিলে এই অ্যাপটি আপনার হয়ে পোস্ট, মন্তব্য, সমর্থন ও অভিযোগ পড়তে ও তৈরি করতে পারবে।"
						}),
						" ",
						"It will read and create posts, comments, supports and complaints as you."
					]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "mt-4 rounded-lg bg-destructive/10 p-3 text-sm text-destructive",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "flex-1",
						disabled: busy,
						onClick: () => decide(true),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "অনুমতি দিন"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-70",
								children: "Approve"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "flex-1",
						disabled: busy,
						onClick: () => decide(false),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "বাতিল"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-70",
								children: "Deny"
							})
						]
					})]
				})
			]
		})
	});
}
export { ConsentPage as component };
