import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { At as Check, K as LoaderCircle, R as MessageCircle, V as MapPin, o as UserPlus, s as UserMinus, t as X } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { _ as sendFriendRequest, h as respondToRequest, l as findLink, m as removeLink, p as personName, t as Avatar, v as stateFor } from "./PersonRow-B48qpaJp.mjs";
import { t as Button } from "./button-CROVVTTZ.mjs";
import { t as Textarea } from "./textarea-m4fVi3FC.mjs";
import { b as useAuth, i as Route$2, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { a as sendMessage, t as getPerson } from "./messages-BjqAqeDe.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/u._userId-D1K8qX0X.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PersonProfile() {
	const { userId } = Route$2.useParams();
	const { user } = useAuth();
	const meId = user?.id ?? "demo-me";
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const personQuery = useQuery({
		queryKey: ["person", userId],
		queryFn: () => getPerson(userId),
		retry: false
	});
	const linkQuery = useQuery({
		queryKey: [
			"person-link",
			meId,
			userId
		],
		queryFn: () => findLink(meId, userId),
		enabled: Boolean(meId) && meId !== userId,
		retry: false
	});
	const invalidate = () => {
		queryClient.invalidateQueries({ queryKey: [
			"person-link",
			meId,
			userId
		] });
		queryClient.invalidateQueries({ queryKey: ["social-graph", meId] });
	};
	const addMutation = useMutation({
		mutationFn: () => sendFriendRequest(meId, userId),
		onSuccess: () => {
			toast.success("অনুরোধ পাঠানো হয়েছে · Friend request sent");
			invalidate();
		},
		onError: (e) => toast.error(getErrorMessage(e))
	});
	const respondMutation = useMutation({
		mutationFn: (status) => respondToRequest(linkQuery.data.id, status, meId),
		onSuccess: (_d, status) => {
			toast.success(status === "accepted" ? "বন্ধু হিসেবে যুক্ত · Friend added" : "অনুরোধ বাতিল · Declined");
			invalidate();
		},
		onError: (e) => toast.error(getErrorMessage(e))
	});
	const [composerOpen, setComposerOpen] = (0, import_react.useState)(false);
	const [draft, setDraft] = (0, import_react.useState)("");
	const messageMutation = useMutation({
		mutationFn: (body) => sendMessage(meId, userId, body),
		onSuccess: () => {
			setComposerOpen(false);
			setDraft("");
			queryClient.invalidateQueries({ queryKey: ["dm-threads", meId] });
			queryClient.invalidateQueries({ queryKey: [
				"dm-conversation",
				meId,
				userId
			] });
			toast.success("বার্তা পাঠানো হয়েছে · Message sent");
			navigate({
				to: "/messages",
				search: { peer: userId }
			});
		},
		onError: (e) => toast.error(getErrorMessage(e))
	});
	const removeMutation = useMutation({
		mutationFn: () => removeLink(linkQuery.data.id, meId),
		onSuccess: () => {
			toast.success("সংযোগ সরানো হয়েছে · Connection removed");
			invalidate();
		},
		onError: (e) => toast.error(getErrorMessage(e))
	});
	const person = personQuery.data ?? null;
	const name = personName(person);
	const state = stateFor(linkQuery.data ?? null, meId);
	const isMe = meId === userId;
	const busy = addMutation.isPending || respondMutation.isPending || removeMutation.isPending;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: {
			bn: name.bn,
			en: name.en
		},
		subtitle: "Citizen profile",
		showBack: true,
		showSearch: false,
		hideComposer: true,
		children: personQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex items-center gap-2 py-16 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " লোড হচ্ছে · Loading…"]
		}) : !person ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-[2rem] border border-dashed border-border p-10 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				lang: "ta",
				className: "font-semibold",
				children: "এই নাগরিককে পাওয়া যায়নি"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				lang: "en",
				className: "mt-1 text-xs text-muted-foreground",
				children: "This citizen profile is not available."
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-[2rem] border border-border bg-card p-6 text-center shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								person,
								size: 88
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							lang: "ta",
							className: "mt-4 text-xl font-bold",
							children: name.bn
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							lang: "en",
							className: "text-sm text-muted-foreground",
							children: [name.en, person.username ? ` · @${person.username}` : ""]
						}),
						person.district ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 inline-flex items-center gap-1 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-primary",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3" }),
								" ",
								person.district
							]
						}) : null,
						isMe ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/profile",
									children: "নিজের প্রোফাইল · Edit my profile"
								})
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 flex flex-wrap justify-center gap-2",
							children: state === "friends" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => setComposerOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), " বার্তা Message"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								disabled: busy,
								onClick: () => removeMutation.mutate(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "size-4" }), " বন্ধু সরান Unfriend"]
							})] }) : state === "incoming" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								disabled: busy,
								onClick: () => respondMutation.mutate("accepted"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }), " গ্রহণ Accept"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								disabled: busy,
								onClick: () => respondMutation.mutate("declined"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" }), " বাতিল Decline"]
							})] }) : state === "outgoing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								disabled: busy,
								onClick: () => removeMutation.mutate(),
								children: "অপেক্ষমাণ Pending · বাতিল Cancel"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								disabled: busy || !meId,
								onClick: () => addMutation.mutate(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "size-4" }), " বন্ধু হোন Add friend"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "secondary",
								onClick: () => setComposerOpen(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), " বার্তা Message"]
							})] })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "rounded-[2rem] border border-border bg-card p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							lang: "ta",
							className: "text-sm font-bold",
							children: "নাগরিক সংযোগ"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "text-[11px] uppercase tracking-[0.14em] text-muted-foreground",
							children: "Civic connection"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "বন্ধু হলে সরাসরি বার্তা পাঠাতে পারবেন এবং এলাকার রিপোর্ট শেয়ার করতে পারবেন।"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									children: "Once connected you can send direct messages and share area reports."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								variant: "secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/friends",
									children: "বন্ধুরা Friends"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								variant: "secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/messages",
									search: {},
									children: "বার্তা Messages"
								})
							})]
						})
					]
				}),
				composerOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 p-0 backdrop-blur-sm sm:items-center sm:p-6",
					role: "dialog",
					"aria-modal": "true",
					onClick: () => setComposerOpen(false),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full max-w-md rounded-t-[2rem] border border-border bg-card p-5 shadow-lift sm:rounded-[2rem]",
						onClick: (e) => e.stopPropagation(),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									person,
									size: 44
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										lang: "ta",
										className: "truncate text-sm font-bold",
										children: name.bn
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										lang: "en",
										className: "truncate text-[11px] uppercase tracking-wider text-muted-foreground",
										children: name.en
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								autoFocus: true,
								rows: 4,
								value: draft,
								onChange: (e) => setDraft(e.target.value),
								placeholder: "বার্তা লিখুন · Write a message…",
								className: "mt-4",
								onKeyDown: (e) => {
									if (e.key === "Enter" && !e.shiftKey && draft.trim()) {
										e.preventDefault();
										messageMutation.mutate(draft);
									}
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex justify-end gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									onClick: () => setComposerOpen(false),
									children: "বাতিল Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									disabled: !draft.trim() || messageMutation.isPending,
									onClick: () => messageMutation.mutate(draft),
									children: [messageMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), "পাঠান Send"]
								})]
							})
						]
					})
				}) : null
			]
		})
	});
}
export { PersonProfile as component };
