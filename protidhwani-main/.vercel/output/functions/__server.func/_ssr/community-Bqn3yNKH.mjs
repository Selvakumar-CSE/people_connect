import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as useQueryClient, n as useQuery, t as useMutation } from "../_libs/tanstack__react-query.mjs";
import { A as Play, At as Check, C as Search, D as RefreshCw, E as RotateCw, Ft as BadgeCheck, K as LoaderCircle, M as Pencil, N as PenLine, R as MessageCircle, S as Send, V as MapPin, _ as ShieldQuestionMark, b as Share2, bt as Clock, d as Trash2, ft as Ellipsis, k as Plus, l as TriangleAlert, rt as Heart, st as Flag, t as X, tt as ImagePlus, y as ShieldAlert } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as DropdownMenuItem, c as LEVEL_LABEL, d as TONE_CLASS, i as DropdownMenuContent, l as POST_KINDS, m as initialsFor, n as DISTRICTS, o as DropdownMenuTrigger, r as DropdownMenu, s as KIND_MAP, t as AppShell, u as STATUS_LABEL, v as relativeTime, y as toBnNumber } from "./AppShell-BKkdJa6K.mjs";
import { a as SheetTitle, i as SheetHeader, n as SheetContent, t as Sheet } from "./sheet-BY2UVnwY.mjs";
import { F as require_jsx_runtime, a as AlertDialogDescription$1, c as AlertDialogTitle$1, i as AlertDialogContent$1, n as AlertDialogAction$1, o as AlertDialogOverlay$1, r as AlertDialogCancel$1, s as AlertDialogPortal$1, t as AlertDialog$1 } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as AuthorLink } from "./AuthorLink-DBWWRKtv.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { a as deletePostComment, c as listMyFlaggedPostIds, d as listPosts, f as toggleSupport, i as deletePost, l as listMySupportedPostIds, m as uploadPostMedia, n as addPostComment, o as flagPost, p as updatePost, r as createPost, s as isVideoUrl, u as listPostComments } from "./community-DRYNSRR9.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, t as Dialog } from "./dialog-B3Z7FRbM.mjs";
import { n as buttonVariants } from "./button-CROVVTTZ.mjs";
import { E as supabase, b as useAuth, f as community_waterlogging_default, h as community_relief_default, m as community_road_default, p as community_streetlight_default, v as Route$31, w as getErrorMessage } from "./router-DOWvWpxr.mjs";
import { n as AreaScopeSheet, r as useAreaScope, t as AreaScopeBar } from "./useAreaScope-CZux9Wh8.mjs";
import { a as scopeLocationString, n as postInScope } from "./bd-areas-BrDbCfc9.mjs";
// node_modules/.nitro/vite/services/ssr/assets/community-Bqn3yNKH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CommentsSheet({ post, open, onOpenChange, comments, loading, posting, currentUserId, onSubmit, onDelete, onSignIn }) {
	const [body, setBody] = (0, import_react.useState)("");
	const endRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (open) setBody("");
	}, [open, post?.id]);
	(0, import_react.useEffect)(() => {
		endRef.current?.scrollIntoView({ block: "end" });
	}, [comments.length]);
	const send = async (event) => {
		event.preventDefault();
		const text = body.trim();
		if (!text) return;
		await onSubmit(text);
		setBody("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			side: "bottom",
			className: "flex h-[85vh] flex-col gap-0 rounded-t-[1.75rem] p-0 sm:mx-auto sm:max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetHeader, {
					className: "border-b border-border px-6 py-4 text-left",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "ta",
								className: "block text-base font-bold",
								children: [
									"মন্তব্য (",
									toBnNumber(comments.length),
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "en",
								className: "block truncate text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
								children: ["Comments · ", post?.title_en ?? post?.title ?? ""]
							})]
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 space-y-4 overflow-y-auto px-6 py-5",
					children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "লোড হচ্ছে…"
						})]
					}) : comments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "rounded-2xl bg-surface px-4 py-6 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-sm font-bold",
							children: "এখনও কোনো মন্তব্য নেই"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
							children: "No comments yet"
						})]
					}) : comments.map((c) => {
						const time = relativeTime(c.created_at);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [c.author?.avatar_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: c.author.avatar_url,
								alt: "",
								className: "size-9 shrink-0 rounded-xl object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "grid size-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-xs font-bold text-primary",
								children: initialsFor(c.author?.full_name_bn ?? null, c.author?.full_name ?? null)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1 rounded-2xl bg-surface px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											lang: "ta",
											className: "truncate text-xs font-bold",
											children: c.author?.full_name_bn || c.author?.full_name || "নাগরিক"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											lang: "ta",
											className: "shrink-0 text-[10px] text-muted-foreground",
											children: time.bn
										}),
										currentUserId === c.user_id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => onDelete(c),
											"aria-label": "মন্তব্য মুছুন / Delete comment",
											className: "ml-auto shrink-0 text-muted-foreground transition-colors hover:text-emergency",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									lang: "ta",
									className: "mt-1 whitespace-pre-line text-sm leading-relaxed",
									children: c.body
								})]
							})]
						}, c.id);
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })]
				}),
				currentUserId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: send,
					className: "flex items-end gap-2 border-t border-border px-6 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 1,
						value: body,
						onChange: (e) => setBody(e.target.value),
						placeholder: "আপনার মন্তব্য লিখুন · Write a comment",
						className: "max-h-28 min-h-11 flex-1 resize-y rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-primary/60"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: posting || !body.trim(),
						"aria-label": "মন্তব্য পাঠান / Send comment",
						className: "grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95 disabled:opacity-50",
						children: posting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4" })
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-t border-border px-6 py-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onSignIn,
						className: "w-full rounded-full bg-primary px-4 py-3 text-sm font-bold text-primary-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "মন্তব্য করতে সাইন ইন করুন"
							}),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "text-[10px] uppercase tracking-wider opacity-80",
								children: "Sign in to comment"
							})
						]
					})
				})
			]
		})
	});
}
function CommunityPostCard({ post, supported, flagged, isOwner, busy = false, onSupport, onComment, onShare, onFlag, onEdit, onDelete }) {
	const meta = KIND_MAP[post.kind] ?? KIND_MAP.discussion;
	const status = STATUS_LABEL[post.status];
	const time = relativeTime(post.created_at);
	const [lightbox, setLightbox] = (0, import_react.useState)(null);
	const authorBn = post.author?.full_name_bn || post.author?.full_name || "নাগরিক";
	const authorEn = post.author?.full_name || post.author?.username || "Citizen";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		id: `post-${post.id}`,
		"data-testid": "community-post",
		className: cn("group rounded-[1.75rem] border border-border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift", post.kind === "emergency" && "border-emergency/30"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthorLink, {
					userId: post.user_id,
					children: [post.author?.avatar_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: post.author.avatar_url,
						alt: authorEn,
						className: "size-11 shrink-0 rounded-2xl object-cover",
						loading: "lazy"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-base font-bold text-primary",
						children: initialsFor(post.author?.full_name_bn ?? null, post.author?.full_name ?? null)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "truncate text-sm font-bold group-hover/author:text-primary",
								children: authorBn
							}), post.status === "verified" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
								className: "size-4 shrink-0 text-verified",
								"aria-label": "Verified"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block truncate text-[10px] uppercase tracking-wider text-muted-foreground",
							children: authorEn
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: cn("rounded-full px-3 py-1.5 text-center", TONE_CLASS[meta.tone]),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-[11px] font-bold leading-none",
							children: meta.bn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[8px] uppercase tracking-wider opacity-80",
							children: meta.en
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
						"aria-label": "পোস্ট অপশন / Post options",
						className: "grid size-9 place-items-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
						align: "end",
						className: "w-56",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
							onSelect: () => onShare(post),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "শেয়ার"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "ml-auto text-[10px] text-muted-foreground",
									children: "Share"
								})
							]
						}), isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
							onSelect: () => onEdit(post),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "সম্পাদনা"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "ml-auto text-[10px] text-muted-foreground",
									children: "Edit"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
							onSelect: () => onDelete(post),
							className: "text-emergency focus:text-emergency",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "মুছে ফেলুন"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "ml-auto text-[10px] opacity-70",
									children: "Delete"
								})
							]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
							onSelect: () => onFlag(post),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, { className: cn("size-4", flagged && "text-emergency") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: flagged ? "রিপোর্ট করা হয়েছে" : "ভুল তথ্য রিপোর্ট"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "ml-auto text-[10px] text-muted-foreground",
									children: "Flag"
								})
							]
						})]
					})] })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground",
				children: [(post.location || post.district) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-3.5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "font-medium",
							children: post.location || post.district
						}),
						post.district && post.location ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "en",
							className: "opacity-70",
							children: ["· ", post.district]
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "font-medium",
							children: time.bn
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "en",
							className: "opacity-70",
							children: ["· ", time.en]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				lang: "ta",
				className: "mt-4 text-lg font-bold leading-snug tracking-tight",
				children: post.title
			}),
			post.title_en && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				lang: "en",
				className: "mt-1 text-sm font-medium text-muted-foreground",
				children: post.title_en
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				lang: "ta",
				className: "mt-3 whitespace-pre-line text-sm leading-relaxed text-foreground/85",
				children: post.body
			}),
			post.body_en && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				lang: "en",
				className: "mt-1 whitespace-pre-line text-xs leading-relaxed text-muted-foreground",
				children: post.body_en
			}),
			post.level && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-center gap-2 rounded-2xl bg-emergency-soft px-4 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "size-4 shrink-0 text-emergency" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						lang: "ta",
						className: "block text-xs font-bold text-emergency",
						children: ["জরুরি মাত্রা: ", LEVEL_LABEL[post.level].bn]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						lang: "en",
						className: "block text-[10px] uppercase tracking-wider text-emergency/70",
						children: ["Emergency level: ", LEVEL_LABEL[post.level].en]
					})]
				})]
			}),
			post.image_urls.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: post.image_urls.length === 1 ? "mt-4" : post.image_urls.length === 2 ? "mt-4 grid grid-cols-2 gap-1.5" : "mt-4 grid grid-cols-2 gap-1.5",
				children: post.image_urls.slice(0, 4).map((url, i) => {
					const count = Math.min(post.image_urls.length, 4);
					const single = count === 1;
					const span = count === 3 && i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-square";
					const extra = i === 3 && post.image_urls.length > 4 ? post.image_urls.length - 4 : 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setLightbox(url),
						"aria-label": "বড় করে দেখুন / Open media",
						className: `relative overflow-hidden border border-border ${single ? "aspect-square w-full rounded-2xl" : `${span} rounded-xl`}`,
						children: [isVideoUrl(url) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							src: url,
							muted: true,
							playsInline: true,
							preload: "metadata",
							className: "size-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "pointer-events-none absolute inset-0 grid place-items-center bg-foreground/25",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-12 place-items-center rounded-full bg-background/85 text-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-5 fill-current" })
							})
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: url,
							alt: "",
							loading: "lazy",
							className: "size-full object-cover transition-transform duration-300 hover:scale-[1.03]"
						}), extra > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "absolute inset-0 flex items-center justify-center bg-foreground/60 text-xl font-bold text-background",
							children: ["+", extra]
						})]
					}, url);
				})
			}),
			post.tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: post.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					lang: "ta",
					className: "rounded-full border border-border bg-surface px-3 py-1 text-[11px] font-semibold",
					children: ["#", t]
				}, t))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-border pt-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-center gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "support-button",
							disabled: busy,
							onClick: () => onSupport(post),
							"aria-pressed": supported,
							"aria-label": "সমর্থন / Support",
							className: cn("flex items-center gap-1.5 rounded-full px-3 py-2 text-sm transition-colors hover:bg-brand-soft hover:text-primary disabled:opacity-60", supported && "bg-brand-soft text-primary"),
							children: [
								busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-4", supported && "fill-current") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold tabular-nums",
									children: toBnNumber(post.support_count)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "text-xs text-muted-foreground",
									children: "সমর্থন"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "comment-button",
							onClick: () => onComment(post),
							"aria-label": "মন্তব্য / Comments",
							className: "flex items-center gap-1.5 rounded-full px-3 py-2 text-sm transition-colors hover:bg-brand-soft hover:text-primary",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold tabular-nums",
									children: toBnNumber(post.comment_count)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "text-xs text-muted-foreground",
									children: "মন্তব্য"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onShare(post),
							"aria-label": "শেয়ার / Share",
							className: "grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-brand-soft hover:text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4" })
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: cn("flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold", status.cls),
					children: [post.status === "verified" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldQuestionMark, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						children: status.bn
					})]
				})]
			}),
			lightbox && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "dialog",
				"aria-modal": "true",
				onClick: () => setLightbox(null),
				className: "fixed inset-0 z-[70] grid place-items-center bg-black/80 p-6",
				children: isVideoUrl(lightbox) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
					src: lightbox,
					controls: true,
					autoPlay: true,
					playsInline: true,
					onClick: (e) => e.stopPropagation(),
					className: "max-h-[85vh] max-w-full rounded-2xl"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: lightbox,
					alt: "",
					className: "max-h-[85vh] max-w-full rounded-2xl object-contain"
				})
			})
		]
	});
}
function formatSize(bytes) {
	return bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
var EMPTY = {
	title: "",
	title_en: "",
	body: "",
	body_en: "",
	location: "",
	district: "",
	tags: "",
	level: ""
};
var fieldClass = "w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm outline-none transition-colors focus:border-primary/60";
function PostComposerModal({ open, onOpenChange, editing, initialKind = "report", submitting, uploadProgress = [], defaultLocation = "", defaultDistrict = "", onSubmit }) {
	const [kind, setKind] = (0, import_react.useState)(initialKind);
	const [form, setForm] = (0, import_react.useState)({ ...EMPTY });
	const [files, setFiles] = (0, import_react.useState)([]);
	const [keptUrls, setKeptUrls] = (0, import_react.useState)([]);
	const [removedUrls, setRemovedUrls] = (0, import_react.useState)([]);
	const [error, setError] = (0, import_react.useState)(null);
	const fileInput = (0, import_react.useRef)(null);
	/** Stable object URLs so previews don't flicker/leak on every render. */
	const previews = (0, import_react.useMemo)(() => files.map((file) => URL.createObjectURL(file)), [files]);
	(0, import_react.useEffect)(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);
	const itemFor = (index) => uploadProgress.find((item) => item.index === index);
	const failed = uploadProgress.filter((item) => item.status === "error");
	const uploading = uploadProgress.some((item) => item.status === "uploading");
	const overallPct = uploadProgress.length ? Math.round(uploadProgress.reduce((sum, item) => sum + (item.status === "done" ? 100 : item.percent), 0) / uploadProgress.length) : 0;
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setError(null);
		setFiles([]);
		setRemovedUrls([]);
		if (editing) {
			setKind(editing.kind);
			setKeptUrls(editing.image_urls ?? []);
			setForm({
				title: editing.title,
				title_en: editing.title_en ?? "",
				body: editing.body,
				body_en: editing.body_en ?? "",
				location: editing.location ?? "",
				district: editing.district ?? "",
				tags: (editing.tags ?? []).join(", "),
				level: editing.level ?? ""
			});
		} else {
			setKind(initialKind);
			setKeptUrls([]);
			setForm({
				...EMPTY,
				location: defaultLocation,
				district: defaultDistrict
			});
		}
	}, [
		open,
		editing,
		initialKind,
		defaultLocation,
		defaultDistrict
	]);
	const set = (key, value) => setForm((prev) => ({
		...prev,
		[key]: value
	}));
	const handleFiles = (list) => {
		if (!list) return;
		const picked = Array.from(list).filter((f) => f.type.startsWith("image/") || f.type.startsWith("video/"));
		if (picked.length === 0) {
			setError("শুধু ছবি বা ভিডিও দিন · Only photos or videos are supported");
			return;
		}
		if (picked.find((f) => f.type.startsWith("video/") ? f.size > 52428800 : f.size > 5242880)) {
			setError("ছবি সর্বোচ্চ ৫ এমবি, ভিডিও সর্বোচ্চ ৫০ এমবি · Photos up to 5 MB, videos up to 50 MB");
			return;
		}
		setError(null);
		setFiles((prev) => [...prev, ...picked].slice(0, 6));
	};
	const submit = async (event) => {
		event.preventDefault();
		const title = form.title.trim();
		const body = form.body.trim();
		if (title.length < 3 || title.length > 200) {
			setError("শিরোনাম ৩–২০০ অক্ষরের হতে হবে · Title must be 3–200 characters");
			return;
		}
		if (body.length < 5 || body.length > 5e3) {
			setError("বিবরণ কমপক্ষে ৫ অক্ষর (সর্বোচ্চ ৫০০০) · Description must be 5–5000 characters");
			return;
		}
		setError(null);
		await onSubmit({
			kind,
			title,
			title_en: form.title_en.trim() || null,
			body,
			body_en: form.body_en.trim() || null,
			location: form.location.trim() || null,
			district: form.district || null,
			tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean).slice(0, 8),
			image_urls: keptUrls,
			level: form.level ? form.level : null
		}, files, removedUrls);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[92vh] gap-0 overflow-y-auto rounded-[1.75rem] p-0 sm:max-w-lg",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
				className: "border-b border-border px-6 py-5 text-left",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "block text-lg font-bold",
							children: editing ? "পোস্ট সম্পাদনা" : "নাগরিক কম্পোজার"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "block text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
							children: editing ? "Edit post" : "Civic Composer"
						})]
					})
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "space-y-4 px-6 py-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
						lang: "ta",
						className: "mb-2 text-xs font-bold",
						children: ["ধরন ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "font-normal text-muted-foreground",
							children: "· Type"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-4 gap-2",
						children: POST_KINDS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setKind(o.kind),
							"aria-pressed": kind === o.kind,
							className: cn("flex flex-col items-center gap-1 rounded-2xl border border-border bg-surface px-1 py-2.5 transition-all hover:-translate-y-0.5 hover:border-primary/40 active:scale-95", kind === o.kind && cn("border-transparent", TONE_CLASS[o.tone])),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-lg",
								children: o.icon
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "text-[10px] font-bold leading-none",
								children: o.bn
							})]
						}, o.kind))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "mb-1 block text-xs font-bold",
							children: "শিরোনাম (বাংলা) *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							required: true,
							value: form.title,
							onChange: (e) => set("title", e.target.value),
							placeholder: "সংক্ষেপে কী ঘটেছে?",
							className: fieldClass
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground",
							children: "Title (English)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: form.title_en,
							onChange: (e) => set("title_en", e.target.value),
							placeholder: "Short English title",
							className: fieldClass
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							className: "mb-1 block text-xs font-bold",
							children: "বিবরণ (বাংলা) *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							required: true,
							rows: 4,
							value: form.body,
							onChange: (e) => set("body", e.target.value),
							placeholder: "বিস্তারিত লিখুন…",
							className: cn(fieldClass, "resize-y")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							className: "mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground",
							children: "Description (English)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 3,
							value: form.body_en,
							onChange: (e) => set("body_en", e.target.value),
							className: cn(fieldClass, "resize-y")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "ta",
								className: "mb-1 block text-xs font-bold",
								children: ["এলাকা ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "font-normal text-muted-foreground",
									children: "· Area"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: form.location,
								onChange: (e) => set("location", e.target.value),
								placeholder: "মিরপুর ১০",
								className: fieldClass
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								lang: "ta",
								className: "mb-1 block text-xs font-bold",
								children: ["জেলা ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "font-normal text-muted-foreground",
									children: "· District"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: form.district,
								onChange: (e) => set("district", e.target.value),
								className: fieldClass,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "নির্বাচন করুন · Select"
								}), DISTRICTS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: d.en,
									children: [
										d.bn,
										" · ",
										d.en
									]
								}, d.en))]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "ta",
							className: "mb-1 block text-xs font-bold",
							children: ["ট্যাগ ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "font-normal text-muted-foreground",
								children: "· Tags (comma separated)"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: form.tags,
							onChange: (e) => set("tags", e.target.value),
							placeholder: "জলাবদ্ধতা, সড়ক",
							className: fieldClass
						})]
					}),
					(kind === "emergency" || kind === "missing") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "ta",
							className: "mb-1 block text-xs font-bold",
							children: [
								"জরুরি মাত্রা",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "font-normal text-muted-foreground",
									children: "· Urgency"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: form.level,
							onChange: (e) => set("level", e.target.value),
							className: fieldClass,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "নির্বাচন করুন · Select"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "critical",
									children: "অতি জরুরি · Critical"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "high",
									children: "উচ্চ · High"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "moderate",
									children: "মাঝারি · Moderate"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							lang: "ta",
							className: "mb-2 block text-xs font-bold",
							children: [
								"ছবি ও ভিডিও",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "font-normal text-muted-foreground",
									children: "· Photos & videos (max 6)"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								keptUrls.map((url) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "relative size-20 overflow-hidden rounded-2xl border border-border",
									children: [isVideoUrl(url) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
										src: url,
										muted: true,
										playsInline: true,
										className: "size-full object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "pointer-events-none absolute inset-0 grid place-items-center bg-foreground/25 text-background",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-5 fill-current" })
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: url,
										alt: "",
										className: "size-full object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": "ছবি সরান / Remove image",
										onClick: () => {
											setKeptUrls((prev) => prev.filter((u) => u !== url));
											setRemovedUrls((prev) => [...prev, url]);
										},
										className: "absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-background/90",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3" })
									})]
								}, url)),
								files.map((file, i) => {
									const item = itemFor(i);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: cn("relative size-20 overflow-hidden rounded-2xl border border-border", item?.status === "error" && "border-emergency", item?.status === "done" && "border-verified"),
										children: [
											file.type.startsWith("video/") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
												src: previews[i],
												muted: true,
												playsInline: true,
												className: "size-full object-cover"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "pointer-events-none absolute inset-0 grid place-items-center bg-foreground/25 text-background",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-5 fill-current" })
											})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: previews[i],
												alt: "",
												className: "size-full object-cover"
											}),
											item && item.status !== "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: cn("pointer-events-none absolute inset-0 flex flex-col items-center justify-end gap-1 p-1.5 text-[10px] font-bold text-background", item.status === "uploading" && "bg-foreground/55", item.status === "error" && "bg-emergency/70", item.status === "done" && "bg-verified/45"),
												children: [
													item.status === "uploading" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [item.percent, "%"] }),
													item.status === "done" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mb-4 size-5" }),
													item.status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mb-4 size-5" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "h-1 w-full overflow-hidden rounded-full bg-background/40",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block h-full rounded-full bg-background transition-[width] duration-200",
															style: { width: `${item.status === "done" ? 100 : item.percent}%` }
														})
													})
												]
											}),
											!submitting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												"aria-label": "ছবি সরান / Remove image",
												onClick: () => setFiles((prev) => prev.filter((_, idx) => idx !== i)),
												className: "absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-background/90",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3" })
											})
										]
									}, `${file.name}-${i}`);
								}),
								keptUrls.length + files.length < 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => fileInput.current?.click(),
									className: "grid size-20 place-items-center rounded-2xl border border-dashed border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary",
									"aria-label": "ছবি বা ভিডিও যোগ করুন / Add photo or video",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-5" })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: fileInput,
							type: "file",
							accept: "image/*,video/*",
							multiple: true,
							hidden: true,
							onChange: (e) => {
								handleFiles(e.target.files);
								e.target.value = "";
							}
						})
					] }),
					uploadProgress.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-live": "polite",
						className: "space-y-2 rounded-2xl border border-border bg-surface p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									lang: "ta",
									className: "text-xs font-bold",
									children: [
										"আপলোড হচ্ছে",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											lang: "en",
											className: "font-normal text-muted-foreground",
											children: "· Uploading media"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold tabular-nums text-muted-foreground",
									children: [overallPct, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block h-1.5 w-full overflow-hidden rounded-full bg-border",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: cn("block h-full rounded-full transition-[width] duration-300", failed.length ? "bg-emergency" : "bg-primary"),
									style: { width: `${overallPct}%` }
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2 pt-1",
								children: files.map((file, i) => {
									const item = itemFor(i);
									const pct = item?.status === "done" ? 100 : item?.percent ?? 0;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 text-[11px]",
												children: [
													item?.status === "uploading" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3 shrink-0 animate-spin text-primary" }),
													item?.status === "done" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-3 shrink-0 text-verified" }),
													item?.status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-3 shrink-0 text-emergency" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "min-w-0 flex-1 truncate font-medium",
														children: file.name
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "shrink-0 tabular-nums text-muted-foreground",
														children: item?.status === "error" ? "ব্যর্থ · Failed" : `${pct}%`
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "shrink-0 text-muted-foreground",
														children: formatSize(file.size)
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block h-1 w-full overflow-hidden rounded-full bg-border",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: cn("block h-full rounded-full transition-[width] duration-200", item?.status === "error" ? "bg-emergency" : item?.status === "done" ? "bg-verified" : "bg-primary"),
													style: { width: `${item?.status === "error" ? 100 : pct}%` }
												})
											}),
											item?.status === "error" && item.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] leading-snug text-emergency",
												children: item.error
											})
										]
									}, `${file.name}-progress-${i}`);
								})
							}),
							failed.length > 0 && !uploading && !submitting && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: (event) => void submit(event),
								className: "flex w-full items-center justify-center gap-2 rounded-full border border-emergency/40 bg-emergency-soft px-4 py-2.5 text-xs font-bold text-emergency transition-transform hover:-translate-y-0.5 active:scale-95",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "size-3.5" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "ব্যর্থ ফাইল আবার চেষ্টা করুন"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										lang: "en",
										className: "text-[10px] uppercase tracking-wider opacity-80",
										children: [
											"Retry failed (",
											failed.length,
											")"
										]
									})
								]
							})
						]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "rounded-2xl bg-emergency-soft px-4 py-3 text-xs text-emergency",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3 pt-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpenChange(false),
							className: "flex-1 rounded-full border border-border px-4 py-3 text-sm font-semibold transition-colors hover:bg-surface",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "বাতিল"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "text-xs text-muted-foreground",
									children: "Cancel"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: submitting,
							className: "flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 active:scale-95 disabled:opacity-60",
							children: [
								submitting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: editing ? "সংরক্ষণ" : "প্রকাশ করুন"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "text-[10px] uppercase tracking-wider opacity-80",
									children: editing ? "Save" : "Publish"
								})
							]
						})]
					})
				]
			})]
		})
	});
}
var AlertDialog = AlertDialog$1;
var AlertDialogPortal = AlertDialogPortal$1;
var AlertDialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay$1, {
	className: cn("fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
AlertDialogOverlay.displayName = AlertDialogOverlay$1.displayName;
var AlertDialogContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props
})] }));
AlertDialogContent.displayName = AlertDialogContent$1.displayName;
var AlertDialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
AlertDialogHeader.displayName = "AlertDialogHeader";
var AlertDialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
AlertDialogFooter.displayName = "AlertDialogFooter";
var AlertDialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold", className),
	...props
}));
AlertDialogTitle.displayName = AlertDialogTitle$1.displayName;
var AlertDialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
AlertDialogDescription.displayName = AlertDialogDescription$1.displayName;
var AlertDialogAction = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction$1, {
	ref,
	className: cn(buttonVariants(), className),
	...props
}));
AlertDialogAction.displayName = AlertDialogAction$1.displayName;
var AlertDialogCancel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel$1, {
	ref,
	className: cn(buttonVariants({ variant: "outline" }), "mt-2 sm:mt-0", className),
	...props
}));
AlertDialogCancel.displayName = AlertDialogCancel$1.displayName;
var DEMO_POST_PREFIX = "demo-";
var isDemoPost = (id) => id.startsWith(DEMO_POST_PREFIX);
var hoursAgo = (h) => (/* @__PURE__ */ new Date(Date.now() - h * 36e5)).toISOString();
function author(id, bn, en, username) {
	return {
		id,
		full_name: en,
		full_name_bn: bn,
		username,
		avatar_url: null
	};
}
/**
* Seeded demo feed with photos. Used when the live feed has nothing to show
* (fresh Supabase project, filtered-out view, or tables not provisioned yet),
* so the community experience is always demonstrable.
*/
var DEMO_POSTS = [
	{
		id: `${DEMO_POST_PREFIX}waterlogging`,
		user_id: `${DEMO_POST_PREFIX}user-1`,
		kind: "report",
		title: "அயனாவரத்தில் தண்ணீர் தேங்கி போக்குவரத்து நிறுத்தம்",
		title_en: "Waterlogging in Ayanavaram; traffic disrupted",
		body: "இரவு தொடர் மழையால் அயனாவரம் சாலையில் நீர் தேங்கியுள்ளது. பள்ளி மாணவர்கள் பாதிப்பு அடைந்துள்ளனர். வடிகால் சீரமைக்க மாநகராட்சி தலையீடு தேவை.",
		body_en: "Heavy overnight rain has submerged roads in Ayanavaram. School children are affected and the corporation needs to clear the drains urgently.",
		location: "அயனாவரம் · Ayanavaram, சென்னை · Chennai",
		district: "Chennai",
		tags: [
			"জলাবদ্ধতা",
			"waterlogging",
			"drainage"
		],
		image_urls: [community_waterlogging_default],
		level: "high",
		status: "verified",
		support_count: 342,
		comment_count: 2,
		created_at: hoursAgo(3),
		updated_at: hoursAgo(3),
		author: author(`${DEMO_POST_PREFIX}user-1`, "নাফিসা রহমান", "Nafisa Rahman", "nafisa")
	},
	{
		id: `${DEMO_POST_PREFIX}road`,
		user_id: `${DEMO_POST_PREFIX}user-2`,
		kind: "report",
		title: "ভাঙা সড়কে বড় গর্ত, দুর্ঘটনার ঝুঁকি",
		title_en: "Open pit on a broken road is causing accidents",
		body: "আগ্রাবাদ এলাকায় সংস্কারের কাজ অসমাপ্ত রেখে ঠিকাদার চলে গেছে। রাতে গর্তটি দেখা যায় না, ইতিমধ্যে দুটি মোটরসাইকেল দুর্ঘটনা ঘটেছে। ব্যারিকেড ও দ্রুত মেরামত দরকার।",
		body_en: "The contractor left the repair work unfinished in Agrabad. The pit is invisible at night and two motorcycle accidents have already happened. Barricades and immediate repair are needed.",
		location: "আগ্রাবাদ · Agrabad, ডবলমুরিং · Double Mooring",
		district: "Chattogram",
		tags: [
			"সড়ক",
			"road",
			"safety"
		],
		image_urls: [community_road_default],
		level: "moderate",
		status: "pending",
		support_count: 128,
		comment_count: 1,
		created_at: hoursAgo(9),
		updated_at: hoursAgo(9),
		author: author(`${DEMO_POST_PREFIX}user-2`, "তানভীর হাসান", "Tanvir Hasan", "tanvir")
	},
	{
		id: `${DEMO_POST_PREFIX}streetlight`,
		user_id: `${DEMO_POST_PREFIX}user-3`,
		kind: "emergency",
		title: "অন্ধকার সড়কে ছিনতাই বাড়ছে",
		title_en: "Muggings rising on an unlit street",
		body: "শাহজালাল উপশহরের প্রধান সড়কের বাতিগুলো দুই সপ্তাহ ধরে নষ্ট। সন্ধ্যার পর একা চলাচল ঝুঁকিপূর্ণ, গত সপ্তাহে তিনটি ছিনতাইয়ের ঘটনা ঘটেছে। বাতি মেরামত ও টহল বাড়ানো জরুরি।",
		body_en: "Street lamps on the main road of Shahjalal Upashahar have been dead for two weeks. Walking alone after dusk is risky and three muggings happened last week. Lamps must be fixed and patrols increased.",
		location: "উপশহর · Upashahar, সিলেট সদর · Sylhet Sadar",
		district: "Sylhet",
		tags: [
			"নিরাপত্তা",
			"safety",
			"streetlight"
		],
		image_urls: [community_streetlight_default],
		level: "critical",
		status: "pending",
		support_count: 517,
		comment_count: 1,
		created_at: hoursAgo(20),
		updated_at: hoursAgo(20),
		author: author(`${DEMO_POST_PREFIX}user-3`, "সাদিয়া ইসলাম", "Sadia Islam", "sadia")
	},
	{
		id: `${DEMO_POST_PREFIX}relief`,
		user_id: `${DEMO_POST_PREFIX}user-4`,
		kind: "event",
		title: "শনিবার ত্রাণ ও বিশুদ্ধ পানি বিতরণ",
		title_en: "Relief and clean water distribution on Saturday",
		body: "স্থানীয় স্বেচ্ছাসেবকরা শনিবার সকাল ৯টা থেকে দুপুর ১টা পর্যন্ত ত্রাণ ও বিশুদ্ধ পানি বিতরণ করবেন। স্বেচ্ছাসেবক হিসেবে যুক্ত হতে চাইলে কমেন্টে জানান।",
		body_en: "Local volunteers will distribute relief kits and clean water on Saturday from 9am to 1pm. Comment below if you want to join as a volunteer.",
		location: "খালিশপুর · Khalishpur, খালিশপুর · Khalishpur",
		district: "Khulna",
		tags: [
			"ত্রাণ",
			"relief",
			"volunteer"
		],
		image_urls: [community_relief_default],
		level: "moderate",
		status: "verified",
		support_count: 89,
		comment_count: 1,
		created_at: hoursAgo(30),
		updated_at: hoursAgo(30),
		author: author(`${DEMO_POST_PREFIX}user-4`, "রুবেল আহমেদ", "Rubel Ahmed", "rubel")
	}
];
var DEMO_COMMENTS = {
	[`${DEMO_POST_PREFIX}waterlogging`]: [{
		id: `${DEMO_POST_PREFIX}c1`,
		post_id: `${DEMO_POST_PREFIX}waterlogging`,
		user_id: `${DEMO_POST_PREFIX}user-2`,
		body: "কাজীপাড়া অংশেও একই অবস্থা · Same situation in Kazipara.",
		created_at: hoursAgo(2),
		author: author(`${DEMO_POST_PREFIX}user-2`, "তানভীর হাসান", "Tanvir Hasan", "tanvir")
	}, {
		id: `${DEMO_POST_PREFIX}c2`,
		post_id: `${DEMO_POST_PREFIX}waterlogging`,
		user_id: `${DEMO_POST_PREFIX}user-3`,
		body: "সিটি করপোরেশনে অভিযোগ জমা দিয়েছি · Filed a complaint with the city corporation.",
		created_at: hoursAgo(1),
		author: author(`${DEMO_POST_PREFIX}user-3`, "সাদিয়া ইসলাম", "Sadia Islam", "sadia")
	}],
	[`${DEMO_POST_PREFIX}road`]: [{
		id: `${DEMO_POST_PREFIX}c3`,
		post_id: `${DEMO_POST_PREFIX}road`,
		user_id: `${DEMO_POST_PREFIX}user-4`,
		body: "রাতে ব্যারিকেড বসানো দরকার · Barricades are needed at night.",
		created_at: hoursAgo(6),
		author: author(`${DEMO_POST_PREFIX}user-4`, "রুবেল আহমেদ", "Rubel Ahmed", "rubel")
	}],
	[`${DEMO_POST_PREFIX}streetlight`]: [{
		id: `${DEMO_POST_PREFIX}c4`,
		post_id: `${DEMO_POST_PREFIX}streetlight`,
		user_id: `${DEMO_POST_PREFIX}user-1`,
		body: "থানায় জিডি করা হয়েছে · A general diary has been filed.",
		created_at: hoursAgo(12),
		author: author(`${DEMO_POST_PREFIX}user-1`, "নাফিসা রহমান", "Nafisa Rahman", "nafisa")
	}],
	[`${DEMO_POST_PREFIX}relief`]: [{
		id: `${DEMO_POST_PREFIX}c5`,
		post_id: `${DEMO_POST_PREFIX}relief`,
		user_id: `${DEMO_POST_PREFIX}user-2`,
		body: "আমি স্বেচ্ছাসেবক হিসেবে থাকতে চাই · I would like to volunteer.",
		created_at: hoursAgo(20),
		author: author(`${DEMO_POST_PREFIX}user-2`, "তানভীর হাসান", "Tanvir Hasan", "tanvir")
	}]
};
/** Client-side equivalent of the server feed query, for the demo dataset. */
function filterDemoPosts(posts, filters = {}) {
	let list = [...posts];
	if (filters.mine) return [];
	if (filters.kind && filters.kind !== "all") list = list.filter((p) => p.kind === filters.kind);
	if (filters.district) list = list.filter((p) => p.district === filters.district);
	const term = filters.search?.trim().toLowerCase();
	if (term) list = list.filter((p) => [
		p.title,
		p.title_en,
		p.body,
		p.body_en,
		p.location,
		p.district,
		...p.tags
	].filter(Boolean).some((v) => String(v).toLowerCase().includes(term)));
	const sort = filters.sort ?? "recent";
	list.sort((a, b) => {
		if (sort === "top") return b.support_count - a.support_count;
		if (sort === "discussed") return b.comment_count - a.comment_count;
		return b.created_at.localeCompare(a.created_at);
	});
	return list;
}
var SORTS = [
	{
		value: "recent",
		bn: "সাম্প্রতিক",
		en: "Recent"
	},
	{
		value: "top",
		bn: "সর্বাধিক সমর্থিত",
		en: "Top"
	},
	{
		value: "discussed",
		bn: "আলোচিত",
		en: "Discussed"
	}
];
var FLAG_REASONS = [
	{
		value: "misinformation",
		bn: "ভুল তথ্য",
		en: "Misinformation"
	},
	{
		value: "spam",
		bn: "স্প্যাম",
		en: "Spam"
	},
	{
		value: "harassment",
		bn: "হয়রানি",
		en: "Harassment"
	},
	{
		value: "other",
		bn: "অন্যান্য",
		en: "Other"
	}
];
function Community() {
	const { user } = useAuth();
	const navigate = useNavigate();
	const { post: sharedPostId } = Route$31.useSearch();
	const queryClient = useQueryClient();
	const searchRef = (0, import_react.useRef)(null);
	const [kind, setKind] = (0, import_react.useState)("all");
	const [district, setDistrict] = (0, import_react.useState)("");
	const [sort, setSort] = (0, import_react.useState)("recent");
	const [mineOnly, setMineOnly] = (0, import_react.useState)(false);
	const [searchInput, setSearchInput] = (0, import_react.useState)("");
	const [search, setSearch] = (0, import_react.useState)("");
	const [composerOpen, setComposerOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [composerKind, setComposerKind] = (0, import_react.useState)("report");
	const [commentsFor, setCommentsFor] = (0, import_react.useState)(null);
	const [flagFor, setFlagFor] = (0, import_react.useState)(null);
	const [flagReason, setFlagReason] = (0, import_react.useState)("misinformation");
	const [deleteFor, setDeleteFor] = (0, import_react.useState)(null);
	const [busyPostId, setBusyPostId] = (0, import_react.useState)(null);
	const [uploadItems, setUploadItems] = (0, import_react.useState)([]);
	/** Files already uploaded in this composer session — keeps retries cheap. */
	const uploadedRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const [demoPosts, setDemoPosts] = (0, import_react.useState)(DEMO_POSTS);
	const [demoComments, setDemoComments] = (0, import_react.useState)(DEMO_COMMENTS);
	const [demoSupported, setDemoSupported] = (0, import_react.useState)([]);
	const [showDemo, setShowDemo] = (0, import_react.useState)(true);
	const { scope, hydrated, status, accuracyKm, detect, setManual, clear } = useAreaScope();
	const [areaSheetOpen, setAreaSheetOpen] = (0, import_react.useState)(false);
	const handleDetect = (0, import_react.useCallback)(async () => {
		if (await detect()) {
			toast.success("আপনার এলাকা শনাক্ত হয়েছে", { description: "Area detected from your location" });
			setAreaSheetOpen(false);
		} else {
			toast.error("অবস্থান পাওয়া যায়নি", { description: "Location unavailable or denied — choose your area manually" });
			setAreaSheetOpen(true);
		}
	}, [detect]);
	const promptedRef = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (!hydrated || promptedRef.current) return;
		promptedRef.current = true;
		if (!scope) setAreaSheetOpen(true);
	}, [hydrated, scope]);
	(0, import_react.useEffect)(() => {
		const id = setTimeout(() => setSearch(searchInput.trim()), 300);
		return () => clearTimeout(id);
	}, [searchInput]);
	const filters = (0, import_react.useMemo)(() => ({
		kind,
		district: district || scope?.district || null,
		sort,
		search,
		mine: mineOnly && user ? user.id : null
	}), [
		kind,
		district,
		scope?.district,
		sort,
		search,
		mineOnly,
		user
	]);
	const feed = useQuery({
		queryKey: [
			"community",
			"posts",
			filters
		],
		queryFn: () => listPosts(filters)
	});
	const supports = useQuery({
		queryKey: [
			"community",
			"supports",
			user?.id
		],
		queryFn: () => listMySupportedPostIds(user.id),
		enabled: Boolean(user)
	});
	const flags = useQuery({
		queryKey: [
			"community",
			"flags",
			user?.id
		],
		queryFn: () => listMyFlaggedPostIds(user.id),
		enabled: Boolean(user)
	});
	const comments = useQuery({
		queryKey: [
			"community",
			"comments",
			commentsFor?.id
		],
		queryFn: () => listPostComments(commentsFor.id),
		enabled: Boolean(commentsFor) && !isDemoPost(commentsFor.id)
	});
	const invalidateFeed = (0, import_react.useCallback)(() => {
		queryClient.invalidateQueries({ queryKey: ["community", "posts"] });
	}, [queryClient]);
	(0, import_react.useEffect)(() => {
		const channel = supabase.channel("community-feed").on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "posts"
		}, invalidateFeed).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "post_comments"
		}, () => {
			invalidateFeed();
			queryClient.invalidateQueries({ queryKey: ["community", "comments"] });
		}).subscribe();
		return () => {
			supabase.removeChannel(channel);
		};
	}, [invalidateFeed, queryClient]);
	const requireAuth = (0, import_react.useCallback)((message) => {
		if (user) return true;
		toast.error(message, {
			description: "Sign in to continue",
			action: {
				label: "সাইন ইন",
				onClick: () => navigate({
					to: "/auth/login",
					search: { redirect: "/community" }
				})
			}
		});
		return false;
	}, [user, navigate]);
	const savePost = useMutation({
		mutationFn: async ({ input, files }) => {
			let uploaded = [];
			if (files.length) {
				const done = uploadedRef.current;
				const pending = files.filter((file) => !done.has(file));
				setUploadItems(files.map((file, index) => ({
					index,
					status: done.has(file) ? "done" : "pending",
					percent: done.has(file) ? 100 : 0,
					url: done.get(file)
				})));
				if (pending.length) try {
					await uploadPostMedia(user.id, pending, (items) => {
						setUploadItems((prev) => {
							const next = [...prev];
							items.forEach((item) => {
								const original = files.indexOf(pending[item.index]);
								if (original >= 0) next[original] = {
									...item,
									index: original
								};
							});
							return next;
						});
						items.forEach((item) => {
							if (item.status === "done" && item.url) done.set(pending[item.index], item.url);
						});
					});
				} catch (error) {
					throw error;
				}
				uploaded = files.map((file) => done.get(file)).filter(Boolean);
			}
			const payload = {
				...input,
				image_urls: [...input.image_urls, ...uploaded]
			};
			return editing ? updatePost(editing.id, payload) : createPost(user.id, payload);
		},
		onSuccess: () => {
			toast.success(editing ? "পোস্ট হালনাগাদ হয়েছে" : "পোস্ট প্রকাশিত হয়েছে", { description: editing ? "Post updated" : "Your post is live" });
			uploadedRef.current = /* @__PURE__ */ new Map();
			setUploadItems([]);
			setComposerOpen(false);
			setEditing(null);
			invalidateFeed();
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	const removePost = useMutation({
		mutationFn: (post) => deletePost(post.id),
		onSuccess: () => {
			toast.success("পোস্ট মুছে ফেলা হয়েছে", { description: "Post deleted" });
			setDeleteFor(null);
			invalidateFeed();
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	const support = useMutation({
		mutationFn: (post) => toggleSupport(post.id, user.id),
		onMutate: (post) => setBusyPostId(post.id),
		onSuccess: (result) => {
			toast.success(result === "added" ? "সমর্থন যোগ হয়েছে" : "সমর্থন প্রত্যাহার হয়েছে", { description: result === "added" ? "Support added" : "Support removed" });
			queryClient.invalidateQueries({ queryKey: [
				"community",
				"supports",
				user?.id
			] });
			invalidateFeed();
		},
		onError: (error) => toast.error(getErrorMessage(error)),
		onSettled: () => setBusyPostId(null)
	});
	const addComment = useMutation({
		mutationFn: (body) => addPostComment(commentsFor.id, user.id, body),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [
				"community",
				"comments",
				commentsFor?.id
			] });
			invalidateFeed();
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	const removeComment = useMutation({
		mutationFn: (id) => deletePostComment(id),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [
				"community",
				"comments",
				commentsFor?.id
			] });
			invalidateFeed();
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	const submitFlag = useMutation({
		mutationFn: () => flagPost(flagFor.id, user.id, flagReason),
		onSuccess: () => {
			toast.success("রিপোর্ট পাঠানো হয়েছে", { description: "Thanks — moderators will review it" });
			setFlagFor(null);
			queryClient.invalidateQueries({ queryKey: [
				"community",
				"flags",
				user?.id
			] });
		},
		onError: (error) => toast.error(getErrorMessage(error))
	});
	const handleShare = async (post) => {
		const url = `${window.location.origin}/community?post=${post.id}`;
		try {
			if (navigator.share) {
				await navigator.share({
					title: post.title,
					text: post.title_en ?? post.title,
					url
				});
				return;
			}
			await navigator.clipboard.writeText(url);
			toast.success("লিংক কপি হয়েছে", { description: "Link copied to clipboard" });
		} catch {}
	};
	const openComposer = (nextKind) => {
		if (!requireAuth("পোস্ট করতে সাইন ইন করুন")) return;
		setEditing(null);
		setComposerKind(nextKind);
		setComposerOpen(true);
	};
	const inScope = (0, import_react.useCallback)((post) => postInScope(post, scope), [scope]);
	const livePosts = (feed.data ?? []).filter(inScope);
	const demoVisible = filterDemoPosts(demoPosts, filters).filter(inScope);
	const showingDemo = !feed.isLoading && showDemo && demoVisible.length > 0;
	const posts = showingDemo ? [...livePosts, ...demoVisible] : livePosts;
	const toggleDemoSupport = (post) => {
		const on = demoSupported.includes(post.id);
		setDemoSupported((prev) => on ? prev.filter((id) => id !== post.id) : [...prev, post.id]);
		setDemoPosts((prev) => prev.map((p) => p.id === post.id ? {
			...p,
			support_count: p.support_count + (on ? -1 : 1)
		} : p));
		toast.success(on ? "সমর্থন প্রত্যাহার হয়েছে" : "সমর্থন যোগ হয়েছে", { description: on ? "Support removed (demo)" : "Support added (demo)" });
	};
	const addDemoComment = (post, body) => {
		const comment = {
			id: `demo-c-${crypto.randomUUID()}`,
			post_id: post.id,
			user_id: user?.id ?? "demo-guest",
			body,
			created_at: (/* @__PURE__ */ new Date()).toISOString(),
			author: {
				id: user?.id ?? "demo-guest",
				full_name: "You",
				full_name_bn: "আপনি",
				username: "you",
				avatar_url: null
			}
		};
		setDemoComments((prev) => ({
			...prev,
			[post.id]: [...prev[post.id] ?? [], comment]
		}));
		setDemoPosts((prev) => prev.map((p) => p.id === post.id ? {
			...p,
			comment_count: p.comment_count + 1
		} : p));
		toast.success("মন্তব্য যোগ হয়েছে", { description: "Comment added (demo)" });
	};
	(0, import_react.useEffect)(() => {
		if (!sharedPostId || !posts.some((p) => p.id === sharedPostId)) return;
		const el = document.getElementById(`post-${sharedPostId}`);
		if (!el) return;
		el.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
		el.classList.add("ring-2", "ring-primary");
		const timer = setTimeout(() => el.classList.remove("ring-2", "ring-primary"), 2600);
		return () => clearTimeout(timer);
	}, [sharedPostId, posts]);
	const supportedIds = new Set(supports.data ?? []);
	const flaggedIds = new Set(flags.data ?? []);
	const activeFilters = (kind !== "all" ? 1 : 0) + (district ? 1 : 0) + (mineOnly ? 1 : 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AppShell, {
		title: {
			bn: "কমিউনিটি",
			en: "Community"
		},
		subtitle: feed.isLoading ? void 0 : `${posts.length} posts${showingDemo ? ` · ${demoVisible.length} demo` : ""}`,
		onSearchClick: () => searchRef.current?.focus(),
		hideComposer: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaScopeBar, {
				scope,
				status,
				count: posts.length,
				onOpen: () => setAreaSheetOpen(true),
				onDetect: handleDetect
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaScopeSheet, {
				open: areaSheetOpen,
				onOpenChange: setAreaSheetOpen,
				scope,
				status,
				accuracyKm,
				onDetect: handleDetect,
				onApply: (d, up, un) => {
					setDistrict("");
					setManual(d, up, un);
				},
				onClear: clear
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "hidden rounded-[2rem] border border-border bg-card p-5 shadow-card md:block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							lang: "ta",
							className: "text-base font-bold",
							children: "নাগরিক কম্পোজার"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
							children: "Civic Composer"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => openComposer("report"),
						className: "flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 active:scale-95",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "নতুন পোস্ট"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-4 gap-2 sm:grid-cols-8",
					children: POST_KINDS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						onClick: () => openComposer(o.kind),
						className: "flex flex-col items-center gap-1 rounded-3xl border border-border bg-surface px-1 py-3 transition-all hover:-translate-y-0.5 hover:border-primary/40 active:scale-95",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xl",
								children: o.icon
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "text-[11px] font-bold leading-none",
								children: o.bn
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								className: "text-[8px] uppercase tracking-wider text-muted-foreground",
								children: o.en
							})
						]
					}, o.kind))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: searchRef,
								value: searchInput,
								onChange: (e) => setSearchInput(e.target.value),
								placeholder: "খুঁজুন · Search reports, areas, tags",
								"aria-label": "খুঁজুন / Search the community feed",
								className: "w-full rounded-full border border-border bg-card py-3 pl-11 pr-11 text-sm outline-none transition-colors focus:border-primary/60"
							}),
							searchInput && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setSearchInput(""),
								"aria-label": "মুছুন / Clear search",
								className: "absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-surface",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
							active: kind === "all",
							onClick: () => setKind("all"),
							bn: "সব",
							en: "All"
						}), POST_KINDS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
							active: kind === o.kind,
							onClick: () => setKind(o.kind),
							bn: o.bn,
							en: o.en,
							activeClass: TONE_CLASS[o.tone]
						}, o.kind))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: district,
								onChange: (e) => setDistrict(e.target.value),
								"aria-label": "জেলা / District",
								hidden: Boolean(scope),
								className: cn("rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold outline-none", scope && "hidden"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "সব জেলা · All districts"
								}), DISTRICTS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: d.en,
									children: [
										d.bn,
										" · ",
										d.en
									]
								}, d.en))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: sort,
								onChange: (e) => setSort(e.target.value),
								"aria-label": "সাজান / Sort",
								className: "rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold outline-none",
								children: SORTS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: s.value,
									children: [
										s.bn,
										" · ",
										s.en
									]
								}, s.value))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									if (!requireAuth("নিজের পোস্ট দেখতে সাইন ইন করুন")) return;
									setMineOnly((v) => !v);
								},
								"aria-pressed": mineOnly,
								className: cn("rounded-full border border-border px-4 py-2 text-xs font-semibold transition-colors", mineOnly ? "border-transparent bg-brand-soft text-primary" : "bg-card"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "আমার পোস্ট"
									}),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "en",
										className: "text-[10px] text-muted-foreground",
										children: "Mine"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => feed.refetch(),
								"aria-label": "রিফ্রেশ / Refresh",
								className: "grid size-9 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:text-primary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("size-4", feed.isFetching && "animate-spin") })
							}),
							activeFilters > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => {
									setKind("all");
									setDistrict("");
									setMineOnly(false);
								},
								className: "rounded-full px-3 py-2 text-xs font-semibold text-muted-foreground underline-offset-4 hover:underline",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										children: "ফিল্টার মুছুন"
									}),
									" · ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "en",
										children: "Clear"
									})
								]
							})
						]
					})
				]
			}),
			showingDemo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 rounded-[1.75rem] border border-warning/30 bg-warning-soft p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "ta",
							className: "text-sm font-bold text-warning",
							children: "ডেমো পোস্ট দেখানো হচ্ছে"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "mt-0.5 text-[11px] uppercase tracking-[0.14em] text-warning/80",
							children: "Demo mode · Sample posts with photos"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => setShowDemo(false),
						className: "shrink-0 rounded-full bg-warning px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-warning-foreground",
						children: "লুকান · Hide demo"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "ছবিসহ নমুনা পোস্টগুলো ফিডের শেষে দেখানো হচ্ছে; সমর্থন ও মন্তব্য এই সেশনেই সংরক্ষিত থাকে।"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "en",
							children: "Sample posts appear after live posts. Supports and comments on them are kept for this session only."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 space-y-4",
				children: [feed.isLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: [
						0,
						1,
						2
					].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-52 animate-pulse rounded-[1.75rem] border border-border bg-card" }, i))
				}) : feed.isError && !showingDemo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "alert",
					className: "rounded-[1.75rem] border border-emergency/30 bg-emergency-soft p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "ta",
							className: "text-sm font-bold text-emergency",
							children: "ফিড লোড করা যায়নি"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "mt-1 text-xs text-emergency/80",
							children: getErrorMessage(feed.error)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => feed.refetch(),
							className: "mt-4 rounded-full bg-emergency px-4 py-2 text-xs font-bold text-emergency-foreground",
							children: "আবার চেষ্টা করুন · Retry"
						})
					]
				}) : posts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-[1.75rem] border border-dashed border-border bg-card p-10 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "ta",
							className: "text-base font-bold",
							children: "এখনও কোনো পোস্ট নেই"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							lang: "en",
							className: "mt-1 text-xs uppercase tracking-wider text-muted-foreground",
							children: scope ? "No posts in this area yet" : "No posts match this view"
						}),
						scope && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => setAreaSheetOpen(true),
							className: "mx-auto mt-3 block rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "অন্য এলাকা দেখুন"
								}),
								" · ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									children: "Change area"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => openComposer("report"),
							className: "mx-auto mt-5 flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-primary-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "প্রথম পোস্টটি করুন"
							})]
						})
					]
				}) : posts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5",
					children: [isDemoPost(post.id) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "ml-1 inline-flex items-center gap-1 rounded-full bg-warning-soft px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-warning",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "ডেমো"
						}), " · Demo"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommunityPostCard, {
						post,
						supported: isDemoPost(post.id) ? demoSupported.includes(post.id) : supportedIds.has(post.id),
						flagged: flaggedIds.has(post.id),
						isOwner: !isDemoPost(post.id) && user?.id === post.user_id,
						busy: busyPostId === post.id,
						onSupport: (p) => {
							if (isDemoPost(p.id)) {
								toggleDemoSupport(p);
								return;
							}
							if (!requireAuth("সমর্থন করতে সাইন ইন করুন")) return;
							support.mutate(p);
						},
						onComment: setCommentsFor,
						onShare: handleShare,
						onFlag: (p) => {
							if (isDemoPost(p.id)) {
								toast.success("রিপোর্ট পাঠানো হয়েছে", { description: "Flag recorded in demo mode" });
								return;
							}
							if (!requireAuth("রিপোর্ট করতে সাইন ইন করুন")) return;
							setFlagReason("misinformation");
							setFlagFor(p);
						},
						onEdit: (p) => {
							setEditing(p);
							setComposerOpen(true);
						},
						onDelete: setDeleteFor
					})]
				}, post.id)), feed.isFetching && !feed.isLoading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center justify-center gap-2 py-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }), " হালনাগাদ হচ্ছে · Updating"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => openComposer("report"),
				"aria-label": "নতুন পোস্ট / New post",
				className: "fixed bottom-40 right-4 z-40 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift transition-transform hover:scale-105 active:scale-95 lg:bottom-24",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "size-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostComposerModal, {
				open: composerOpen,
				onOpenChange: (open) => {
					setComposerOpen(open);
					if (!open) {
						setEditing(null);
						setUploadItems([]);
						uploadedRef.current = /* @__PURE__ */ new Map();
					}
				},
				editing,
				initialKind: composerKind,
				submitting: savePost.isPending,
				uploadProgress: uploadItems,
				defaultLocation: scope ? scopeLocationString(scope) : "",
				defaultDistrict: scope?.district ?? "",
				onSubmit: async (input, files, removed) => {
					await savePost.mutateAsync({
						input,
						files,
						removed
					});
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommentsSheet, {
				post: commentsFor,
				open: Boolean(commentsFor),
				onOpenChange: (open) => !open && setCommentsFor(null),
				comments: commentsFor && isDemoPost(commentsFor.id) ? demoComments[commentsFor.id] ?? [] : comments.data ?? [],
				loading: comments.isLoading,
				posting: addComment.isPending,
				currentUserId: user?.id ?? (commentsFor && isDemoPost(commentsFor.id) ? "demo-guest" : null),
				onSubmit: async (body) => {
					if (commentsFor && isDemoPost(commentsFor.id)) {
						addDemoComment(commentsFor, body);
						return;
					}
					await addComment.mutateAsync(body);
				},
				onDelete: (c) => {
					if (isDemoPost(c.post_id)) {
						setDemoComments((prev) => ({
							...prev,
							[c.post_id]: (prev[c.post_id] ?? []).filter((x) => x.id !== c.id)
						}));
						setDemoPosts((prev) => prev.map((p) => p.id === c.post_id ? {
							...p,
							comment_count: Math.max(0, p.comment_count - 1)
						} : p));
						return;
					}
					removeComment.mutate(c.id);
				},
				onSignIn: () => navigate({
					to: "/auth/login",
					search: { redirect: "/community" }
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: Boolean(flagFor),
				onOpenChange: (open) => !open && setFlagFor(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "rounded-[1.75rem] sm:max-w-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
							className: "text-left",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "ta",
										className: "block text-base font-bold",
										children: "ভুল তথ্য রিপোর্ট করুন"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										lang: "en",
										className: "block text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
										children: "Report this post"
									})]
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: FLAG_REASONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setFlagReason(r.value),
								"aria-pressed": flagReason === r.value,
								className: cn("flex w-full items-center justify-between rounded-2xl border border-border px-4 py-3 text-left transition-colors", flagReason === r.value ? "border-transparent bg-brand-soft text-primary" : "bg-surface"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "text-sm font-bold",
									children: r.bn
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "text-[10px] uppercase tracking-wider text-muted-foreground",
									children: r.en
								})]
							}, r.value))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => submitFlag.mutate(),
							disabled: submitFlag.isPending,
							className: "mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-emergency px-4 py-3 text-sm font-bold text-emergency-foreground disabled:opacity-60",
							children: [
								submitFlag.isPending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									children: "রিপোর্ট পাঠান"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "text-[10px] uppercase tracking-wider opacity-80",
									children: "Submit report"
								})
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialog, {
				open: Boolean(deleteFor),
				onOpenChange: (open) => !open && setDeleteFor(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogContent, {
					className: "rounded-[1.75rem]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogTitle, {
						lang: "ta",
						children: "পোস্টটি মুছে ফেলবেন?"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogDescription, {
						lang: "en",
						children: "This permanently deletes the post along with its supports and comments."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AlertDialogFooter, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogCancel, { children: "বাতিল · Cancel" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlertDialogAction, {
						onClick: () => deleteFor && removePost.mutate(deleteFor),
						className: "bg-emergency text-emergency-foreground hover:bg-emergency/90",
						children: "মুছে ফেলুন · Delete"
					})] })]
				})
			})
		]
	});
}
function FilterChip({ active, onClick, bn, en, activeClass = "bg-brand-soft text-primary" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick,
		"aria-pressed": active,
		className: cn("shrink-0 rounded-full border border-border bg-card px-4 py-2 transition-all hover:-translate-y-0.5 active:scale-95", active && cn("border-transparent", activeClass)),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			lang: "ta",
			className: "block text-xs font-bold leading-none",
			children: bn
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			lang: "en",
			className: "block text-[8px] uppercase tracking-wider opacity-70",
			children: en
		})]
	});
}
export { Community as component };
