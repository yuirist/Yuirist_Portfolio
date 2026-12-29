"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type AccentTheme = "blue" | "gold" | "cyan" | "rosewood" | "emerald";

// Every accent is dark enough for white text and for the big name on the grey background.
export const accentPalettes = {
  blue: { name: "Nexg Blue", hex: "#0a45e4" },
  gold: { name: "Acoustic Gold", hex: "#9a5600" },
  cyan: { name: "Sonic Teal", hex: "#006f82" },
  rosewood: { name: "Warm Rosewood", hex: "#a3243b" },
  emerald: { name: "Emerald Vibes", hex: "#0a7450" },
} as const;

const DEFAULT_ACCENT: AccentTheme = "blue";

type ThemeAccentContextValue = {
  currentAccent: AccentTheme;
  setAccent: (accent: AccentTheme) => void;
};

const ThemeAccentContext = createContext<ThemeAccentContextValue | null>(null);

const STORAGE_KEY = "yuirist-accent-theme";

function applyAccentVariables(accent: AccentTheme) {
  document.documentElement.style.setProperty(
    "--accent-color",
    accentPalettes[accent].hex,
  );
}

export function ThemeAccentProvider({ children }: { children: ReactNode }) {
  const [currentAccent, setCurrentAccent] = useState<AccentTheme>(DEFAULT_ACCENT);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as AccentTheme | null;
    const initial = stored && stored in accentPalettes ? stored : DEFAULT_ACCENT;
    setCurrentAccent(initial);
    applyAccentVariables(initial);
  }, []);

  const setAccent = useCallback((accent: AccentTheme) => {
    setCurrentAccent(accent);
    applyAccentVariables(accent);
    window.localStorage.setItem(STORAGE_KEY, accent);
  }, []);

  const value = useMemo(
    () => ({ currentAccent, setAccent }),
    [currentAccent, setAccent],
  );

  return (
    <ThemeAccentContext.Provider value={value}>
      {children}
    </ThemeAccentContext.Provider>
  );
}

export function useThemeAccent() {
  const context = useContext(ThemeAccentContext);
  if (!context) {
    throw new Error("useThemeAccent must be used within a ThemeAccentProvider");
  }
  return context;
}
