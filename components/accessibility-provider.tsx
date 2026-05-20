"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

type ColorMode = "normal" | "grayscale" | "protanopia" | "deuteranopia" | "tritanopia";
type ContrastMode = "normal" | "high" | "inverted";

interface AccessibilityState {
  fontSize: number; // 0 = default, -2 to +4
  colorMode: ColorMode;
  contrastMode: ContrastMode;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  resetFontSize: () => void;
  setColorMode: (mode: ColorMode) => void;
  setContrastMode: (mode: ContrastMode) => void;
  resetAll: () => void;
}

const AccessibilityContext = createContext<AccessibilityState | null>(null);

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx)
    throw new Error("useAccessibility must be used within AccessibilityProvider");
  return ctx;
}

const FONT_STEP = 2; // px per step
const MIN_FONT = -2;
const MAX_FONT = 4;

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [fontSize, setFontSize] = useState(0);
  const [colorMode, setColorMode] = useState<ColorMode>("normal");
  const [contrastMode, setContrastMode] = useState<ContrastMode>("normal");

  const increaseFontSize = useCallback(() => {
    setFontSize((prev) => Math.min(prev + 1, MAX_FONT));
  }, []);

  const decreaseFontSize = useCallback(() => {
    setFontSize((prev) => Math.max(prev - 1, MIN_FONT));
  }, []);

  const resetFontSize = useCallback(() => {
    setFontSize(0);
  }, []);

  const resetAll = useCallback(() => {
    setFontSize(0);
    setColorMode("normal");
    setContrastMode("normal");
  }, []);

  // Apply font size to html element
  useEffect(() => {
    const html = document.documentElement;
    const basePx = 16 + fontSize * FONT_STEP;
    html.style.fontSize = `${basePx}px`;
    return () => {
      html.style.fontSize = "";
    };
  }, [fontSize]);

  // Apply color filter
  useEffect(() => {
    const html = document.documentElement;
    html.removeAttribute("data-color-mode");
    html.removeAttribute("data-contrast");

    if (colorMode !== "normal") {
      html.setAttribute("data-color-mode", colorMode);
    }
    if (contrastMode !== "normal") {
      html.setAttribute("data-contrast", contrastMode);
    }

    return () => {
      html.removeAttribute("data-color-mode");
      html.removeAttribute("data-contrast");
    };
  }, [colorMode, contrastMode]);

  return (
    <AccessibilityContext.Provider
      value={{
        fontSize,
        colorMode,
        contrastMode,
        increaseFontSize,
        decreaseFontSize,
        resetFontSize,
        setColorMode,
        setContrastMode,
        resetAll,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}
