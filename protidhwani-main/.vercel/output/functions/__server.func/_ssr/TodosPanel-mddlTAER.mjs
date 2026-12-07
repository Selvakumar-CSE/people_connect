import { o as __toESM } from "../_runtime.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as SUPABASE_CONFIG_ERROR, E as supabase, T as isSupabaseConfigured, b as useAuth, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/TodosPanel-mddlTAER.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TodosPanel({ compact = false }) {
	const { user, loading: authLoading } = useAuth();
	const [todos, setTodos] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [loginRequired, setLoginRequired] = (0, import_react.useState)(false);
	const userId = user?.id;
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		async function loadTodos() {
			if (authLoading) return;
			if (!userId) {
				setTodos([]);
				setError(null);
				setLoginRequired(true);
				setLoading(false);
				return;
			}
			setLoginRequired(false);
			setLoading(true);
			setError(null);
			if (!isSupabaseConfigured) {
				setError(SUPABASE_CONFIG_ERROR);
				setLoading(false);
				return;
			}
			try {
				const { data, error: queryError } = await supabase.from("todos").select("id, name");
				if (cancelled) return;
				if (queryError) setError(getErrorMessage(queryError));
				else setTodos(data ?? []);
			} catch (loadError) {
				if (!cancelled) setError(getErrorMessage(loadError));
			} finally {
				if (!cancelled) setLoading(false);
			}
		}
		loadTodos();
		return () => {
			cancelled = true;
		};
	}, [authLoading, userId]);
	const visibleTodos = compact ? todos.slice(0, 3) : todos;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-3xl border border-border bg-card p-5 shadow-sm",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-bold text-foreground",
					children: "Todos"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Tasks from your Supabase project"
				})] }), compact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/todos",
					className: "text-sm font-semibold text-primary hover:underline",
					children: "View all"
				}) : null]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted-foreground",
				children: "Loading todos…"
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-4 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive",
				children: error
			}) : null,
			!loading && !error && loginRequired ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted-foreground",
				children: [
					"Sign in to view your todos.",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/auth/login",
						search: { redirect: "/todos" },
						className: "font-semibold text-primary hover:underline",
						children: "Sign in"
					})
				]
			}) : null,
			!loading && !error ? loginRequired ? null : visibleTodos.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 list-disc space-y-2 pl-5 text-sm",
				children: visibleTodos.map((todo) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: todo.name }, todo.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted-foreground",
				children: "No todos found."
			}) : null
		]
	});
}
export { TodosPanel as t };
