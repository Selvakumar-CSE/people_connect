import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { At as Check, C as Search, K as LoaderCircle, R as MessageCircle, o as UserPlus, s as UserMinus, t as X } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./AppShell-BKkdJa6K.mjs";
import { _ as sendFriendRequest, b as subscribeToFriendLinks, g as searchPeople, h as respondToRequest, m as removeLink, n as DemoNotice, r as PersonRow, u as getSocialGraph, v as stateFor } from "./PersonRow-B48qpaJp.mjs";
import { t as Button } from "./button-CROVVTTZ.mjs";
import { t as Input } from "./input-BPXRsllN.mjs";
import { b as useAuth, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/friends-Ceu-5jgn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function FriendsPage() {
	const { user } = useAuth();
	const meId = user?.id ?? "demo-me";
	const queryClient = useQueryClient();
	const [tab, setTab] = (0, import_react.useState)("friends");
	const [term, setTerm] = (0, import_react.useState)("");
	const [debounced, setDebounced] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const t = setTimeout(() => setDebounced(term), 300);
		return () => clearTimeout(t);
	}, [term]);
	const graphQuery = useQuery({
		queryKey: ["social-graph", meId],
		queryFn: () => getSocialGraph(meId),
		enabled: Boolean(meId),
		retry: false
	});
	(0, import_react.useEffect)(() => {
		if (!meId) return;
		return subscribeToFriendLinks(meId, () => {
			queryClient.invalidateQueries({ queryKey: ["social-graph", meId] });
		});
	}, [meId, queryClient]);
	const searchQuery = useQuery({
		queryKey: [
			"people-search",
			meId,
			debounced
		],
		queryFn: () => searchPeople(meId, debounced),
		enabled: Boolean(meId) && tab === "discover",
		retry: false
	});
	const graph = graphQuery.data;
	const demoMode = Boolean(graph?.demo);
	const invalidate = () => {
		queryClient.invalidateQueries({ queryKey: ["social-graph", meId] });
		queryClient.invalidateQueries({ queryKey: ["people-search"] });
	};
	const addMutation = useMutation({
		mutationFn: (peerId) => sendFriendRequest(meId, peerId),
		onSuccess: () => {
			toast.success("অনুরোধ পাঠানো হয়েছে · Friend request sent");
			invalidate();
		},
		onError: (e) => toast.error(getErrorMessage(e))
	});
	const respondMutation = useMutation({
		mutationFn: ({ id, status }) => respondToRequest(id, status, meId),
		onSuccess: (_d, v) => {
			toast.success(v.status === "accepted" ? "বন্ধু হিসেবে যুক্ত · Friend added" : "অনুরোধ বাতিল · Request declined");
			invalidate();
		},
		onError: (e) => toast.error(getErrorMessage(e))
	});
	const removeMutation = useMutation({
		mutationFn: (id) => removeLink(id, meId),
		onSuccess: () => {
			toast.success("সংযোগ সরানো হয়েছে · Connection removed");
			invalidate();
		},
		onError: (e) => toast.error(getErrorMessage(e))
	});
	const busy = addMutation.isPending || respondMutation.isPending || removeMutation.isPending;
	const results = (0, import_react.useMemo)(() => {
		return (searchQuery.data ?? []).map((p) => {
			const link = graph?.byPeer.get(p.id) ?? null;
			return {
				person: p,
				link,
				state: stateFor(link, meId)
			};
		});
	}, [
		searchQuery.data,
		graph,
		meId
	]);
	const tabs = [
		{
			id: "friends",
			bn: "বন্ধুরা",
			en: "Friends",
			count: graph?.friends.length
		},
		{
			id: "requests",
			bn: "অনুরোধ",
			en: "Requests",
			count: (graph?.incoming.length ?? 0) + (graph?.outgoing.length ?? 0)
		},
		{
			id: "discover",
			bn: "খুঁজুন",
			en: "Discover"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: {
			bn: "বন্ধুরা",
			en: "Friends"
		},
		subtitle: "Civic network",
		hideComposer: true,
		showSearch: false,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl space-y-4 px-4 py-4 pb-28",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex gap-2 overflow-x-auto",
					children: tabs.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => setTab(t.id),
						className: `shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${tab === t.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "font-semibold",
								children: t.bn
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "text-xs",
								children: t.en
							}),
							t.count ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ml-1 text-xs",
								children: [
									"(",
									t.count,
									")"
								]
							}) : null
						]
					}, t.id))
				}),
				demoMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNotice, {}) : null,
				graphQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-2 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " লোড হচ্ছে · Loading"]
				}) : null,
				tab === "friends" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "space-y-2",
					children: graph?.friends.length ? graph.friends.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonRow, {
						person: f,
						actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							variant: "secondary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/messages",
								search: { peer: f.id },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: "বার্তা Message"
								})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "ghost",
							disabled: busy,
							onClick: () => f.link && removeMutation.mutate(f.link.id),
							"aria-label": "বন্ধু সরান · Unfriend",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserMinus, { className: "size-4" })
						})] })
					}, f.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						bn: "এখনো কোনো বন্ধু নেই",
						en: "No friends yet — use Discover to find people."
					})
				}) : null,
				tab === "requests" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							bn: "আসা অনুরোধ",
							en: "Incoming requests"
						}), graph?.incoming.length ? graph.incoming.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonRow, {
							person: p,
							actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								disabled: busy,
								onClick: () => p.link && respondMutation.mutate({
									id: p.link.id,
									status: "accepted"
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }), " গ্রহণ"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								disabled: busy,
								onClick: () => p.link && respondMutation.mutate({
									id: p.link.id,
									status: "declined"
								}),
								"aria-label": "বাতিল · Decline",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})] })
						}, p.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							bn: "নতুন অনুরোধ নেই",
							en: "No incoming requests."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionTitle, {
							bn: "পাঠানো অনুরোধ",
							en: "Sent requests"
						}), graph?.outgoing.length ? graph.outgoing.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonRow, {
							person: p,
							meta: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								children: "Pending · অপেক্ষমাণ"
							}),
							actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								disabled: busy,
								onClick: () => p.link && removeMutation.mutate(p.link.id),
								children: "বাতিল Cancel"
							})
						}, p.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							bn: "কোনো অনুরোধ পাঠানো হয়নি",
							en: "You have not sent any requests."
						})]
					})]
				}) : null,
				tab === "discover" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: term,
								onChange: (e) => setTerm(e.target.value),
								placeholder: "নাম বা এলাকা খুঁজুন · Search name, username or district",
								className: "pl-9"
							})]
						}),
						searchQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "খোঁজা হচ্ছে · Searching…"
						}) : null,
						results.length ? results.map(({ person, link, state }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PersonRow, {
							person,
							actions: state === "friends" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								size: "sm",
								variant: "secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/messages",
									search: { peer: person.id },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }), " বার্তা"]
								})
							}) : state === "outgoing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "ghost",
								disabled: true,
								children: "অপেক্ষমাণ Pending"
							}) : state === "incoming" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								disabled: busy,
								onClick: () => link && respondMutation.mutate({
									id: link.id,
									status: "accepted"
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }), " গ্রহণ Accept"]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								disabled: busy,
								onClick: () => addMutation.mutate(person.id),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, { className: "size-4" }), " যোগ Add"]
							})
						}, person.id)) : searchQuery.isSuccess ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
							bn: "কাউকে পাওয়া যায়নি",
							en: "No people matched that search."
						}) : null
					]
				}) : null
			]
		})
	});
}
function SectionTitle({ bn, en }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
		className: "text-sm font-semibold",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				lang: "ta",
				children: bn
			}),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				lang: "en",
				className: "text-xs font-normal text-muted-foreground",
				children: en
			})
		]
	});
}
function EmptyState({ bn, en }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-dashed border-border p-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			lang: "ta",
			className: "text-sm font-semibold",
			children: bn
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			lang: "en",
			className: "mt-1 text-xs text-muted-foreground",
			children: en
		})]
	});
}
export { FriendsPage as component };
