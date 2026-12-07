import { o as __toESM } from "../_runtime.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as BrandLockup } from "./BrandLogo-B70AAecF.mjs";
import { t as LanguageSwitcher } from "./LanguageSwitcher-ryfmphX6.mjs";
import { $ as Landmark, C as Search, Dt as ChevronRight, It as ArrowUpRight, O as Radio, Ot as ChevronLeft, Pt as Bell, R as MessageCircle, Tt as CircleCheck, V as MapPin, b as Share2, g as Siren, l as TriangleAlert, r as Users, u as TrendingUp, v as ShieldCheck, w as Scale } from "../_libs/lucide-react.mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-Co_wkiXl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopBar, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PillarGrid, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedAndTrending, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationBand, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmergencyStrip, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicInfo, {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
var LANDING_NAV = [
	{
		to: "/dashboard",
		en: "Feed"
	},
	{
		to: "/complaints",
		en: "Report"
	},
	{
		to: "/rights",
		en: "Rights"
	},
	{
		to: "/explore",
		en: "Fact-check"
	},
	{
		to: "/map",
		en: "Safety"
	},
	{
		to: "/community",
		en: "Public Info"
	}
];
function TopBar() {
	const navigate = useNavigate();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "ml-auto",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageSwitcher, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "ml-6 hidden items-center gap-1 lg:flex",
					children: LANDING_NAV.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: l.to,
						className: "rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
						children: l.en
					}, l.en))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: (e) => {
								e.preventDefault();
								navigate({ to: "/explore" });
							},
							role: "search",
							className: "hidden items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 md:flex",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "submit",
									"aria-label": "தேடுங்கள் / Search",
									className: "tap grid place-items-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4 text-muted-foreground" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "q",
									placeholder: "Search reports, laws, alerts…",
									className: "w-56 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("kbd", {
									className: "rounded border border-border bg-background px-1.5 text-[10px] text-muted-foreground",
									children: "⌘K"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/explore",
							"aria-label": "எச்சரிக்கைகள் / Alerts",
							className: "tap grid h-9 w-9 place-items-center rounded-full border border-border bg-surface text-foreground/80 hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/explore",
							className: "tap inline-flex items-center gap-1 rounded-full bg-primary px-3.5 py-1.5 text-sm font-semibold text-primary-foreground shadow-[0_4px_20px_-6px_var(--color-primary)]",
							children: ["Explore the feed", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" })]
						})
					]
				})
			]
		})
	});
}
function Logo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: "flex items-center gap-2.5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandLockup, { size: 36 })
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative mt-8 overflow-hidden rounded-[32px] border border-border bg-surface",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": true,
			className: "pointer-events-none absolute inset-0 opacity-[0.35]",
			style: { backgroundImage: "radial-gradient(circle at 20% 0%, color-mix(in oklab, var(--color-primary) 22%, transparent), transparent 55%), radial-gradient(circle at 90% 100%, color-mix(in oklab, var(--color-warning) 20%, transparent), transparent 50%)" }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:p-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "relative flex h-2 w-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 animate-ping rounded-full bg-emergency/60" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative h-2 w-2 rounded-full bg-emergency" })]
					}), "Live civic pulse · தமிழ்நாடு முழுவதும்"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-5 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl",
					children: [
						"The voice of every citizen,",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "bn bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent",
							children: "குடிமக்கள் குரல்"
						}),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-foreground/70",
							children: "of a nation."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base",
					children: "Report incidents, know your rights, verify what you read, and stay safe during crises — all in one trusted, community-verified space built for Tamil Nadu."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-7 flex flex-wrap items-center gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/explore",
						className: "tap inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								className: "bn",
								children: "செய்திப் பகுதியைப் பார்க்க"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								children: "Explore the feed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "mt-10 grid max-w-lg grid-cols-3 gap-4",
					children: [
						{
							k: "2.4M+",
							v: "Citizens"
						},
						{
							k: "38",
							v: "Districts covered"
						},
						{
							k: "98%",
							v: "Verified reports"
						}
					].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-border bg-background/70 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "bn text-lg font-bold tracking-tight",
							children: s.k
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-0.5 text-[11px] uppercase tracking-wider text-muted-foreground",
							children: s.v
						})]
					}, s.v))
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-4 rounded-[36px] bg-gradient-to-br from-primary/10 to-transparent blur-2xl" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "card-soft relative overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between border-b border-border/70 px-5 py-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-medium text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3.5 w-3.5" }), "Chennai · Ayanavaram"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-full bg-verified/10 px-2 py-0.5 text-[11px] font-semibold text-verified",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }), " Verified"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emergency",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-3.5 w-3.5" }), " Water logging"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-lg font-semibold leading-snug",
									children: "Waterlogging on Ayanavaram Road after heavy rain"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "bn mt-1.5 text-sm text-muted-foreground",
									children: "அயனாவரம் சாலையில் மழைநீர் தேங்கியுள்ளதால் போக்குவரத்து பாதிப்பு. மாற்றுப் பாதையைப் பயன்படுத்துங்கள்."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 grid grid-cols-3 gap-2",
									children: [
										"3 photos",
										"1 video",
										"12 witnesses"
									].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-xl border border-border bg-surface px-2 py-2 text-center text-[11px] font-medium text-muted-foreground",
										children: t
									}, t))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex items-center justify-between border-t border-border/70 pt-4 text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-3.5 w-3.5" }), " 4.2k"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3.5 w-3.5" }), " 318"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-3.5 w-3.5" }), " 1.1k"]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "12 min ago" })]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "card-soft absolute -bottom-4 -left-4 hidden items-center gap-2 rounded-2xl px-3 py-2 sm:flex",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-8 w-8 place-items-center rounded-xl bg-verified/10 text-verified",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pr-1 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-semibold",
								children: "Cross-verified"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-muted-foreground",
								children: "by 3 sources"
							})]
						})]
					})
				]
			})]
		})]
	});
}
var pillars = [
	{
		icon: Siren,
		tone: "emergency",
		title: "Incident Reporting",
		bn: "சம்பவத்தைப் புகாரளிக்கவும்",
		desc: "Photo, video, geo-tagged reports with anonymous options for citizens who need to be heard without being exposed.",
		stat: "௪௨ ஆயிரத்துக்கும் மேற்பட்ட புகார்கள் இந்த மாதம்",
		cta: "File a report",
		to: "/complaints"
	},
	{
		icon: Scale,
		tone: "primary",
		title: "Know Your Rights",
		bn: "உங்கள் உரிமைகளை அறியுங்கள்",
		desc: "Plain-language legal explainers and citizen protections written by lawyers, translated for everyone.",
		stat: "௧௨௦க்கும் மேற்பட்ட உரிமை விளக்கங்கள்",
		cta: "Read explainers",
		to: "/rights"
	},
	{
		icon: ShieldCheck,
		tone: "verified",
		title: "Fact-check",
		bn: "உண்மைத் தகவலைச் சரிபார்க்கவும்",
		desc: "Community and editor verified — misinformation flagged, sources shown, receipts always attached.",
		stat: "98% verification rate",
		cta: "Verify a claim",
		to: "/explore"
	},
	{
		icon: Radio,
		tone: "warning",
		title: "Crisis Alerts",
		bn: "அவசர எச்சரிக்கைகள்",
		desc: "SOS, floods, curfews, road and weather advisories delivered by district, in Tamil and English.",
		stat: "௩௮ மாவட்டங்கள் உள்ளடக்கம்",
		cta: "See live alerts",
		to: "/emergency"
	},
	{
		icon: Users,
		tone: "primary",
		title: "Community",
		bn: "சமூகம்",
		desc: "Local circles by district, campus and cause — organize, discuss, and act with neighbours you trust.",
		stat: "௯௦௦க்கும் மேற்பட்ட செயல்படும் குழுக்கள்",
		cta: "Join a circle",
		to: "/community"
	},
	{
		icon: Landmark,
		tone: "verified",
		title: "Public Info",
		bn: "அரசுத் தகவல்கள்",
		desc: "Trusted directories, hotlines, and official notices, updated and cross-checked by public servants.",
		stat: "௨.௧ ஆயிரம் அதிகாரப்பூர்வ ஆதாரங்கள்",
		cta: "Browse directory",
		to: "/rights"
	}
];
var toneStyles = {
	emergency: {
		chip: "bg-emergency/10 text-emergency",
		ring: "ring-emergency/40",
		glow: "from-emergency/25 via-emergency/5",
		bar: "bg-emergency",
		text: "text-emergency"
	},
	primary: {
		chip: "bg-primary/10 text-primary",
		ring: "ring-primary/40",
		glow: "from-primary/25 via-primary/5",
		bar: "bg-primary",
		text: "text-primary"
	},
	verified: {
		chip: "bg-verified/10 text-verified",
		ring: "ring-verified/40",
		glow: "from-verified/25 via-verified/5",
		bar: "bg-verified",
		text: "text-verified"
	},
	warning: {
		chip: "bg-warning/20 text-warning-foreground",
		ring: "ring-warning/50",
		glow: "from-warning/25 via-warning/5",
		bar: "bg-warning",
		text: "text-warning-foreground"
	}
};
function PillarGrid() {
	const [active, setActive] = (0, import_react.useState)(0);
	const [locked, setLocked] = (0, import_react.useState)(false);
	const total = pillars.length;
	(0, import_react.useEffect)(() => {
		if (locked) return;
		const id = window.setInterval(() => setActive((i) => (i + 1) % total), 4200);
		return () => window.clearInterval(id);
	}, [locked, total]);
	const go = (i) => {
		setLocked(true);
		setActive((i % total + total) % total);
	};
	const current = pillars[active];
	const tone = toneStyles[current.tone];
	const ActiveIcon = current.icon;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				eyebrow: "What Protidhwani does",
				title: "Six pillars, one civic space",
				bn: "ஆறு தூண்கள், ஒரே குடிமக்கள் தளம்"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-6 lg:grid-cols-[1.15fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative overflow-hidden rounded-[28px] border border-border bg-surface-elevated p-6 sm:p-8",
					style: { animation: "fade-in 0.45s ease-out" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"aria-hidden": true,
							className: `pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br ${tone.glow} to-transparent blur-3xl transition-all duration-700`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-start justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `grid h-14 w-14 place-items-center rounded-2xl ring-1 ${tone.chip} ${tone.ring} transition-transform duration-500`,
								style: { animation: "scale-in 0.4s ease-out" },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActiveIcon, { className: "h-6 w-6" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] font-medium uppercase tracking-wider text-muted-foreground",
									children: [
										"Pillar ",
										String(active + 1).padStart(2, "0"),
										" / 0",
										total
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `bn mt-1 text-xs font-semibold ${tone.text}`,
									children: current.bn
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-6 text-2xl font-bold tracking-tight sm:text-3xl",
							children: current.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]",
							children: current.desc
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: current.to,
								className: `tap inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground ${tone.bar} shadow-[0_8px_24px_-10px_currentColor]`,
								children: [current.cta, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3.5 w-3.5" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "bn inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-1.5 w-1.5 rounded-full ${tone.bar}` }), current.stat]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex items-center justify-between border-t border-border/70 pt-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1.5",
								children: pillars.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => go(i),
									"aria-label": `Go to pillar ${i + 1}`,
									className: `h-1.5 rounded-full transition-all duration-500 ${i === active ? `w-8 ${tone.bar}` : "w-2 bg-border hover:bg-muted-foreground/50"}`
								}, i))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => go(active - 1),
									"aria-label": "Previous",
									className: "tap grid h-9 w-9 place-items-center rounded-full border border-border bg-background text-foreground/70 hover:text-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									onClick: () => go(active + 1),
									"aria-label": "Next",
									className: "tap grid h-9 w-9 place-items-center rounded-full border border-border bg-background text-foreground/70 hover:text-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
								})]
							})]
						}),
						!locked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-border/70",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `h-full ${tone.bar}`,
								style: { animation: "pillar-progress 4200ms linear forwards" }
							}, `p-${active}`)
						})
					]
				}, active), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2",
					children: pillars.map((p, i) => {
						const t = toneStyles[p.tone];
						const Icon = p.icon;
						const isActive = i === active;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => go(i),
							className: `group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-15px_rgba(0,0,0,0.25)] active:scale-[0.98] ${isActive ? `border-transparent bg-background ring-2 ${t.ring} shadow-[0_10px_30px_-18px_rgba(0,0,0,0.4)]` : "border-border bg-surface hover:border-transparent hover:ring-1 hover:ring-border"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": true,
									className: `pointer-events-none absolute inset-0 bg-gradient-to-br ${t.glow} to-transparent opacity-0 transition-opacity duration-500 ${isActive ? "opacity-100" : "group-hover:opacity-60"}`
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-all duration-300 ${t.chip} ${isActive ? "scale-110" : "group-hover:scale-105"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4.5 w-4.5" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "truncate text-sm font-semibold tracking-tight",
											children: p.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "bn mt-0.5 truncate text-[11px] text-muted-foreground",
											children: p.bn
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `relative mt-3 h-0.5 rounded-full ${t.bar} origin-left transition-transform duration-500 ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50"}` })
							]
						}, p.title);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("style", { children: `
        @keyframes pillar-progress {
          from { width: 0% }
          to { width: 100% }
        }
      ` })
		]
	});
}
var feed = [
	{
		tag: "Road safety",
		to: "/map",
		tone: "emergency",
		title: "Reckless bus driving on Airport Road — CCTV footage submitted",
		bn: "விமான நிலையச் சாலையில் ஆபத்தான பேருந்து ஓட்டம் — CCTV காட்சி சமர்ப்பிக்கப்பட்டது",
		place: "T. Nagar · Chennai",
		time: "6m",
		verified: true
	},
	{
		tag: "Rights",
		to: "/rights",
		tone: "primary",
		title: "Explainer: What to do if police stop you without a warrant",
		bn: "வாரண்ட் இன்றி காவல்துறை நிறுத்தினால் என்ன செய்வது?",
		place: "Nationwide",
		time: "1h",
		verified: true
	},
	{
		tag: "Fact-check",
		to: "/explore",
		tone: "verified",
		title: "Claim about petrol price hike — marked misleading",
		bn: "பெட்ரோல் விலை உயர்வு குறித்த கூற்று — தவறாக வழிநடத்துவது",
		place: "Verified desk",
		time: "3h",
		verified: true
	},
	{
		tag: "Flood alert",
		to: "/emergency",
		tone: "warning",
		title: "Rising water levels in delta districts — advisory issued",
		bn: "டெல்டா மாவட்டங்களில் நீர்மட்டம் உயர்வு",
		place: "காவிரி டெல்டா · Cauvery Delta",
		time: "5h",
		verified: true
	}
];
function FeedAndTrending() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-20 grid gap-8 lg:grid-cols-[1.6fr_1fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			eyebrow: "Civic feed",
			title: "Verified voices, in real time",
			bn: "நிகழ்நேரத்தில் சரிபார்க்கப்பட்ட குரல்கள்"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6 space-y-3",
			children: feed.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeedRow, { ...f }, f.title))
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
			className: "lg:mt-[4.25rem]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "card-soft p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-semibold uppercase tracking-wider text-muted-foreground",
							children: "Trending across Tamil Nadu"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-4 w-4 text-muted-foreground" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 divide-y divide-border",
						children: [
							{
								t: "#ChennaiTraffic",
								c: "௧௨.௩k reports"
							},
							{
								t: "#CauveryDelta",
								c: "௪.௧k reports"
							},
							{
								t: "#RightToInfo",
								c: "2.8k signals"
							},
							{
								t: "#RoadSafety",
								c: "9.6k reports"
							},
							{
								t: "#PriceHike",
								c: "3.2k signals"
							}
						].map((x, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/explore",
							className: "tap flex items-center justify-between py-3 transition-colors hover:text-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block text-xs text-muted-foreground",
									children: ["Trending · ", i + 1]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-0.5 block text-sm font-semibold",
									children: x.t
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: x.c
							})]
						}) }, x.t))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/explore",
						className: "tap mt-3 inline-flex w-full items-center justify-center gap-1 rounded-full border border-border bg-background py-2 text-sm font-medium",
						children: ["See all trends ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3.5 w-3.5" })]
					})
				]
			})
		})]
	});
}
function FeedRow({ tag, tone, title, bn, place, time, verified, to }) {
	const toneMap = {
		emergency: "bg-emergency/10 text-emergency",
		primary: "bg-primary/10 text-primary",
		verified: "bg-verified/10 text-verified",
		warning: "bg-warning/15 text-warning-foreground"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to,
		className: "card-soft tap group flex items-start gap-4 p-4 hover:-translate-y-0.5 sm:p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `hidden h-11 w-11 shrink-0 place-items-center rounded-2xl sm:grid ${toneMap[tone]}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-5 w-5" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `rounded-full px-2 py-0.5 ${toneMap[tone]}`,
								children: tag
							}),
							verified && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 text-verified",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }), " Verified"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted-foreground",
								children: [
									"· ",
									place,
									" · ",
									time
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-2 text-base font-semibold leading-snug",
						children: title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "bn mt-0.5 text-sm text-muted-foreground",
						children: bn
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-center gap-5 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-3.5 w-3.5" }), " 1.2k"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3.5 w-3.5" }), " 142"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "h-3.5 w-3.5" }), " 380"]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" })
		]
	});
}
function VerificationBand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "mt-20 overflow-hidden rounded-[32px] border border-border bg-gradient-to-br from-primary to-primary/70 p-8 text-primary-foreground sm:p-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-10 lg:grid-cols-2 lg:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), " Trust engine"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-4 text-3xl font-bold leading-tight sm:text-4xl",
					children: [
						"Every claim, cross-checked.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "bn opacity-90",
							children: "ஒவ்வொரு தகவலும் சரிபார்க்கப்படுகிறது."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-lg text-primary-foreground/85",
					children: "Reports are triangulated across witnesses, media evidence and trusted editors. Misinformation gets flagged — not amplified."
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 sm:grid-cols-2",
				children: [
					{
						k: "Witness quorum",
						v: "3+ verified"
					},
					{
						k: "Media proof",
						v: "Auto EXIF check"
					},
					{
						k: "Editor review",
						v: "< 30 min SLA"
					},
					{
						k: "Community trust",
						v: "Weighted score"
					}
				].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 p-4 backdrop-blur",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs uppercase tracking-wider text-primary-foreground/70",
						children: x.k
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 text-lg font-semibold",
						children: x.v
					})]
				}, x.k))
			})]
		})
	});
}
function EmergencyStrip() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-20 card-soft overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-3 border-b border-border/70 bg-emergency/5 px-5 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid h-8 w-8 place-items-center rounded-xl bg-emergency text-emergency-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Siren, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-sm font-semibold",
					children: "Emergency hotlines"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bn text-xs text-muted-foreground",
					children: "அவசர உதவி எண்கள்"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/emergency",
					className: "ml-auto tap inline-flex items-center gap-1 rounded-full bg-emergency px-3 py-1.5 text-xs font-semibold text-emergency-foreground",
					children: ["Send SOS", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3 w-3" })]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "grid divide-border sm:grid-cols-5 sm:divide-x",
			children: [
				{
					name: "Tamil Nadu Emergency",
					num: "112",
					dial: "112"
				},
				{
					name: "Fire Service",
					num: "102",
					dial: "102"
				},
				{
					name: "Ambulance",
					num: "௧௦௮",
					dial: "108"
				},
				{
					name: "Women & Child",
					num: "109",
					dial: "109"
				},
				{
					name: "Anti-corruption",
					num: "106",
					dial: "106"
				}
			].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between border-b border-border p-4 sm:border-b-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs uppercase tracking-wider text-muted-foreground",
					children: h.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-0.5 text-lg font-bold tracking-tight",
					children: h.num
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: `tel:${h.dial}`,
					"aria-label": `${h.name} — அழைக்க / Call ${h.dial}`,
					className: "tap grid h-8 w-8 place-items-center rounded-full border border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
				})]
			}, h.name))
		})]
	});
}
function PublicInfo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mt-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			eyebrow: "Trusted public information",
			title: "Everything a citizen should know",
			bn: "ஒவ்வொரு குடிமகனும் தெரிந்திருக்க வேண்டியவை"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid gap-4 md:grid-cols-3",
			children: [
				{
					t: "Right to Information Act",
					d: "How to file an RTI request in 5 steps.",
					tag: "Guide",
					to: "/rights"
				},
				{
					t: "Voter services",
					d: "NID correction, voter list, polling info.",
					tag: "Directory",
					to: "/community"
				},
				{
					t: "Disaster preparedness",
					d: "Cyclone, flood & earthquake protocols.",
					tag: "Safety",
					to: "/emergency"
				}
			].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: i.to,
				className: "card-soft tap group flex flex-col p-6 hover:-translate-y-0.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "inline-flex w-fit rounded-full bg-verified/10 px-2 py-0.5 text-[11px] font-semibold text-verified",
						children: i.tag
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-4 text-lg font-semibold leading-snug",
						children: i.t
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: i.d
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary",
						children: ["Read guide ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4 transition-transform group-hover:translate-x-0.5" })]
					})
				]
			}, i.t))
		})]
	});
}
function SectionHead({ eyebrow, title, bn }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-1",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs font-semibold uppercase tracking-[0.18em] text-primary",
				children: eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-bold tracking-tight sm:text-3xl",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "bn text-sm text-muted-foreground",
				children: bn
			})
		]
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 md:grid-cols-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-sm text-sm text-muted-foreground",
						children: "Protidhwani is an independent, citizen-powered civic network for Tamil Nadu. Built with care, verified with rigor."
					})]
				}), [{
					h: "Platform",
					l: [
						{
							x: "Feed",
							to: "/dashboard"
						},
						{
							x: "Report",
							to: "/complaints"
						},
						{
							x: "Fact-check",
							to: "/explore"
						},
						{
							x: "Rights",
							to: "/rights"
						}
					]
				}, {
					h: "About",
					l: [
						{
							x: "Mission",
							to: "/about"
						},
						{
							x: "Editors",
							to: "/editors"
						},
						{
							x: "Trust & safety",
							to: "/trust-safety"
						},
						{
							x: "July 36 · History",
							to: "/july36"
						},
						{
							x: "Founder",
							to: "/founder"
						},
						{
							x: "Contact",
							to: "/contact"
						}
					]
				}].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
					children: c.h
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 space-y-2 text-sm",
					children: c.l.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: "text-foreground/80 hover:text-foreground",
						children: item.x
					}) }, item.x))
				})] }, c.h))]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Protidhwani · Made in Tamil Nadu"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bn",
					children: "உண்மை · துணிவு · ஒற்றுமை"
				})]
			})]
		})
	});
}
export { Index as component };
