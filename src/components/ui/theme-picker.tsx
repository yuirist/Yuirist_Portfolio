
"use client";

import { useState } from "react";
import {
  accentPalettes,
  useThemeAccent,
  type AccentTheme,
} from "@/context/theme-accent-context";

const accents = Object.keys(accentPalettes) as AccentTheme[];

export function ThemePicker() {
  const { currentAccent, setAccent } = useThemeAccent();
  const [hovered, setHovered] = useState<AccentTheme | null>(null);

  return (
    <div className="fixed bottom-6 right-5 z-50 sm:right-6">
      <div
        className="flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/90 px-3 py-2.5 shadow-2xl backdrop-blur-md"
        role="group"
        aria-label="Accent theme picker"
      >
        {accents.map((accent) => {
          const palette = accentPalettes[accent];
          const isActive = currentAccent === accent;
          const showTooltip = hovered === accent;

          return (
            <div key={accent} className="relative">
              <button
                type="button"
                onClick={() => setAccent(accent)}
                onMouseEnter={() => setHovered(accent)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(accent)}
                onBlur={() => setHovered(null)}
                aria-label={`Switch to ${palette.name}`}
                aria-pressed={isActive}
                className={`relative size-5 rounded-full transition-transform duration-300 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                  isActive ? "scale-110 ring-2 ring-white/70 ring-offset-2 ring-offset-zinc-900" : ""
                }`}
                style={{ backgroundColor: palette.hex }}
              />

              <span
                className={`pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-zinc-950/95 px-2.5 py-1 text-xs font-medium tracking-wide text-white shadow-lg transition-all duration-200 ${
                  showTooltip
                    ? "translate-y-0 opacity-100"
                    : "translate-y-1 opacity-0"
                }`}
              >
                {palette.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
