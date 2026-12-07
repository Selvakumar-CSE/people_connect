import { o as __toESM } from "../_runtime.mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { At as Check, K as LoaderCircle, Mt as Camera, Ot as ChevronLeft, S as Send, Tt as CircleCheck, V as MapPin, Y as Lightbulb, _t as Crosshair, d as Trash2, f as TrafficCone, jt as Car, l as TriangleAlert, mt as Droplets, ot as Flame, t as X, y as ShieldAlert } from "../_libs/lucide-react.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { f as createComplaint, h as listCategories, t as AppShell, x as uploadComplaintImage } from "./AppShell-BKkdJa6K.mjs";
import { t as BiText } from "./BiText-Dvc8eWLu.mjs";
import { t as Button } from "./button-CROVVTTZ.mjs";
import { t as Input } from "./input-BPXRsllN.mjs";
import { t as Label } from "./label-C2cjnS6I.mjs";
import { t as Textarea } from "./textarea-m4fVi3FC.mjs";
import { r as resolveNearestArea } from "./bd-areas-BrDbCfc9.mjs";
import { b as useAuth, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/report-D2pSHTvu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Fallback category set for the incident report wizard. When the `categories`
* table has rows, each card is matched to a real category id so reports stay
* queryable; otherwise the label is carried in the report body.
*/
var REPORT_CATEGORIES = [
	{
		key: "crime",
		bn: "অপরাধ ও নিরাপত্তা",
		en: "Crime & safety",
		icon: ShieldAlert,
		match: [
			"crime",
			"safety",
			"security"
		]
	},
	{
		key: "accident",
		bn: "সড়ক দুর্ঘটনা",
		en: "Road accident",
		icon: Car,
		match: ["accident", "road"]
	},
	{
		key: "traffic",
		bn: "যানজট ও রাস্তা",
		en: "Traffic & roads",
		icon: TrafficCone,
		match: ["traffic", "transport"]
	},
	{
		key: "flood",
		bn: "জলাবদ্ধতা",
		en: "Waterlogging & flood",
		icon: Droplets,
		match: ["flood", "water"]
	},
	{
		key: "fire",
		bn: "অগ্নিকাণ্ড",
		en: "Fire hazard",
		icon: Flame,
		match: ["fire"]
	},
	{
		key: "power",
		bn: "বিদ্যুৎ বিভ্রাট",
		en: "Power outage",
		icon: Lightbulb,
		match: ["power", "electric"]
	},
	{
		key: "waste",
		bn: "বর্জ্য ও পরিচ্ছন্নতা",
		en: "Waste & sanitation",
		icon: Trash2,
		match: [
			"waste",
			"garbage",
			"sanitation",
			"clean"
		]
	},
	{
		key: "other",
		bn: "অন্যান্য",
		en: "Other incident",
		icon: TriangleAlert,
		match: ["other", "general"]
	}
];
/** Best-effort mapping from a wizard card to a real `categories.id`. */
function matchCategoryId(category, rows) {
	return rows.find((row) => {
		const name = (row.name_en ?? "").toLowerCase();
		return category.match.some((token) => name.includes(token));
	})?.id ?? null;
}
var STEPS = [
	{
		bn: "ধরন",
		en: "Category"
	},
	{
		bn: "বিবরণ",
		en: "Details"
	},
	{
		bn: "নিশ্চিতকরণ",
		en: "Confirm"
	}
];
var MAX_IMAGE_MB = 5;
function ReportPage() {
	const { user } = useAuth();
	const userId = user?.id ?? "";
	const queryClient = useQueryClient();
	const fileInput = (0, import_react.useRef)(null);
	const [step, setStep] = (0, import_react.useState)(0);
	const [category, setCategory] = (0, import_react.useState)(null);
	const [title, setTitle] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [manualPlace, setManualPlace] = (0, import_react.useState)("");
	const [geo, setGeo] = (0, import_react.useState)(null);
	const [locating, setLocating] = (0, import_react.useState)(false);
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [imageUrl, setImageUrl] = (0, import_react.useState)(null);
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const [reference, setReference] = (0, import_react.useState)(null);
	const categoriesQuery = useQuery({
		queryKey: ["categories"],
		queryFn: listCategories
	});
	const locationLabel = manualPlace.trim() || (geo ? [geo.area, geo.district].filter(Boolean).join(", ") : "") || "";
	function captureLocation() {
		if (typeof navigator === "undefined" || !navigator.geolocation) {
			toast.error("এই ডিভাইসে লোকেশন নেই · Location unavailable on this device");
			return;
		}
		setLocating(true);
		navigator.geolocation.getCurrentPosition((position) => {
			const { latitude, longitude } = position.coords;
			const near = resolveNearestArea(latitude, longitude);
			setGeo({
				lat: Number(latitude.toFixed(5)),
				lng: Number(longitude.toFixed(5)),
				district: near?.district.en ?? null,
				area: near?.union.en ?? null
			});
			setLocating(false);
			toast.success("লোকেশন যুক্ত হয়েছে · Location attached");
		}, () => {
			setLocating(false);
			toast.error("লোকেশন পাওয়া যায়নি — এলাকার নাম লিখুন · Location denied, type the area instead");
		}, {
			enableHighAccuracy: true,
			timeout: 1e4,
			maximumAge: 6e4
		});
	}
	async function handleFile(event) {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (!file) return;
		if (!file.type.startsWith("image/")) {
			toast.error("শুধু ছবি আপলোড করুন · Images only");
			return;
		}
		if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
			toast.error(`ছবি ${MAX_IMAGE_MB} এমবি-র কম হতে হবে · Image must be under ${MAX_IMAGE_MB} MB`);
			return;
		}
		if (preview) URL.revokeObjectURL(preview);
		setPreview(URL.createObjectURL(file));
		setUploading(true);
		try {
			setImageUrl(await uploadComplaintImage(userId, file));
		} catch (error) {
			setImageUrl(null);
			toast.error(getErrorMessage(error));
		} finally {
			setUploading(false);
		}
	}
	function clearPhoto() {
		if (preview) URL.revokeObjectURL(preview);
		setPreview(null);
		setImageUrl(null);
	}
	const submit = useMutation({
		mutationFn: async () => {
			if (!category) throw new Error("Choose a category first");
			const coords = geo ? `${geo.lat}, ${geo.lng}` : null;
			const place = locationLabel || null;
			return createComplaint(userId, {
				title: title.trim(),
				description: `${category.bn} ${category.en}\n\n${description.trim()}${coords ? `\n\nGPS: ${coords}` : ""}`,
				category_id: matchCategoryId(category, categoriesQuery.data ?? []),
				location: place ?? coords,
				district: geo?.district ?? null,
				image_url: imageUrl
			});
		},
		onSuccess: (complaint) => {
			setReference(complaint.id);
			queryClient.invalidateQueries({ queryKey: ["complaints"] });
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	function resetAll() {
		clearPhoto();
		setStep(0);
		setCategory(null);
		setTitle("");
		setDescription("");
		setManualPlace("");
		setGeo(null);
		setReference(null);
	}
	const detailsValid = title.trim().length >= 3 && description.trim().length >= 5;
	if (reference) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: {
			bn: "রিপোর্ট জমা হয়েছে",
			en: "Report submitted"
		},
		hideComposer: true,
		showBack: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-3xl border border-border bg-card p-6 text-center shadow-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-auto grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-7" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
					as: "h2",
					bn: "আপনার রিপোর্ট গ্রহণ করা হয়েছে",
					en: "Your report has been received",
					className: "mt-4 text-xl"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block",
						children: "আপনার এলাকার প্রতিবেশী ও যাচাই ডেস্ক এটি দেখতে পাবে।"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "block text-xs",
						children: "Neighbours in your area and the verification desk can now see it."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 inline-flex items-center gap-2 rounded-2xl border border-border bg-muted/40 px-4 py-2 font-mono text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "uppercase tracking-widest text-muted-foreground",
						children: "Ref"
					}), reference.slice(0, 8).toUpperCase()]
				}),
				preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: preview,
					alt: "Submitted incident photo",
					className: "mx-auto mt-5 max-h-56 w-full rounded-2xl object-cover"
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 grid gap-2 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						className: "rounded-2xl",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/complaints",
							children: "অভিযোগ দেখুন · View reports"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "rounded-2xl",
						onClick: resetAll,
						children: "আরেকটি রিপোর্ট · Report another"
					})]
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "ঘটনা রিপোর্ট",
			en: "Report an incident"
		},
		hideComposer: true,
		showBack: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mb-5 flex items-center gap-2",
				children: STEPS.map((s, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-1 items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("grid size-7 shrink-0 place-items-center rounded-full border text-xs font-bold transition-colors", index < step && "border-primary bg-primary text-primary-foreground", index === step && "border-primary text-primary", index > step && "border-border text-muted-foreground"),
						children: index < step ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3.5" }) : index + 1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 truncate text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "font-semibold",
								children: s.bn
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: s.en
							})
						]
					})]
				}, s.en))
			}),
			step === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-border bg-card p-5 shadow-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
					bn: "ঘটনার ধরন বেছে নিন",
					en: "Choose the incident type",
					className: "text-lg"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-2 gap-3",
					children: REPORT_CATEGORIES.map((item) => {
						const Icon = item.icon;
						const active = category?.key === item.key;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"aria-pressed": active,
							onClick: () => {
								setCategory(item);
								setStep(1);
							},
							className: cn("flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 hover:border-primary/60", active ? "border-primary bg-primary/5" : "border-border bg-background"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: cn("size-5", active ? "text-primary" : "text-muted-foreground") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
								bn: item.bn,
								en: item.en,
								className: "text-sm"
							})]
						}, item.key);
					})
				})]
			}) : null,
			step === 1 && category ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-border bg-card p-5 shadow-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
							bn: "কী ঘটেছে?",
							en: "What happened?",
							className: "text-lg"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "report-title",
								children: "শিরোনাম · Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "report-title",
								value: title,
								maxLength: 200,
								onChange: (event) => setTitle(event.target.value),
								placeholder: "সংক্ষেপে লিখুন · Short summary",
								className: "mt-1.5 rounded-2xl"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "report-body",
								children: "বিস্তারিত · Description"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "report-body",
								value: description,
								maxLength: 5e3,
								rows: 5,
								onChange: (event) => setDescription(event.target.value),
								placeholder: "কখন, কোথায় এবং কী দেখলেন · When, where and what you saw",
								className: "mt-1.5 rounded-2xl"
							})] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-border bg-card p-5 shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
								bn: "ছবি যুক্ত করুন",
								en: "Add a photo",
								className: "text-lg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: fileInput,
								type: "file",
								accept: "image/*",
								capture: "environment",
								onChange: handleFile,
								className: "hidden"
							}),
							preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative mt-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: preview,
										alt: "Incident preview",
										className: "max-h-64 w-full rounded-2xl object-cover"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: clearPhoto,
										"aria-label": "ছবি সরান / Remove photo",
										className: "absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-background/90 text-foreground shadow",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
									}),
									uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute inset-0 grid place-items-center rounded-2xl bg-background/70 text-sm",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-5 animate-spin" })
									}) : null
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => fileInput.current?.click(),
								className: "mt-4 flex w-full flex-col items-center gap-2 rounded-2xl border border-dashed border-border p-8 text-muted-foreground transition-colors hover:border-primary hover:text-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { className: "size-6" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
									bn: "ছবি তুলুন বা আপলোড করুন",
									en: `Take or upload a photo (max ${MAX_IMAGE_MB} MB)`,
									className: "text-sm"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-3xl border border-border bg-card p-5 shadow-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
								bn: "অবস্থান",
								en: "Location",
								className: "text-lg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "outline",
								onClick: captureLocation,
								disabled: locating,
								className: "mt-4 w-full rounded-2xl",
								children: [locating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "mr-2 size-4" }), "বর্তমান অবস্থান · Use my location"]
							}),
							geo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 flex items-start gap-2 rounded-2xl bg-muted/40 p-3 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 size-4 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									[geo.area, geo.district].filter(Boolean).join(", ") || "Pinned",
									" · ",
									geo.lat,
									",",
									" ",
									geo.lng
								] })]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "report-place",
									children: "এলাকা / রাস্তা · Area or street"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "report-place",
									value: manualPlace,
									onChange: (event) => setManualPlace(event.target.value),
									placeholder: "যেমন: মিরপুর ১০, ঢাকা · e.g. Mirpur 10, Dhaka",
									className: "mt-1.5 rounded-2xl"
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							className: "rounded-2xl",
							onClick: () => setStep(0),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "mr-1 size-4" }), " পেছনে · Back"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "flex-1 rounded-2xl",
							disabled: !detailsValid || uploading,
							onClick: () => setStep(2),
							children: "পর্যালোচনা · Review"
						})]
					})
				]
			}) : null,
			step === 2 && category ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl border border-border bg-card p-5 shadow-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BiText, {
							bn: "জমা দেওয়ার আগে দেখে নিন",
							en: "Check before you submit",
							className: "text-lg"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-4 space-y-3 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									bn: "ধরন",
									en: "Category",
									value: `${category.bn} · ${category.en}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									bn: "শিরোনাম",
									en: "Title",
									value: title.trim()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									bn: "বিবরণ",
									en: "Description",
									value: description.trim()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									bn: "অবস্থান",
									en: "Location",
									value: [locationLabel, geo ? `${geo.lat}, ${geo.lng}` : ""].filter(Boolean).join(" · ") || "যোগ করা হয়নি · Not added"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									bn: "ছবি",
									en: "Photo",
									value: imageUrl ? "যুক্ত আছে · Attached" : "নেই · None"
								})
							]
						}),
						preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: preview,
							alt: "Incident preview",
							className: "mt-4 max-h-56 w-full rounded-2xl object-cover"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 rounded-2xl bg-amber-500/10 p-3 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "block font-semibold text-foreground",
								children: "সত্য তথ্য দিন"
							}), "Reports are visible to your community and reviewed by verification desks."]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						className: "rounded-2xl",
						onClick: () => setStep(1),
						disabled: submit.isPending,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "mr-1 size-4" }), " সম্পাদনা · Edit"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						className: "flex-1 rounded-2xl",
						onClick: () => submit.mutate(),
						disabled: submit.isPending || !detailsValid,
						children: [submit.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mr-2 size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "mr-2 size-4" }), "রিপোর্ট জমা দিন · Submit report"]
					})]
				})]
			}) : null
		]
	});
}
function Row({ bn, en, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-1 border-b border-border/60 pb-3 last:border-0 last:pb-0 sm:grid-cols-[9rem_minmax(0,1fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
			className: "text-xs",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "font-semibold",
					children: bn
				}),
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground",
					children: en
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "whitespace-pre-wrap break-words",
			children: value
		})]
	});
}
export { ReportPage as component };
