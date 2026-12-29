"use client";

import {
  accentPalettes,
  useThemeAccent,
  type AccentTheme,
} from "@/context/theme-accent-context";

const accents = Object.keys(accentPalettes) as AccentTheme[];

export function ThemePicker() {
  const { currentAccent, setAccent } = useThemeAccent();

  return (
    <div className="flex items-center" role="group" aria-label="Accent theme picker">
      {accents.map((accent) => {
        const { name, hex } = accentPalettes[accent];
        const isActive = currentAccent === accent;

        return (
          <button
            key={accent}
            type="button"
            onClick={() => setAccent(accent)}
            title={name}
            aria-label={`Switch to ${name}`}
            aria-pressed={isActive}
            className="group grid size-8 place-items-center rounded-full"
          >
            <span
              className={`size-4 rounded-full ring-2 ring-offset-2 ring-offset-transparent transition-transform duration-300 group-hover:scale-125 ${
                isActive ? "ring-current" : "ring-transparent"
              }`}
              style={{ backgroundColor: hex }}
            />
          </button>
        );
      })}
    </div>
  );
}
