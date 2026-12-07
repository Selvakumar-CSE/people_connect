import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { K as LoaderCircle, Rt as ArrowLeft, S as Send, r as Users } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { n as DemoNotice, p as personName, r as PersonRow, t as Avatar } from "./PersonRow-B48qpaJp.mjs";
import { t as Button } from "./button-CROVVTTZ.mjs";
import { t as Textarea } from "./textarea-m4fVi3FC.mjs";
import { b as useAuth, g as Route$21, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { a as sendMessage, i as markThreadRead, n as listConversation, o as subscribeToMessages, r as listThreads, t as getPerson } from "./messages-BjqAqeDe.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/messages-DtahZnQq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MessagesPage() {
	const { user } = useAuth();
	const meId = user?.id ?? "demo-me";
	const { peer: peerId } = Route$21.useSearch();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const threadsQuery = useQuery({
		queryKey: ["dm-threads", meId],
		queryFn: () => listThreads(meId),
		enabled: Boolean(meId),
		retry: false
	});
	const peerQuery = useQuery({
		queryKey: ["dm-peer", peerId],
		queryFn: () => getPerson(peerId),
		enabled: Boolean(peerId),
		retry: false
	});
	const convoQuery = useQuery({
		queryKey: [
			"dm-conversation",
			meId,
			peerId
		],
		queryFn: () => listConversation(meId, peerId),
		enabled: Boolean(meId && peerId),
		retry: false
	});
	(0, import_react.useEffect)(() => {
		if (!meId) return;
		return subscribeToMessages(meId, () => {
			queryClient.invalidateQueries({ queryKey: ["dm-threads", meId] });
			queryClient.invalidateQueries({ queryKey: ["dm-conversation", meId] });
		});
	}, [meId, queryClient]);
	(0, import_react.useEffect)(() => {
		if (!meId || !peerId || !convoQuery.data?.length) return;
		if (!convoQuery.data.some((m) => m.recipient_id === meId && !m.read_at)) return;
		markThreadRead(meId, peerId).then(() => {
			queryClient.invalidateQueries({ queryKey: ["dm-threads", meId] });
		});
	}, [
		meId,
		peerId,
		convoQuery.data,
		queryClient
	]);
	const demoMode = (threadsQuery.data ?? []).some((t) => t.peer.id.startsWith("demo-"));
	const [draft, setDraft] = (0, import_react.useState)("");
	const endRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		endRef.current?.scrollIntoView({ block: "end" });
	}, [convoQuery.data?.length, peerId]);
	const sendMutation = useMutation({
		mutationFn: (body) => sendMessage(meId, peerId, body),
		onSuccess: () => {
			setDraft("");
			queryClient.invalidateQueries({ queryKey: [
				"dm-conversation",
				meId,
				peerId
			] });
			queryClient.invalidateQueries({ queryKey: ["dm-threads", meId] });
		},
		onError: (e) => toast.error(getErrorMessage(e))
	});
	const peer = peerQuery.data ?? null;
	const peerLabel = peer ? personName(peer) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: peerLabel ? {
			bn: peerLabel.bn,
			en: peerLabel.en
		} : {
			bn: "বার্তা",
			en: "Messages"
		},
		subtitle: peerId ? "Direct message" : "Inbox",
		hideComposer: true,
		showSearch: false,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl px-4 py-4 pb-28",
			children: [
				demoMode && !peerId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNotice, {}) : null,
				!peerId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "text-sm font-semibold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "কথোপকথন"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "en",
										className: "text-xs font-normal text-muted-foreground",
										children: "Conversations"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								variant: "secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/friends",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4" }), " বন্ধুরা Friends"]
								})
							})]
						}),
						threadsQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 text-sm text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " লোড হচ্ছে · Loading"]
						}) : null,
						threadsQuery.data?.length ? threadsQuery.data.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/messages",
							search: { peer: t.peer.id },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonRow, {
								person: t.peer,
								className: "transition-colors hover:border-primary/50",
								meta: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "line-clamp-1",
									children: [t.last.sender_id === meId ? "আপনি: " : "", t.last.body]
								}),
								actions: t.unread ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-6 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground",
									children: t.unread
								}) : null
							})
						}, t.peer.id)) : threadsQuery.isSuccess && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-dashed border-border p-6 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									lang: "ta",
									className: "text-sm font-semibold",
									children: "কোনো বার্তা নেই"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									lang: "en",
									className: "mt-1 text-xs text-muted-foreground",
									children: "Add friends first, then start a conversation."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "sm",
									className: "mt-3",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/friends",
										children: "বন্ধু খুঁজুন Find friends"
									})
								})
							]
						})
					]
				}) : null,
				peerId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								onClick: () => navigate({
									to: "/messages",
									search: {}
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " ইনবক্স Inbox"]
							}), peer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								person: peer,
								size: 28
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-h-[45vh] space-y-2 rounded-2xl border border-border bg-card p-3",
							children: [
								convoQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground",
									children: "লোড হচ্ছে · Loading"
								}) : null,
								convoQuery.data?.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "py-8 text-center text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "প্রথম বার্তাটি লিখুন"
									}), " · Say hello"]
								}) : null,
								convoQuery.data?.map((m) => {
									const mine = m.sender_id === meId;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `flex ${mine ? "justify-end" : "justify-start"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `max-w-[78%] rounded-2xl px-3 py-2 text-sm ${mine ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "whitespace-pre-wrap break-words",
												children: m.body
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: `mt-1 text-[10px] ${mine ? "text-primary-foreground/70" : "text-muted-foreground"}`,
												children: [new Date(m.created_at).toLocaleTimeString([], {
													hour: "2-digit",
													minute: "2-digit"
												}), mine && m.read_at ? " · পঠিত Read" : ""]
											})]
										})
									}, m.id);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "flex items-end gap-2",
							onSubmit: (e) => {
								e.preventDefault();
								if (draft.trim()) sendMutation.mutate(draft);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								value: draft,
								onChange: (e) => setDraft(e.target.value),
								rows: 2,
								placeholder: "বার্তা লিখুন · Write a message",
								onKeyDown: (e) => {
									if (e.key === "Enter" && !e.shiftKey) {
										e.preventDefault();
										if (draft.trim()) sendMutation.mutate(draft);
									}
								}
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								disabled: !draft.trim() || sendMutation.isPending,
								children: [sendMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "পাঠান Send"
								})]
							})]
						})
					]
				}) : null
			]
		})
	});
}
export { MessagesPage as component };
