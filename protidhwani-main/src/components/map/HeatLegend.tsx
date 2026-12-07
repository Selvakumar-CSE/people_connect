import { useState } from "react";
import { ChevronDown, Info } from "lucide-react";

import type { HeatMode } from "@/types/safety";
import { toBnNumber } from "@/utils/bn";

/** Segmented switch options — Tamil dominant, English secondary. */
const MODES: { id: HeatMode; bn: string; en: string }[] = [
  { id: "incident", bn: "சம்பவம்", en: "Incident" },
  { id: "ambient", bn: "சுற்றுப்புறம்", en: "Ambient" },
  { id: "both", bn: "இரண்டும்", en: "Both" },
];

export interface HeatLegendProps {
  /** Active heat source selection. */
  mode: HeatMode;
  onModeChange: (mode: HeatMode) => void;
  /** Heat opacity multiplier, 0 → 1. */
  opacity: number;
  onOpacityChange: (value: number) => void;
  /** All-areas overlay opacity multiplier, 0 → 1. */
  areaOpacity: number;
  onAreaOpacityChange: (value: number) => void;
  /** Active category/layer filter, shown so the heat is self-explanatory. */
  layer?: { bn: string; en: string };
  /** Active time window, shown alongside the layer. */
  timeWindow?: { bn: string; en: string };
}

/**
 * Floating heat legend.
 *
 * Collapsed it is the compact gradient card from the reference UI. Expanded it
 * explains the two distinct heat sources the map renders, so users can tell
 * reported incidents apart from the ambient street-level baseline:
 *
 *  1. Incident heat  — density of actual reports in the selected time window.
 *  2. Ambient heat   — baseline risk derived from street/para safety scores.
 *
 * The segmented switch shows either source alone, or both at once.
 */
export function HeatLegend({
  mode,
  onModeChange,
  opacity,
  onOpacityChange,
  areaOpacity,
  onAreaOpacityChange,
  layer,
  timeWindow,
}: HeatLegendProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="pointer-events-auto w-56 rounded-2xl border border-border bg-card/95 p-3 shadow-lift backdrop-blur lg:w-full">

      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="வெப்ப வரைபட விளக்கம் / Heat map legend"
        className="flex w-full items-baseline justify-between gap-2 text-left"
      >
        <span lang="ta" className="flex items-center gap-1.5 text-[13px] font-bold leading-none">
          <Info className="size-3.5 shrink-0 text-primary" aria-hidden />
          வெப்ப வரைபடம்
        </span>
        <span className="flex items-center gap-1">
          <span lang="ta" className="text-[10px] font-semibold text-primary">
            {open ? "விளக்கத்தை மறை" : "வெப்பம் என்றால் என்ன?"}
          </span>
          <ChevronDown
            aria-hidden
            className={`size-3.5 text-muted-foreground transition-transform duration-200 ${
              open ? "rotate-180" : ""
            }`}
          />
        </span>

      </button>

      <div
        aria-hidden
        className="mt-2 h-2 w-full rounded-full"
        style={{
          background:
            "linear-gradient(90deg,#4ade80 0%,#a3e635 22%,#facc15 44%,#fb923c 64%,#ef4444 82%,#b91c1c 100%)",
        }}
      />

      <div className="mt-1.5 flex items-center justify-between">
        <span lang="ta" className="text-[11px] font-semibold text-muted-foreground">
          பாதுகாப்பானது
        </span>
        <span lang="ta" className="text-[11px] font-semibold text-emergency">
          ஆபத்து
        </span>
      </div>

      {/* What the heat currently represents: active filter + time window. */}
      {(layer || timeWindow) && (
        <div className="mt-2.5 rounded-xl bg-secondary/70 p-2">
          <p lang="ta" className="text-[10px] font-semibold leading-none text-muted-foreground">
            தற்போது காட்டுவது{" "}
            <span lang="en" className="font-medium">
              Showing now
            </span>
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {layer && (
              <span className="inline-flex items-baseline gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-primary">
                <span lang="ta" className="text-[11px] font-bold leading-tight">
                  {layer.bn}
                </span>
                <span lang="en" className="text-[9px] opacity-80">
                  {layer.en}
                </span>
              </span>
            )}
            {timeWindow && (
              <span className="inline-flex items-baseline gap-1 rounded-full bg-card px-2 py-0.5 text-foreground">
                <span lang="ta" className="text-[11px] font-bold leading-tight">
                  {timeWindow.bn}
                </span>
                <span lang="en" className="text-[9px] text-muted-foreground">
                  {timeWindow.en}
                </span>
              </span>
            )}
          </div>
        </div>
      )}



      {/* Heat source switch: incident only / ambient only / both. */}
      <div
        role="group"
        aria-label="வெப்பத்தின் மூலம் / Heat source"
        className="mt-2.5 grid grid-cols-3 gap-1 rounded-full bg-secondary p-1"
      >
        {MODES.map((m) => {
          const active = m.id === mode;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
              onClick={() => onModeChange(m.id)}
              className={`rounded-full px-1.5 py-1 text-center leading-none transition-all duration-200 active:scale-95 ${
                active
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "text-muted-foreground hover:bg-card"
              }`}
            >
              <span lang="ta" className="block text-[11px] font-bold">
                {m.bn}
              </span>
              <span lang="en" className="block text-[9px] opacity-80">
                {m.en}
              </span>
            </button>
          );
        })}
      </div>

      {/* Heat opacity: lets the user fade heat so area polygons and street
          labels underneath stay readable. */}
      <div className="mt-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <label
            htmlFor="heat-opacity"
            lang="ta"
            className="text-[11px] font-bold leading-none"
          >
            ஒளிபுகும் அளவு{" "}
            <span lang="en" className="font-medium text-muted-foreground">
              Opacity
            </span>
          </label>
          <span lang="ta" className="text-[11px] font-bold tabular-nums text-primary">
            {toBnNumber(Math.round(opacity * 100))}%
          </span>
        </div>
        <input
          id="heat-opacity"
          type="range"
          min={0}
          max={100}
          step={5}
          value={Math.round(opacity * 100)}
          onChange={(e) => onOpacityChange(Number(e.target.value) / 100)}
          aria-label="வெப்பத்தின் ஒளிபுகும் அளவு / Heat opacity"
          className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-secondary accent-primary"
        />
      </div>

      {/* All-areas overlay opacity: controls how dimmed the polygons get when
          a category layer takes focus over the choropleth. */}
      <div className="mt-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <label htmlFor="area-opacity" lang="ta" className="text-[11px] font-bold leading-none">
            பகுதி அடுக்கு{" "}
            <span lang="en" className="font-medium text-muted-foreground">
              Area overlay
            </span>
          </label>
          <span lang="ta" className="text-[11px] font-bold tabular-nums text-primary">
            {toBnNumber(Math.round(areaOpacity * 100))}%
          </span>
        </div>
        <input
          id="area-opacity"
          type="range"
          min={0}
          max={100}
          step={5}
          value={Math.round(areaOpacity * 100)}
          onChange={(e) => onAreaOpacityChange(Number(e.target.value) / 100)}
          aria-label="பகுதி அடுக்கின் ஒளிபுகும் அளவு / Area overlay opacity"
          className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-secondary accent-primary"
        />
      </div>




      {open && (
        <dl className="mt-3 space-y-2.5 border-t border-border pt-2.5 animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="flex gap-2">
            <span
              aria-hidden
              className="mt-0.5 size-3 shrink-0 rounded-full"
              style={{ background: "radial-gradient(circle,#ef4444 0%,rgba(239,68,68,0.15) 70%)" }}
            />
            <div className="min-w-0">
              <dt lang="ta" className="text-[12px] font-bold leading-tight">
                சம்பவ வெப்பம்{" "}
                <span lang="en" className="font-medium text-muted-foreground">
                  Incident heat
                </span>
              </dt>
              <dd lang="ta" className="text-[11px] leading-snug text-muted-foreground">
                தேர்ந்தெடுத்த காலப்பகுதியில் பதிவான புகார்களின் அடர்த்தி
                <span lang="en" className="block">
                  Density of reports in the selected time window
                </span>
              </dd>
            </div>
          </div>

          <div className="flex gap-2">
            <span
              aria-hidden
              className="mt-0.5 size-3 shrink-0 rounded-full"
              style={{ background: "radial-gradient(circle,#facc15 0%,rgba(250,204,21,0.15) 70%)" }}
            />
            <div className="min-w-0">
              <dt lang="ta" className="text-[12px] font-bold leading-tight">
                சுற்றுப்புற வெப்பம்{" "}
                <span lang="en" className="font-medium text-muted-foreground">
                  Ambient heat
                </span>
              </dt>
              <dd lang="ta" className="text-[11px] leading-snug text-muted-foreground">
                சாலை மற்றும் குடியிருப்புப் பகுதிகளின் பாதுகாப்பு மதிப்பெண்களிலிருந்து உருவாக்கப்பட்ட நிலையான அபாய அடுக்கு
                <span lang="en" className="block">
                  Baseline risk from street & para safety scores
                </span>
              </dd>
            </div>
          </div>
        </dl>
      )}
    </div>
  );
}
