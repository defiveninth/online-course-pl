"use client";

import React from "react";
import { useState, useCallback, useRef, useEffect } from "react";
import {
  GripVertical,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  ArrowRight,
  Hand,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";

export interface DragDropItem {
  term: string;
  definition: string;
}

interface DragState {
  draggedIndex: number | null;
  overIndex: number | null;
}

export function LabDragDrop({ items }: { items: DragDropItem[] }) {
  const { t } = useLanguage();
  const [shuffledTerms, setShuffledTerms] = useState<string[]>([]);
  const [placements, setPlacements] = useState<(string | null)[]>([]);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);
  const [dragState, setDragState] = useState<DragState>({
    draggedIndex: null,
    overIndex: null,
  });
  const [draggedFromBank, setDraggedFromBank] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [touchDrag, setTouchDrag] = useState<{
    term: string;
    startY: number;
    currentY: number;
    startX: number;
    currentX: number;
    sourceType: "bank" | "slot";
    sourceIndex: number;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Initialize on mount
  useEffect(() => {
    resetGame();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items]);

  const resetGame = useCallback(() => {
    const shuffled = [...items.map((i) => i.term)].sort(
      () => Math.random() - 0.5
    );
    setShuffledTerms(shuffled);
    setPlacements(Array(items.length).fill(null));
    setChecked(false);
    setResults([]);
    setScore(0);
    setDragState({ draggedIndex: null, overIndex: null });
    setDraggedFromBank(null);
  }, [items]);

  const availableTerms = shuffledTerms.filter(
    (t) => !placements.includes(t)
  );

  // --- Drag from bank ---
  const handleBankDragStart = (term: string) => {
    if (checked) return;
    setDraggedFromBank(term);
  };

  const handleSlotDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (checked) return;
    setDragState((prev) => ({ ...prev, overIndex: index }));
  };

  const handleSlotDrop = (index: number) => {
    if (checked) return;
    if (draggedFromBank) {
      // Place from bank
      const newPlacements = [...placements];
      newPlacements[index] = draggedFromBank;
      setPlacements(newPlacements);
      setDraggedFromBank(null);
    } else if (dragState.draggedIndex !== null) {
      // Rearrange between slots
      const fromIndex = dragState.draggedIndex;
      const newPlacements = [...placements];
      const temp = newPlacements[fromIndex];
      newPlacements[fromIndex] = newPlacements[index];
      newPlacements[index] = temp;
      setPlacements(newPlacements);
    }
    setDragState({ draggedIndex: null, overIndex: null });
  };

  const handleSlotDragStart = (index: number) => {
    if (checked) return;
    if (placements[index]) {
      setDragState({ draggedIndex: index, overIndex: null });
    }
  };

  const handleDragEnd = () => {
    setDragState({ draggedIndex: null, overIndex: null });
    setDraggedFromBank(null);
  };

  // Remove from slot (click to remove)
  const handleRemoveFromSlot = (index: number) => {
    if (checked) return;
    const newPlacements = [...placements];
    newPlacements[index] = null;
    setPlacements(newPlacements);
  };

  // Touch handlers for mobile
  const handleTouchStart = (
    e: React.TouchEvent,
    term: string,
    sourceType: "bank" | "slot",
    sourceIndex: number
  ) => {
    if (checked) return;
    const touch = e.touches[0];
    setTouchDrag({
      term,
      startY: touch.clientY,
      currentY: touch.clientY,
      startX: touch.clientX,
      currentX: touch.clientX,
      sourceType,
      sourceIndex,
    });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchDrag) return;
    const touch = e.touches[0];
    setTouchDrag((prev) =>
      prev ? { ...prev, currentX: touch.clientX, currentY: touch.clientY } : null
    );

    // Check which slot we're over
    for (let i = 0; i < slotRefs.current.length; i++) {
      const slot = slotRefs.current[i];
      if (slot) {
        const rect = slot.getBoundingClientRect();
        if (
          touch.clientX >= rect.left &&
          touch.clientX <= rect.right &&
          touch.clientY >= rect.top &&
          touch.clientY <= rect.bottom
        ) {
          setDragState((prev) => ({ ...prev, overIndex: i }));
          return;
        }
      }
    }
    setDragState((prev) => ({ ...prev, overIndex: null }));
  };

  const handleTouchEnd = () => {
    if (!touchDrag) return;
    if (dragState.overIndex === null) {
      setTouchDrag(null);
      setDragState({ draggedIndex: null, overIndex: null });
      return;
    }

    const targetIndex = dragState.overIndex;
    const newPlacements = [...placements];

    if (touchDrag.sourceType === "bank") {
      newPlacements[targetIndex] = touchDrag.term;
    } else {
      // swap
      const fromIndex = touchDrag.sourceIndex;
      const temp = newPlacements[fromIndex];
      newPlacements[fromIndex] = newPlacements[targetIndex];
      newPlacements[targetIndex] = temp;
    }

    setPlacements(newPlacements);
    setTouchDrag(null);
    setDragState({ draggedIndex: null, overIndex: null });
  };

  // Check answers
  const handleCheck = () => {
    const newResults = items.map((item, i) => placements[i] === item.term);
    setResults(newResults);
    setChecked(true);
    setScore(newResults.filter(Boolean).length);
  };

  const allPlaced = placements.every((p) => p !== null);
  const percent = checked ? Math.round((score / items.length) * 100) : 0;

  if (checked) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6">
        {/* Score header */}
        <div className="mb-6 flex flex-col items-center gap-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Trophy className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-xl text-foreground">
              {t("dd.result.title")}
            </h3>
            <div className="mt-2 flex items-baseline justify-center gap-1">
              <span className="text-4xl font-bold text-primary">{score}</span>
              <span className="text-lg text-muted-foreground">
                / {items.length}
              </span>
            </div>
          </div>
          <div className="h-2.5 w-full max-w-xs overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-primary transition-all duration-700"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="text-sm text-muted-foreground">
            {percent === 100
              ? t("dd.result.perfect")
              : percent >= 60
                ? t("dd.result.good")
                : t("dd.result.poor")}
          </p>
        </div>

        {/* Results */}
        <div className="flex flex-col gap-3">
          {items.map((item, i) => (
            <div
              key={item.term}
              className={`flex items-start gap-3 rounded-xl border-2 p-4 ${
                results[i]
                  ? "border-emerald-300 bg-emerald-50"
                  : "border-red-300 bg-red-50"
              }`}
            >
              {results[i] ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
              )}
              <div className="min-w-0">
                <p className="font-semibold text-sm text-foreground">
                  {item.term}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {item.definition}
                </p>
                {!results[i] && placements[i] && (
                  <p className="text-xs text-red-500 mt-1">
                    {t("dd.your_answer")} {placements[i]}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <Button onClick={resetGame} className="gap-2 font-semibold">
            <RotateCcw className="h-4 w-4" />
            {t("quiz.restart")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-border bg-card p-6"
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Hand className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-bold text-foreground">
              {t("dd.title")}
            </h3>
            <p className="text-xs text-muted-foreground">
              {t("dd.desc")}
            </p>
          </div>
        </div>
      </div>

      {/* Available terms bank */}
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3 font-display">
          {t("dd.terms")}
        </p>
        <div className="flex flex-wrap gap-2 min-h-[48px] rounded-xl border border-dashed border-border bg-muted/30 p-3">
          {availableTerms.length === 0 ? (
            <p className="text-xs text-muted-foreground italic">
              {t("dd.terms.all_placed")}
            </p>
          ) : (
            availableTerms.map((term) => (
              <div
                key={term}
                draggable
                onDragStart={() => handleBankDragStart(term)}
                onDragEnd={handleDragEnd}
                onTouchStart={(e) =>
                  handleTouchStart(e, term, "bank", shuffledTerms.indexOf(term))
                }
                className={`flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-sm font-medium text-foreground cursor-grab active:cursor-grabbing transition-all select-none ${
                  touchDrag?.term === term && touchDrag.sourceType === "bank"
                    ? "opacity-50 scale-95"
                    : "hover:bg-primary/10 hover:shadow-sm"
                }`}
              >
                <GripVertical className="h-3.5 w-3.5 text-muted-foreground" />
                {term}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Drop zones - definitions */}
      <div className="flex flex-col gap-3 mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-display">
          {t("dd.definitions")}
        </p>
        {items.map((item, i) => (
          <div
            key={`slot-${item.definition}`}
            ref={(el) => {
              slotRefs.current[i] = el;
            }}
            onDragOver={(e) => handleSlotDragOver(e, i)}
            onDrop={() => handleSlotDrop(i)}
            className={`flex items-start gap-3 rounded-xl border-2 p-4 transition-all ${
              dragState.overIndex === i
                ? "border-primary bg-primary/5 shadow-md"
                : placements[i]
                  ? "border-primary/30 bg-primary/5"
                  : "border-dashed border-border bg-background"
            }`}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-bold text-muted-foreground">
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.definition}
              </p>
              {/* Placed term */}
              <div className="mt-2 min-h-[36px]">
                {placements[i] ? (
                  <div
                    draggable
                    onDragStart={() => handleSlotDragStart(i)}
                    onDragEnd={handleDragEnd}
                    onTouchStart={(e) =>
                      handleTouchStart(e, placements[i]!, "slot", i)
                    }
                    className="inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary cursor-grab active:cursor-grabbing select-none"
                  >
                    <GripVertical className="h-3.5 w-3.5" />
                    {placements[i]}
                    <button
                      type="button"
                      onClick={() => handleRemoveFromSlot(i)}
                      className="ml-1 rounded-full p-0.5 text-primary/60 hover:bg-primary/20 hover:text-primary transition-colors"
                      aria-label="Remove"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-dashed border-border px-3 py-1.5 text-xs text-muted-foreground">
                    <ArrowRight className="h-3 w-3" />
                    {t("dd.placeholder")}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Check button */}
      <div className="flex justify-center">
        <Button
          onClick={handleCheck}
          disabled={!allPlaced}
          className="gap-2 px-8 font-semibold"
        >
          <CheckCircle2 className="h-4 w-4" />
          {t("dd.btn.check")}
        </Button>
      </div>

      {/* Touch drag indicator */}
      {touchDrag && (
        <div
          className="fixed z-[100] pointer-events-none rounded-lg border border-primary bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary shadow-lg"
          style={{
            left: touchDrag.currentX - 40,
            top: touchDrag.currentY - 20,
          }}
        >
          {touchDrag.term}
        </div>
      )}
    </div>
  );
}
