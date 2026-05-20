"use client";

import { useState } from "react";
import {
  Accessibility,
  Plus,
  Minus,
  RotateCcw,
  Eye,
  Sun,
  X,
  Type,
  Contrast,
  Palette,
} from "lucide-react";
import { useAccessibility } from "@/components/accessibility-provider";

const colorModes = [
  { value: "normal" as const, label: "Қалыпты", description: "Стандартты түстер" },
  { value: "grayscale" as const, label: "Ақ-қара", description: "Түссіз режим" },
  {
    value: "protanopia" as const,
    label: "Протанопия",
    description: "Қызыл түс ажыратпау",
  },
  {
    value: "deuteranopia" as const,
    label: "Дейтеранопия",
    description: "Жасыл түс ажыратпау",
  },
  {
    value: "tritanopia" as const,
    label: "Тританопия",
    description: "Көк түс ажыратпау",
  },
];

const contrastModes = [
  { value: "normal" as const, label: "Қалыпты", description: "Стандартты контраст" },
  { value: "high" as const, label: "Жоғары", description: "Күшейтілген контраст" },
  { value: "inverted" as const, label: "Инверсия", description: "Түстер инверсиясы" },
];

export function AccessibilityPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    fontSize,
    colorMode,
    contrastMode,
    increaseFontSize,
    decreaseFontSize,
    resetFontSize,
    setColorMode,
    setContrastMode,
    resetAll,
  } = useAccessibility();

  const hasChanges = fontSize !== 0 || colorMode !== "normal" || contrastMode !== "normal";

  return (
    <>
      {/* Toggle button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed right-4 bottom-4 z-[60] flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all hover:scale-105 ${
          hasChanges
            ? "bg-primary text-primary-foreground"
            : "bg-card text-foreground border border-border"
        }`}
        aria-label={isOpen ? "Қолжетімділік панелін жабу" : "Қолжетімділік параметрлері"}
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <Accessibility className="h-6 w-6" />
        )}
      </button>

      {/* Panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-[55] bg-foreground/20 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Panel content */}
          <div className="fixed right-4 bottom-20 z-[60] w-[340px] max-h-[80vh] overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl">
            <div className="p-5">
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Accessibility className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-bold text-foreground text-sm">
                      Қолжетімділік
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Параметрлерді реттеу
                    </p>
                  </div>
                </div>
                {hasChanges && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Қалпына келтіру
                  </button>
                )}
              </div>

              {/* Font Size */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <Type className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">
                    Шрифт өлшемі
                  </span>
                  {fontSize !== 0 && (
                    <span className="ml-auto text-xs font-medium text-primary">
                      {fontSize > 0 ? `+${fontSize}` : fontSize}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={decreaseFontSize}
                    disabled={fontSize <= -2}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Шрифтті кішірейту"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <div className="flex-1 h-10 rounded-xl border border-border bg-background flex items-center justify-center">
                    <span
                      className="font-bold text-foreground"
                      style={{ fontSize: `${14 + fontSize * 2}px` }}
                    >
                      Аа
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={increaseFontSize}
                    disabled={fontSize >= 4}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Шрифтті үлкейту"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  {fontSize !== 0 && (
                    <button
                      type="button"
                      onClick={resetFontSize}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      aria-label="Шрифтті қалпына келтіру"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-border mb-5" />

              {/* Color Mode */}
              <div className="mb-5">
                <div className="flex items-center gap-2 mb-3">
                  <Palette className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">
                    Түс режимі
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  {colorModes.map((mode) => (
                    <button
                      key={mode.value}
                      type="button"
                      onClick={() => setColorMode(mode.value)}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        colorMode === mode.value
                          ? "bg-primary/10 border border-primary/30"
                          : "border border-transparent hover:bg-muted"
                      }`}
                    >
                      <div
                        className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${
                          colorMode === mode.value
                            ? "border-primary"
                            : "border-border"
                        }`}
                      >
                        {colorMode === mode.value && (
                          <div className="h-2 w-2 rounded-full bg-primary" />
                        )}
                      </div>
                      <div>
                        <p className={`text-sm font-medium ${
                          colorMode === mode.value ? "text-primary" : "text-foreground"
                        }`}>
                          {mode.label}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {mode.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-border mb-5" />

              {/* Contrast */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Contrast className="h-4 w-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">
                    Контраст
                  </span>
                </div>
                <div className="flex gap-2">
                  {contrastModes.map((mode) => (
                    <button
                      key={mode.value}
                      type="button"
                      onClick={() => setContrastMode(mode.value)}
                      className={`flex-1 flex flex-col items-center gap-1.5 rounded-xl px-2 py-3 text-center transition-colors ${
                        contrastMode === mode.value
                          ? "bg-primary/10 border border-primary/30"
                          : "border border-border hover:bg-muted"
                      }`}
                    >
                      {mode.value === "normal" && (
                        <Eye className={`h-5 w-5 ${contrastMode === mode.value ? "text-primary" : "text-muted-foreground"}`} />
                      )}
                      {mode.value === "high" && (
                        <Sun className={`h-5 w-5 ${contrastMode === mode.value ? "text-primary" : "text-muted-foreground"}`} />
                      )}
                      {mode.value === "inverted" && (
                        <Contrast className={`h-5 w-5 ${contrastMode === mode.value ? "text-primary" : "text-muted-foreground"}`} />
                      )}
                      <span className={`text-xs font-medium ${
                        contrastMode === mode.value ? "text-primary" : "text-foreground"
                      }`}>
                        {mode.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
