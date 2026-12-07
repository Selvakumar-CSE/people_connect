import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { t as TodosPanel } from "./TodosPanel-mddlTAER.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/todos-B_IpQODd.js
var import_jsx_runtime = require_jsx_runtime();
function TodosPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: {
			bn: "பணிகள்",
			en: "Todos"
		},
		showSearch: false,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TodosPanel, {})
	});
}
export { TodosPage as component };
