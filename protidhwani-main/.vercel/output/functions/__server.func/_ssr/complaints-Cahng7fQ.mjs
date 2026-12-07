import { o as __toESM } from "../_runtime.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { Bt as ArrowBigUp, K as LoaderCircle, c as Upload, d as Trash2 } from "../_libs/lucide-react.mjs";
import { _ as listMyVotedComplaintIds, b as toggleVote, f as createComplaint, g as listComplaints, h as listCategories, p as deleteComplaint, t as AppShell, x as uploadComplaintImage } from "./AppShell-BKkdJa6K.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as Button } from "./button-CROVVTTZ.mjs";
import { t as Input } from "./input-BPXRsllN.mjs";
import { t as Label } from "./label-C2cjnS6I.mjs";
import { t as Textarea } from "./textarea-m4fVi3FC.mjs";
import { b as useAuth, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/complaints-Cahng7fQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var EMPTY = {
	title: "",
	description: "",
	category_id: "",
	location: "",
	district: "",
	image_url: ""
};
function ComplaintsPage() {
	const { user } = useAuth();
	const userId = user?.id ?? "";
	const queryClient = useQueryClient();
	const [form, setForm] = (0, import_react.useState)(EMPTY);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const categoriesQuery = useQuery({
		queryKey: ["categories"],
		queryFn: listCategories
	});
	const complaintsQuery = useQuery({
		queryKey: ["complaints"],
		queryFn: listComplaints
	});
	const votesQuery = useQuery({
		queryKey: ["my-votes", userId],
		queryFn: () => listMyVotedComplaintIds(userId),
		enabled: Boolean(userId)
	});
	const refresh = () => {
		queryClient.invalidateQueries({ queryKey: ["complaints"] });
		queryClient.invalidateQueries({ queryKey: ["my-votes", userId] });
	};
	const createMutation = useMutation({
		mutationFn: () => createComplaint(userId, {
			title: form.title,
			description: form.description,
			category_id: form.category_id || null,
			location: form.location || null,
			district: form.district || null,
			image_url: form.image_url || null
		}),
		onSuccess: () => {
			toast.success("অভিযোগ জমা হয়েছে — Complaint submitted");
			setForm(EMPTY);
			refresh();
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	const voteMutation = useMutation({
		mutationFn: (id) => toggleVote(id, userId),
		onSuccess: refresh,
		onError: (error) => toast.error(getErrorMessage(error))
	});
	const deleteMutation = useMutation({
		mutationFn: (id) => deleteComplaint(id),
		onSuccess: () => {
			toast.success("মুছে ফেলা হয়েছে — Deleted");
			refresh();
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	async function handleImage(event) {
		const file = event.target.files?.[0];
		if (!file || !userId) return;
		setUploading(true);
		try {
			const url = await uploadComplaintImage(userId, file);
			setForm((prev) => ({
				...prev,
				image_url: url
			}));
			toast.success("ছবি যুক্ত হয়েছে — Photo attached");
		} catch (error) {
			toast.error(getErrorMessage(error));
		} finally {
			setUploading(false);
			event.target.value = "";
		}
	}
	const voted = new Set(votesQuery.data ?? []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "নাগরিক অভিযোগ",
			en: "Citizen complaints"
		},
		showSearch: false,
		hideComposer: true,
		showBack: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "mb-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					lang: "en",
					className: "text-sm text-muted-foreground",
					children: [
						"Citizen complaints ·",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/account",
							className: "text-primary hover:underline",
							children: "প্রোফাইল Profile"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mb-8 space-y-4 rounded-3xl border border-border bg-card p-5",
				onSubmit: (e) => {
					e.preventDefault();
					createMutation.mutate();
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
						htmlFor: "title",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "শিরোনাম"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Title"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "title",
						required: true,
						value: form.title,
						onChange: (e) => setForm({
							...form,
							title: e.target.value
						}),
						className: "mt-1.5"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
						htmlFor: "description",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "বিবরণ"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: "Description"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: "description",
						required: true,
						rows: 3,
						value: form.description,
						onChange: (e) => setForm({
							...form,
							description: e.target.value
						}),
						className: "mt-1.5"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "category",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "শ্রেণি"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Category"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "category",
								value: form.category_id,
								onChange: (e) => setForm({
									...form,
									category_id: e.target.value
								}),
								className: "mt-1.5 h-9 w-full rounded-md border border-input bg-background px-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "— নির্বাচন করুন Select —"
								}), (categoriesQuery.data ?? []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: c.id,
									children: [
										c.name_bn,
										" ",
										c.name_en
									]
								}, c.id))]
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "location",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "এলাকা"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "Location"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "location",
								value: form.location,
								onChange: (e) => setForm({
									...form,
									location: e.target.value
								}),
								className: "mt-1.5"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "district",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "জেলা"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: "District"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "district",
								value: form.district,
								onChange: (e) => setForm({
									...form,
									district: e.target.value
								}),
								className: "mt-1.5"
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex cursor-pointer items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm font-medium hover:bg-secondary",
								children: [
									uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "ছবি যোগ করুন"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "opacity-70",
										children: "Add photo"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										className: "hidden",
										onChange: handleImage,
										disabled: uploading
									})
								]
							}),
							form.image_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: form.image_url,
								alt: "Attached complaint evidence",
								className: "size-12 rounded-lg object-cover",
								loading: "lazy"
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								disabled: createMutation.isPending,
								className: "ml-auto",
								children: [
									createMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "জমা দিন"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "opacity-70",
										children: "Submit"
									})
								]
							})
						]
					})
				]
			}),
			complaintsQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), " লোড হচ্ছে — Loading complaints…"]
			}) : complaintsQuery.isError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: "rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive",
				children: getErrorMessage(complaintsQuery.error)
			}) : (complaintsQuery.data ?? []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					children: "এখনো কোনো অভিযোগ নেই"
				}), " — No complaints yet."]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-3",
				children: (complaintsQuery.data ?? []).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: "rounded-2xl border border-border bg-card p-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => voteMutation.mutate(c.id),
								"aria-label": `Upvote ${c.title}`,
								className: `flex min-w-12 flex-col items-center rounded-xl border px-2 py-1.5 transition-colors ${voted.has(c.id) ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-secondary"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowBigUp, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold",
									children: c.vote_count ?? 0
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										lang: "ta",
										className: "truncate font-semibold text-foreground",
										children: c.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: c.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-xs text-muted-foreground",
										children: [
											c.categories ? `${c.categories.name_bn} ${c.categories.name_en} · ` : "",
											c.location ?? "—",
											" · ",
											c.status
										]
									})
								]
							}),
							c.user_id === userId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": `Delete ${c.title}`,
								onClick: () => deleteMutation.mutate(c.id),
								className: "rounded-lg p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
							}) : null
						]
					})
				}, c.id))
			})
		]
	});
}
export { ComplaintsPage as component };
