import { o as __toESM } from "../_runtime.mjs";
import { b as useNavigate, x as useSearch, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { K as LoaderCircle } from "../_libs/lucide-react.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as FormAlert, t as AuthCard } from "./AuthCard-DRZkK0pw.mjs";
import { t as Button } from "./button-CROVVTTZ.mjs";
import { t as Input } from "./input-BPXRsllN.mjs";
import { t as Label } from "./label-C2cjnS6I.mjs";
import { C as SUPABASE_CONFIG_ERROR, E as supabase, T as isSupabaseConfigured, b as useAuth, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/auth.login-DeYotXvl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const navigate = useNavigate();
	const search = useSearch({ from: "/auth/login" });
	const { session, loading: authLoading } = useAuth();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const destination = search.redirect?.startsWith("/") ? search.redirect : "/account";
	(0, import_react.useEffect)(() => {
		if (!authLoading && session) navigate({
			to: destination,
			replace: true
		});
	}, [
		authLoading,
		session,
		destination,
		navigate
	]);
	async function handleSubmit(event) {
		event.preventDefault();
		setError(null);
		if (!isSupabaseConfigured) {
			setError(SUPABASE_CONFIG_ERROR);
			return;
		}
		setSubmitting(true);
		const { error: signInError } = await supabase.auth.signInWithPassword({
			email,
			password
		});
		setSubmitting(false);
		if (signInError) {
			setError(getErrorMessage(signInError));
			return;
		}
		navigate({
			to: destination,
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthCard, {
		bn: "আবার স্বাগতম",
		en: "Welcome back",
		subtitle: "Sign in with your email and password.",
		englishOnly: true,
		children: [
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormAlert, {
				tone: "error",
				message: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "email",
						children: "Email"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "email",
						type: "email",
						autoComplete: "email",
						required: true,
						value: email,
						onChange: (e) => setEmail(e.target.value),
						className: "mt-1.5"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "password",
							children: "Password"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/auth/forgot-password",
							className: "text-xs font-medium text-primary hover:underline",
							children: "Forgot password?"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "password",
						type: "password",
						autoComplete: "current-password",
						required: true,
						minLength: 6,
						value: password,
						onChange: (e) => setPassword(e.target.value),
						className: "mt-1.5"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						disabled: submitting,
						className: "w-full",
						children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null, "Login"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-sm text-muted-foreground",
				children: [
					"No account?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/auth/signup",
						className: "font-semibold text-primary hover:underline",
						children: "Sign up"
					})
				]
			})
		]
	});
}
export { LoginPage as component };
