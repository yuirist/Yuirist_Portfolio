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

export type AccentTheme = "gold" | "cyan" | "rosewood" | "emerald";

export const accentPalettes = {
  gold: {
    name: "Acoustic Gold",
    primary: "amber-500",
    glow: "rgba(245, 158, 11, 0.15)",
    border: "border-amber-500/40",
    text: "text-amber-500",
    bgHover: "hover:bg-amber-500",
    hex: "#f59e0b",
  },
  cyan: {
    name: "Neon Cyan",
    primary: "cyan-400",
    glow: "rgba(34, 211, 238, 0.15)",
    border: "border-cyan-400/40",
    text: "text-cyan-400",
    bgHover: "hover:bg-cyan-400",
    hex: "#22d3ee",
  },
  rosewood: {
    name: "Warm Rosewood",
    primary: "rose-500",
    glow: "rgba(244, 63, 94, 0.15)",
    border: "border-rose-500/40",
    text: "text-rose-500",
    bgHover: "hover:bg-rose-500",
    hex: "#f43f5e",
  },
  emerald: {
    name: "Emerald Vibes",
    primary: "emerald-400",
    glow: "rgba(52, 211, 153, 0.15)",
    border: "border-emerald-400/40",
    text: "text-emerald-400",
    bgHover: "hover:bg-emerald-400",
    hex: "#34d399",
  },
} as const;

type ThemeAccentContextValue = {
  currentAccent: AccentTheme;
  setAccent: (accent: AccentTheme) => void;
  palette: (typeof accentPalettes)[AccentTheme];
};

const ThemeAccentContext = createContext<ThemeAccentContextValue | null>(null);

const STORAGE_KEY = "yuirist-accent-theme";

function hexToRgb(hex: string) {
  const normalized = hex.replace("#", "");
  return {
    r: Number.parseInt(normalized.slice(0, 2), 16),
    g: Number.parseInt(normalized.slice(2, 4), 16),
    b: Number.parseInt(normalized.slice(4, 6), 16),
  };
}

function applyAccentVariables(accent: AccentTheme) {
  const palette = accentPalettes[accent];
  const root = document.documentElement;
  const { r, g, b } = hexToRgb(palette.hex);

  root.style.setProperty("--accent-color", palette.hex);
  root.style.setProperty("--accent-glow", palette.glow);
  root.style.setProperty("--accent-glow-soft", `rgba(${r}, ${g}, ${b}, 0.08)`);
  root.style.setProperty("--accent-glow-strong", `rgba(${r}, ${g}, ${b}, 0.45)`);
  root.style.setProperty("--accent-rgb", `${r} ${g} ${b}`);
  root.dataset.accent = accent;
}

export function ThemeAccentProvider({ children }: { children: ReactNode }) {
  const [currentAccent, setCurrentAccent] = useState<AccentTheme>("gold");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as AccentTheme | null;
    const initial =
      stored && stored in accentPalettes ? stored : ("gold" as AccentTheme);
    setCurrentAccent(initial);
    applyAccentVariables(initial);
  }, []);

  const setAccent = useCallback((accent: AccentTheme) => {
    setCurrentAccent(accent);
    applyAccentVariables(accent);
    window.localStorage.setItem(STORAGE_KEY, accent);
  }, []);

  const value = useMemo(
    () => ({
      currentAccent,
      setAccent,
      palette: accentPalettes[currentAccent],
    }),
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
