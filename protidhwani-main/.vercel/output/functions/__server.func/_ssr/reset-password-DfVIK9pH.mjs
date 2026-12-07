import { o as __toESM } from "../_runtime.mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { K as LoaderCircle } from "../_libs/lucide-react.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as FormAlert, t as AuthCard } from "./AuthCard-DRZkK0pw.mjs";
import { t as Button } from "./button-CROVVTTZ.mjs";
import { t as Input } from "./input-BPXRsllN.mjs";
import { t as Label } from "./label-C2cjnS6I.mjs";
import { E as supabase, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/reset-password-DfVIK9pH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResetPasswordPage() {
	const navigate = useNavigate();
	const [ready, setReady] = (0, import_react.useState)(false);
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirm, setConfirm] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [done, setDone] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const { data: sub } = supabase.auth.onAuthStateChange((event) => {
			if (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") setReady(true);
		});
		supabase.auth.getSession().then(({ data }) => {
			if (data.session) setReady(true);
			else if (!window.location.hash.includes("type=recovery")) setError("রিকভারি লিংক অবৈধ — This reset link is invalid or has expired.");
		});
		return () => sub.subscription.unsubscribe();
	}, []);
	async function handleSubmit(event) {
		event.preventDefault();
		setError(null);
		if (password !== confirm) {
			setError("পাসওয়ার্ড মিলছে না — Passwords do not match.");
			return;
		}
		setSubmitting(true);
		const { error: updateError } = await supabase.auth.updateUser({ password });
		setSubmitting(false);
		if (updateError) {
			setError(getErrorMessage(updateError));
			return;
		}
		setDone(true);
		setTimeout(() => navigate({
			to: "/account",
			replace: true
		}), 1200);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthCard, {
		bn: "নতুন পাসওয়ার্ড দিন",
		en: "Set a new password",
		subtitle: "কমপক্ষে ৮ অক্ষর ব্যবহার করুন",
		children: [
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormAlert, {
				tone: "error",
				message: error
			}) : null,
			done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormAlert, {
				tone: "success",
				message: "পাসওয়ার্ড হালনাগাদ হয়েছে — Password updated."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
						htmlFor: "password",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "নতুন পাসওয়ার্ড"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "New password"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "password",
						type: "password",
						autoComplete: "new-password",
						required: true,
						minLength: 8,
						value: password,
						onChange: (e) => setPassword(e.target.value),
						className: "mt-1.5"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
						htmlFor: "confirm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "নিশ্চিত করুন"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Confirm"
							})
						]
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
						disabled: submitting || !ready,
						className: "w-full",
						children: [
							submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "সংরক্ষণ করুন"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "opacity-70",
								children: "Save password"
							})
						]
					})
				]
			})
		]
	});
}
export { ResetPasswordPage as component };
