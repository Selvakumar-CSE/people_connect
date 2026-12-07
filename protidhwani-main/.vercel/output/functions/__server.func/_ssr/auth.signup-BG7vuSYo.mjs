import { o as __toESM } from "../_runtime.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { K as LoaderCircle } from "../_libs/lucide-react.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as FormAlert, t as AuthCard } from "./AuthCard-DRZkK0pw.mjs";
import { t as Button } from "./button-CROVVTTZ.mjs";
import { t as Input } from "./input-BPXRsllN.mjs";
import { t as Label } from "./label-C2cjnS6I.mjs";
import { C as SUPABASE_CONFIG_ERROR, E as supabase, T as isSupabaseConfigured, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/auth.signup-BG7vuSYo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SignUpPage() {
	const navigate = useNavigate();
	const [fullName, setFullName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [notice, setNotice] = (0, import_react.useState)(null);
	async function handleSubmit(event) {
		event.preventDefault();
		setError(null);
		setNotice(null);
		if (password !== confirm) {
			setError("Passwords do not match.");
			return;
		}
		if (!isSupabaseConfigured) {
			setError(SUPABASE_CONFIG_ERROR);
			return;
		}
		setSubmitting(true);
		const { data, error: signUpError } = await supabase.auth.signUp({
			email,
			password,
			options: {
				emailRedirectTo: window.location.origin,
				data: { full_name: fullName }
			}
		});
		if (signUpError) {
			setSubmitting(false);
			setError(getErrorMessage(signUpError));
			return;
		}
		if (data.session) {
			setSubmitting(false);
			navigate({
				to: "/account",
				replace: true
			});
			return;
		}
		const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
			email,
			password
		});
		setSubmitting(false);
		if (signInData?.session) {
			navigate({
				to: "/account",
				replace: true
			});
			return;
		}
		setError(getErrorMessage(signInError) ?? "Sign up could not be completed. Please try again.");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthCard, {
		bn: "অ্যাকাউন্ট খুলুন",
		en: "Create your account",
		subtitle: "Join the civic network.",
		englishOnly: true,
		children: [
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormAlert, {
				tone: "error",
				message: error
			}) : null,
			notice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormAlert, {
				tone: "success",
				message: notice
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "fullName",
						children: "Full name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "fullName",
						required: true,
						value: fullName,
						onChange: (e) => setFullName(e.target.value),
						className: "mt-1.5"
					})] }),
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "password",
							children: "Password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "password",
							type: "password",
							autoComplete: "new-password",
							required: true,
							minLength: 8,
							value: password,
							onChange: (e) => setPassword(e.target.value),
							className: "mt-1.5"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: "Minimum 8 characters"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "confirm",
						children: "Confirm password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "confirm",
						type: "password",
						autoComplete: "new-password",
						required: true,
						minLength: 8,
						value: confirm,
						onChange: (e) => setConfirm(e.target.value),
						className: "mt-1.5"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						disabled: submitting,
						className: "w-full",
						children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null, "Sign up"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-center text-sm text-muted-foreground",
				children: [
					"Already registered?",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/auth/login",
						className: "font-semibold text-primary hover:underline",
						children: "Log in"
					})
				]
			})
		]
	});
}
export { SignUpPage as component };
