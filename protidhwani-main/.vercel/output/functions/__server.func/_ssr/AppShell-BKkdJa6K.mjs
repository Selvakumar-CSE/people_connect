import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { At as Check, C as Search, Dt as ChevronRight, K as LoaderCircle, N as PenLine, Pt as Bell, R as MessageCircle, Rt as ArrowLeft, St as Circle, X as LayoutGrid, k as Plus, t as X } from "../_libs/lucide-react.mjs";
import { i as TOOLS_NAV, n as COMPOSER_ROUTES, r as SideNav, t as BottomNav } from "./BottomNav-DR-ZWave.mjs";
import { E as supabase, S as COMPLAINT_BUCKET, b as useAuth, o as composerOptions } from "./router-DOWvWpxr.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { a as DropdownMenuItemIndicator, c as DropdownMenuRadioItem$1, d as DropdownMenuSubTrigger$1, f as DropdownMenuTrigger$1, i as DropdownMenuItem$1, l as DropdownMenuSeparator$1, n as DropdownMenuCheckboxItem$1, o as DropdownMenuLabel$1, r as DropdownMenuContent$1, s as DropdownMenuPortal, t as DropdownMenu$1, u as DropdownMenuSubContent$1 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { n as BrandLogo } from "./BrandLogo-B70AAecF.mjs";
import { t as LanguageSwitcher } from "./LanguageSwitcher-ryfmphX6.mjs";
// node_modules/.nitro/vite/services/ssr/assets/AppShell-BKkdJa6K.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Composer() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick: () => setOpen(true),
		className: "fixed bottom-24 left-4 z-40 flex items-center gap-2 rounded-full bg-primary px-5 py-3.5 text-primary-foreground shadow-lift transition-transform hover:scale-105 active:scale-95 lg:bottom-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			lang: "ta",
			className: "text-sm font-semibold",
			children: "পোস্ট করুন"
		})]
	}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 backdrop-blur-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			"aria-label": "Close",
			className: "absolute inset-0",
			onClick: () => setOpen(false)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-2xl rounded-t-[2rem] border border-border bg-card p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-lift duration-300 animate-in slide-in-from-bottom",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-5 h-1.5 w-12 rounded-full bg-border" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5 flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						lang: "ta",
						className: "text-lg font-bold",
						children: "কী জানাতে চান?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-[11px] uppercase tracking-[0.14em] text-muted-foreground",
						children: "Choose a civic post type"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setOpen(false),
						"aria-label": "Close composer",
						className: "grid size-10 place-items-center rounded-2xl border border-border text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-3 gap-3 sm:grid-cols-3",
					children: composerOptions.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: COMPOSER_ROUTES[o.en] ?? "/community",
						onClick: () => setOpen(false),
						className: "flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-3xl border border-border bg-surface p-3 text-center transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card active:scale-95",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-2xl",
								children: o.icon
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "text-sm font-semibold leading-none",
								children: o.bn
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "text-[9px] uppercase tracking-wider text-muted-foreground",
								children: o.en
							})
						]
					}, o.en))
				})
			]
		})]
	})] });
}
var DropdownMenu = DropdownMenu$1;
var DropdownMenuTrigger = DropdownMenuTrigger$1;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuSubTrigger$1, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = DropdownMenuSubTrigger$1.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSubContent$1, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = DropdownMenuSubContent$1.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent$1, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = DropdownMenuContent$1.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = DropdownMenuItem$1.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuCheckboxItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	checked,
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = DropdownMenuCheckboxItem$1.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuRadioItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = DropdownMenuRadioItem$1.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = DropdownMenuLabel$1.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = DropdownMenuSeparator$1.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
var POST_KINDS = [
	{
		kind: "report",
		icon: "📢",
		bn: "অভিযোগ",
		en: "Report",
		tone: "brand"
	},
	{
		kind: "emergency",
		icon: "🚨",
		bn: "জরুরি",
		en: "Emergency",
		tone: "emergency"
	},
	{
		kind: "discussion",
		icon: "💬",
		bn: "আলোচনা",
		en: "Discussion",
		tone: "brand"
	},
	{
		kind: "verified",
		icon: "✅",
		bn: "যাচাইকৃত তথ্য",
		en: "Verified Info",
		tone: "verified"
	},
	{
		kind: "rights",
		icon: "🛡️",
		bn: "অধিকার",
		en: "Rights",
		tone: "verified"
	},
	{
		kind: "missing",
		icon: "👤",
		bn: "নিখোঁজ",
		en: "Missing Person",
		tone: "warning"
	},
	{
		kind: "poll",
		icon: "🗳️",
		bn: "জনমত",
		en: "Poll",
		tone: "brand"
	},
	{
		kind: "event",
		icon: "📅",
		bn: "কর্মসূচি",
		en: "Event",
		tone: "warning"
	}
];
var KIND_MAP = Object.fromEntries(POST_KINDS.map((k) => [k.kind, k]));
var TONE_CLASS = {
	brand: "bg-brand-soft text-primary",
	emergency: "bg-emergency-soft text-emergency",
	verified: "bg-verified-soft text-verified",
	warning: "bg-warning-soft text-warning"
};
var STATUS_LABEL = {
	verified: {
		bn: "যাচাইকৃত",
		en: "Verified",
		cls: "bg-verified-soft text-verified"
	},
	pending: {
		bn: "যাচাই চলছে",
		en: "Under review",
		cls: "bg-warning-soft text-warning"
	},
	disputed: {
		bn: "বিতর্কিত",
		en: "Disputed",
		cls: "bg-emergency-soft text-emergency"
	}
};
var LEVEL_LABEL = {
	critical: {
		bn: "অতি জরুরি",
		en: "Critical"
	},
	high: {
		bn: "উচ্চ",
		en: "High"
	},
	moderate: {
		bn: "মাঝারি",
		en: "Moderate"
	}
};
var DISTRICTS = [
	{
		bn: "சென்னை",
		en: "Chennai"
	},
	{
		bn: "கோயம்புத்தூர்",
		en: "Coimbatore"
	},
	{
		bn: "மதுரை",
		en: "Madurai"
	},
	{
		bn: "திருச்சிராப்பள்ளி",
		en: "Tiruchirappalli"
	},
	{
		bn: "சேலம்",
		en: "Salem"
	},
	{
		bn: "திருநெல்வேலி",
		en: "Tirunelveli"
	},
	{
		bn: "வேலூர்",
		en: "Vellore"
	},
	{
		bn: "ஈரோடு",
		en: "Erode"
	}
];
var TA_DIGITS = [
	"௦",
	"௧",
	"௨",
	"௩",
	"௪",
	"௫",
	"௬",
	"௭",
	"௮",
	"௯"
];
/** 1234 → ১,২৩৪ */
function toBnNumber(value) {
	return value.toLocaleString("en-US").replace(/\d/g, (d) => TA_DIGITS[Number(d)]);
}
/** Bilingual relative time for an ISO timestamp. */
function relativeTime(iso) {
	const diff = Math.max(0, Date.now() - new Date(iso).getTime());
	const mins = Math.floor(diff / 6e4);
	if (mins < 1) return {
		bn: "এইমাত্র",
		en: "just now"
	};
	if (mins < 60) return {
		bn: `${toBnNumber(mins)} মিনিট আগে`,
		en: `${mins} minutes ago`
	};
	const hours = Math.floor(mins / 60);
	if (hours < 24) return {
		bn: `${toBnNumber(hours)} ঘন্টা আগে`,
		en: `${hours} hours ago`
	};
	const days = Math.floor(hours / 24);
	if (days < 30) return {
		bn: `${toBnNumber(days)} দিন আগে`,
		en: `${days} days ago`
	};
	const months = Math.floor(days / 30);
	return {
		bn: `${toBnNumber(months)} মাস আগে`,
		en: `${months} months ago`
	};
}
/** Two-character avatar initials, preferring the Bangla name. */
function initialsFor(nameBn, nameEn) {
	return (nameBn || nameEn || "নাগরিক").trim().slice(0, 2);
}
async function listCategories() {
	const { data, error } = await supabase.from("categories").select("*").order("name_en");
	if (error) throw error;
	return data ?? [];
}
async function listComplaints() {
	const { data, error } = await supabase.from("complaints").select("*, categories(*)").order("created_at", { ascending: false }).limit(50);
	if (error) throw error;
	return data ?? [];
}
async function createComplaint(userId, input) {
	const { data, error } = await supabase.from("complaints").insert({
		...input,
		user_id: userId
	}).select("*").single();
	if (error) throw error;
	return data;
}
async function deleteComplaint(id) {
	const { error } = await supabase.from("complaints").delete().eq("id", id);
	if (error) throw error;
}
/** Upload a complaint photo into `complaint-images/<uid>/<file>`. */
async function uploadComplaintImage(userId, file) {
	const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
	const path = `${userId}/${crypto.randomUUID()}.${ext}`;
	const { error } = await supabase.storage.from(COMPLAINT_BUCKET).upload(path, file);
	if (error) throw error;
	return supabase.storage.from(COMPLAINT_BUCKET).getPublicUrl(path).data.publicUrl;
}
/** Upvote / remove upvote. The DB trigger keeps `complaints.vote_count` in sync. */
async function toggleVote(complaintId, userId) {
	const { data: existing, error: readError } = await supabase.from("votes").select("id").eq("complaint_id", complaintId).eq("user_id", userId).maybeSingle();
	if (readError) throw readError;
	if (existing) {
		const { error } = await supabase.from("votes").delete().eq("id", existing.id);
		if (error) throw error;
		return "removed";
	}
	const { error } = await supabase.from("votes").insert({
		complaint_id: complaintId,
		user_id: userId,
		value: 1
	});
	if (error) throw error;
	return "added";
}
async function listMyVotedComplaintIds(userId) {
	const { data, error } = await supabase.from("votes").select("complaint_id").eq("user_id", userId);
	if (error) throw error;
	return (data ?? []).map((row) => row.complaint_id);
}
async function listNotifications(userId) {
	const { data, error } = await supabase.from("notifications").select("*").eq("user_id", userId).order("created_at", { ascending: false }).limit(30);
	if (error) throw error;
	return data ?? [];
}
async function markNotificationRead(id) {
	const { error } = await supabase.from("notifications").update({ is_read: true }).eq("id", id);
	if (error) throw error;
}
/** Header bell with the signed-in user's latest notifications. */
function NotificationsBell() {
	const { user } = useAuth();
	const queryClient = useQueryClient();
	const { data: items = [], isLoading } = useQuery({
		queryKey: ["notifications", user?.id],
		queryFn: () => listNotifications(user.id),
		enabled: Boolean(user),
		staleTime: 3e4
	});
	const unread = items.filter((n) => !n.is_read).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuTrigger, {
		"aria-label": "বিজ্ঞপ্তি / Notifications",
		className: "relative grid size-11 place-items-center rounded-2xl border border-border bg-card text-muted-foreground transition-colors hover:text-primary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-5" }), unread > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute right-1.5 top-1.5 min-w-4 rounded-full bg-emergency px-1 text-[9px] font-bold leading-4 text-emergency-foreground",
			children: toBnNumber(unread)
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		align: "end",
		className: "max-h-96 w-80 overflow-y-auto p-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "px-2 py-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				lang: "ta",
				className: "block text-sm font-bold",
				children: "বিজ্ঞপ্তি"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				lang: "en",
				className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
				children: "Notifications"
			})]
		}), !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/auth/login",
			className: "mt-1 block rounded-xl bg-brand-soft px-3 py-3 text-center text-xs font-bold text-primary",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					children: "সাইন ইন করুন"
				}),
				" ·",
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "en",
					className: "font-normal",
					children: "Sign in"
				})
			]
		}) : isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "flex items-center gap-2 px-2 py-4 text-xs text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }), " লোড হচ্ছে…"]
		}) : items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "px-2 py-6 text-center text-xs text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				lang: "ta",
				className: "block font-bold",
				children: "নতুন কিছু নেই"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				lang: "en",
				children: "Nothing new"
			})]
		}) : items.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: async () => {
				if (!n.is_read) {
					await markNotificationRead(n.id);
					queryClient.invalidateQueries({ queryKey: ["notifications", user.id] });
				}
			},
			className: cn("block w-full rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-surface", !n.is_read && "bg-brand-soft/60"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "block text-xs font-bold",
					children: n.title
				}),
				n.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mt-0.5 block text-[11px] text-muted-foreground",
					children: n.body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					className: "mt-1 block text-[10px] text-muted-foreground",
					children: relativeTime(n.created_at).bn
				})
			]
		}, n.id))]
	})] });
}
function AppShell({ children, title, subtitle, showSearch = true, onSearchClick, hideComposer = false, showBack = false }) {
	const router = useRouter();
	const { user, signOut } = useAuth();
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground lg:flex",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SideNav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
					className: "sticky top-0 z-30 border-b border-border glass-panel",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto grid max-w-3xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3",
						children: [
							showBack ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								"aria-label": "ফিরে যান / Go back",
								onClick: () => router.history.back(),
								className: "grid size-11 place-items-center rounded-2xl border border-border bg-card text-muted-foreground transition-colors hover:text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-5" })
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-w-0 items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLogo, {
									size: 32,
									className: "shrink-0"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
										lang: "ta",
										className: "truncate text-xl font-bold tracking-tight",
										children: title.bn
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										lang: "en",
										className: "truncate text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground",
										children: [title.en, subtitle ? ` · ${subtitle}` : ""]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex shrink-0 items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageSwitcher, {}),
									showSearch && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										"aria-label": "খুঁজুন / Search",
										onClick: onSearchClick,
										className: "grid size-11 place-items-center rounded-2xl border border-border bg-card text-muted-foreground transition-colors hover:text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/messages",
										search: {},
										"aria-label": "বার্তা / Messages",
										className: "grid size-11 place-items-center rounded-2xl border border-border bg-card text-muted-foreground transition-colors hover:text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotificationsBell, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										"aria-label": "আরও / More",
										onClick: () => setMenuOpen(true),
										className: "grid size-11 place-items-center rounded-2xl border border-border bg-card text-muted-foreground transition-colors hover:text-primary lg:hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "size-5" })
									})
								]
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "mx-auto max-w-3xl px-4 pb-32 pt-5 duration-300 animate-in fade-in slide-in-from-bottom-2 lg:pb-16",
					children
				}, router.state.location.pathname)]
			}),
			!hideComposer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Composer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomNav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/emergency",
				"aria-label": "Emergency",
				className: "fixed bottom-24 right-4 z-40 grid size-14 place-items-center rounded-full bg-emergency text-emergency-foreground shadow-lift transition-transform hover:scale-105 active:scale-95 lg:bottom-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-6" })
			}),
			menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 flex items-end bg-foreground/40 backdrop-blur-sm lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					"aria-label": "Close",
					className: "absolute inset-0",
					onClick: () => setMenuOpen(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full rounded-t-[2rem] border border-border bg-card p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-lift duration-300 animate-in slide-in-from-bottom",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto mb-5 h-1.5 w-12 rounded-full bg-border" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-4 flex items-start justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								lang: "ta",
								className: "text-lg font-bold",
								children: "নাগরিক সেবা"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								lang: "en",
								className: "text-[11px] uppercase tracking-[0.14em] text-muted-foreground",
								children: "Civic tools"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setMenuOpen(false),
								"aria-label": "Close menu",
								className: "grid size-10 place-items-center rounded-2xl border border-border text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-3",
							children: TOOLS_NAV.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: t.to,
								onClick: () => setMenuOpen(false),
								className: "rounded-2xl border border-border bg-surface px-4 py-3 transition-colors active:scale-95",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "block text-sm font-bold",
									children: t.bn
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
									children: t.en
								})]
							}, t.to))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => {
									setMenuOpen(false);
									signOut();
								},
								className: "w-full rounded-2xl border border-border px-4 py-3 text-sm font-semibold",
								children: "সাইন আউট · Sign out"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/auth/login",
								onClick: () => setMenuOpen(false),
								className: "block w-full rounded-2xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground",
								children: "সাইন ইন · Sign in"
							})
						})
					]
				})]
			})
		]
	});
}
export { listMyVotedComplaintIds as _, DropdownMenuItem as a, toggleVote as b, LEVEL_LABEL as c, TONE_CLASS as d, createComplaint as f, listComplaints as g, listCategories as h, DropdownMenuContent as i, POST_KINDS as l, initialsFor as m, DISTRICTS as n, DropdownMenuTrigger as o, deleteComplaint as p, DropdownMenu as r, KIND_MAP as s, AppShell as t, STATUS_LABEL as u, relativeTime as v, uploadComplaintImage as x, toBnNumber as y };
