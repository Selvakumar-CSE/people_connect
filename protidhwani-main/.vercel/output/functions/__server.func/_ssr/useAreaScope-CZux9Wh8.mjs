import { o as __toESM } from "../_runtime.mjs";
import { t as cn } from "./utils-DWGjSd5x.mjs";
import { i as scopeLabel, r as resolveNearestArea, t as DISTRICT_TREE } from "./bd-areas-BrDbCfc9.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, t as Dialog } from "./dialog-B3Z7FRbM.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { F as require_jsx_runtime } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { K as LoaderCircle, V as MapPin, _t as Crosshair, t as X } from "../_libs/lucide-react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/useAreaScope-CZux9Wh8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** জেলা → উপজেলা → ইউনিয়ন cascade with a "use my location" shortcut. */
function AreaScopeSheet({ open, onOpenChange, scope, status, accuracyKm, onDetect, onApply, onClear }) {
	const [district, setDistrict] = (0, import_react.useState)(scope?.district ?? "");
	const [upazila, setUpazila] = (0, import_react.useState)(scope?.upazila ?? null);
	const [union, setUnion] = (0, import_react.useState)(scope?.union ?? null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setDistrict(scope?.district ?? "");
		setUpazila(scope?.upazila ?? null);
		setUnion(scope?.union ?? null);
	}, [open, scope]);
	const districtNode = DISTRICT_TREE.find((d) => d.en === district) ?? null;
	const upazilaNode = districtNode?.upazilas.find((x) => x.en === upazila) ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[88vh] gap-0 overflow-y-auto rounded-[2rem] p-0 sm:max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogHeader, {
					className: "border-b border-border px-5 py-4 text-left",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "ta",
						className: "block text-lg font-bold",
						children: "আপনার এলাকা নির্বাচন করুন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						lang: "en",
						className: "block text-[10px] uppercase tracking-[0.16em] text-muted-foreground",
						children: "Choose your area · District → Upazila → Union"
					})] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5 px-5 py-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onDetect,
							disabled: status === "locating",
							className: "flex w-full items-center gap-3 rounded-2xl bg-primary px-4 py-3 text-left text-primary-foreground transition-transform active:scale-[0.98] disabled:opacity-70",
							children: [status === "locating" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-5 shrink-0 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "size-5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "block text-sm font-bold",
									children: "আমার অবস্থান ব্যবহার করুন"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									className: "block text-[10px] uppercase tracking-wider opacity-80",
									children: "Use my location · needs permission"
								})]
							})]
						}),
						status === "denied" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "rounded-2xl bg-emergency-soft px-4 py-3 text-xs text-emergency",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "font-bold",
									children: "অবস্থানের অনুমতি দেওয়া হয়নি।"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									children: "Location permission was denied — pick your area manually below, or enable location for this site in your browser settings."
								})
							]
						}),
						status === "unavailable" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "rounded-2xl bg-warning-soft px-4 py-3 text-xs text-warning",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "ta",
									className: "font-bold",
									children: "অবস্থান পাওয়া যায়নি।"
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									lang: "en",
									children: "Location unavailable — select your area manually."
								})
							]
						}),
						status === "granted" && scope?.source === "gps" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "rounded-2xl bg-verified-soft px-4 py-3 text-xs text-verified",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									lang: "ta",
									className: "font-bold",
									children: ["আপনার নিকটতম এলাকা: ", scopeLabel(scope).bn]
								}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									lang: "en",
									children: [
										"Nearest area ",
										scopeLabel(scope).en,
										accuracyKm !== null ? ` · ~${accuracyKm} km away` : ""
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								bn: "জেলা",
								en: "District"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2",
								children: DISTRICT_TREE.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
									active: district === d.en,
									bn: d.bn,
									en: d.en,
									onClick: () => {
										setDistrict(d.en);
										setUpazila(null);
										setUnion(null);
									}
								}, d.en))
							})]
						}),
						districtNode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								bn: "উপজেলা / থানা",
								en: "Upazila / Thana"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2",
								children: districtNode.upazilas.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
									active: upazila === x.en,
									bn: x.bn,
									en: x.en,
									onClick: () => {
										setUpazila(upazila === x.en ? null : x.en);
										setUnion(null);
									}
								}, x.en))
							})]
						}),
						upazilaNode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								bn: "ইউনিয়ন / এলাকা",
								en: "Union / Area"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2",
								children: upazilaNode.unions.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
									active: union === x.en,
									bn: x.bn,
									en: x.en,
									onClick: () => setUnion(union === x.en ? null : x.en)
								}, x.en))
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sticky bottom-0 flex items-center gap-2 border-t border-border bg-card px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							onClear();
							onOpenChange(false);
						},
						className: "rounded-full border border-border px-4 py-2.5 text-xs font-semibold text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "ta",
								children: "সারা দেশ"
							}),
							" · ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								lang: "en",
								children: "Nationwide"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !district,
						onClick: () => {
							onApply(district, upazila, union);
							onOpenChange(false);
						},
						className: "ml-auto flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground disabled:opacity-50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: "এই এলাকা দেখুন"
						})]
					})]
				})
			]
		})
	});
}
function Label({ bn, en }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			lang: "ta",
			className: "text-sm font-bold",
			children: bn
		}),
		" ",
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			lang: "en",
			className: "text-[10px] uppercase tracking-wider text-muted-foreground",
			children: en
		})
	] });
}
function Choice({ active, bn, en, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		"aria-pressed": active,
		className: cn("rounded-2xl border px-3 py-2.5 text-left transition-all active:scale-[0.98]", active ? "border-primary bg-brand-soft" : "border-border bg-surface hover:border-primary/40"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			lang: "ta",
			className: cn("block text-sm font-bold leading-tight", active && "text-primary"),
			children: bn
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			lang: "en",
			className: "block text-[10px] uppercase tracking-wider text-muted-foreground",
			children: en
		})]
	});
}
/** Compact always-visible banner showing the active scope. */
function AreaScopeBar({ scope, onOpen, onDetect, status, count }) {
	const label = scope ? scopeLabel(scope) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-[1.75rem] border border-border bg-card p-4 shadow-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-10 shrink-0 place-items-center rounded-2xl bg-brand-soft text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-5" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-w-0 flex-1",
					children: label ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "ta",
						className: "truncate text-sm font-bold",
						children: label.bn
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						lang: "en",
						className: "truncate text-[10px] uppercase tracking-wider text-muted-foreground",
						children: [
							label.en,
							" · ",
							count,
							" post",
							count === 1 ? "" : "s",
							" in this area"
						]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "ta",
						className: "text-sm font-bold",
						children: "এলাকা নির্বাচন করুন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						lang: "en",
						className: "text-[10px] uppercase tracking-wider text-muted-foreground",
						children: "Community is area-based · pick your union/upazila"
					})] })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onDetect,
						"aria-label": "আমার অবস্থান / Use my location",
						className: "grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:text-primary",
						children: status === "locating" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crosshair, { className: "size-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onOpen,
						className: "rounded-full bg-primary px-3.5 py-2 text-[11px] font-bold text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							lang: "ta",
							children: scope ? "বদলান" : "নির্বাচন"
						})
					})]
				})
			]
		}), scope && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "ta",
					children: "শুধু এই এলাকার পোস্ট দেখানো হচ্ছে"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					lang: "en",
					className: "uppercase tracking-wider",
					children: "· Area-scoped feed"
				})
			]
		})]
	});
}
var STORAGE_KEY = "protidhwani:area-scope";
function readStored() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed?.district || !DISTRICT_TREE.some((d) => d.en === parsed.district)) return null;
		return parsed;
	} catch {
		return null;
	}
}
/**
* Area scope for the community feed: জেলা → উপজেলা → ইউনিয়ন/এলাকা.
* Resolved from browser geolocation when permitted, otherwise chosen manually.
* The choice is persisted so the reader lands in their own area next time.
*/
function useAreaScope() {
	const [scope, setScope] = (0, import_react.useState)(null);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [accuracyKm, setAccuracyKm] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setScope(readStored());
		setHydrated(true);
	}, []);
	const persist = (0, import_react.useCallback)((next) => {
		setScope(next);
		if (typeof window === "undefined") return;
		if (next) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
		else window.localStorage.removeItem(STORAGE_KEY);
	}, []);
	const setManual = (0, import_react.useCallback)((district, upazila, union) => {
		setStatus("idle");
		setAccuracyKm(null);
		persist({
			district,
			upazila,
			union,
			source: "manual"
		});
	}, [persist]);
	const clear = (0, import_react.useCallback)(() => persist(null), [persist]);
	return {
		scope,
		hydrated,
		status,
		accuracyKm,
		detect: (0, import_react.useCallback)(() => new Promise((resolve) => {
			if (typeof navigator === "undefined" || !navigator.geolocation) {
				setStatus("unavailable");
				resolve(null);
				return;
			}
			setStatus("locating");
			navigator.geolocation.getCurrentPosition((position) => {
				const match = resolveNearestArea(position.coords.latitude, position.coords.longitude);
				if (!match) {
					setStatus("unavailable");
					resolve(null);
					return;
				}
				const next = {
					district: match.district.en,
					upazila: match.upazila.en,
					union: match.union.en,
					source: "gps"
				};
				setStatus("granted");
				setAccuracyKm(Math.round(match.distanceKm * 10) / 10);
				persist(next);
				resolve(next);
			}, (error) => {
				setStatus(error.code === error.PERMISSION_DENIED ? "denied" : "unavailable");
				resolve(null);
			}, {
				enableHighAccuracy: true,
				timeout: 1e4,
				maximumAge: 3e5
			});
		}), [persist]),
		setManual,
		clear
	};
}
export { AreaScopeSheet as n, useAreaScope as r, AreaScopeBar as t };
