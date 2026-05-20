"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
}

export function LabQuiz({ questions }: { questions: QuizQuestion[] }) {
  const { t } = useLanguage();
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[currentQ];

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelected(index);
    setShowResult(true);
    if (index === question.correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQ(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const percent = Math.round((score / questions.length) * 100);
    return (
      <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-card p-8 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <Trophy className="h-10 w-10 text-primary" />
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold text-foreground">
            {t("quiz.finished")}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("quiz.result")}
          </p>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-display text-5xl font-bold text-primary">
            {score}
          </span>
          <span className="text-xl text-muted-foreground">
            / {questions.length}
          </span>
        </div>
        <div className="h-3 w-full max-w-xs overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-700"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="text-sm text-muted-foreground max-w-sm">
          {percent >= 80
            ? t("quiz.feedback.great")
            : percent >= 60
              ? t("quiz.feedback.good")
              : t("quiz.feedback.poor")}
        </p>
        <Button onClick={handleRestart} className="gap-2 font-semibold">
          <RotateCcw className="h-4 w-4" />
          {t("quiz.restart")}
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm font-semibold text-muted-foreground">
          {t("quiz.question")} {currentQ + 1} / {questions.length}
        </span>
        <div className="flex gap-1.5">
          {questions.map((_, i) => (
            <div
              key={`dot-${i}`}
              className={`h-2 w-2 rounded-full transition-colors ${
                i === currentQ
                  ? "bg-primary"
                  : i < currentQ
                    ? "bg-primary/40"
                    : "bg-border"
              }`}
            />
          ))}
        </div>
      </div>

      <h3 className="font-display text-lg font-bold text-foreground">
        {question.question}
      </h3>

      <div className="mt-5 flex flex-col gap-3">
        {question.options.map((option, index) => {
          let classes =
            "flex items-center gap-3 rounded-xl border-2 p-4 text-sm font-medium transition-all cursor-pointer";

          if (!showResult) {
            classes +=
              selected === index
                ? " border-primary bg-primary/5 text-foreground"
                : " border-border bg-background text-foreground hover:border-primary/30";
          } else if (index === question.correct) {
            classes += " border-emerald-500 bg-emerald-50 text-emerald-800";
          } else if (index === selected) {
            classes += " border-red-400 bg-red-50 text-red-800";
          } else {
            classes += " border-border bg-background text-muted-foreground opacity-60";
          }

          return (
            <button
              key={`opt-${index}`}
              type="button"
              onClick={() => handleSelect(index)}
              disabled={showResult}
              className={classes}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-bold">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="text-left">{option}</span>
              {showResult && index === question.correct && (
                <CheckCircle2 className="ml-auto h-5 w-5 shrink-0 text-emerald-600" />
              )}
              {showResult &&
                index === selected &&
                index !== question.correct && (
                  <XCircle className="ml-auto h-5 w-5 shrink-0 text-red-500" />
                )}
            </button>
          );
        })}
      </div>

      {showResult && (
        <div className="mt-5 flex items-center justify-between">
          <p className="text-sm font-semibold">
            {selected === question.correct ? (
              <span className="text-emerald-600">{t("quiz.correct")}</span>
            ) : (
              <span className="text-red-500">{t("quiz.incorrect")}</span>
            )}
          </p>
          <Button size="sm" onClick={handleNext} className="font-semibold">
            {currentQ < questions.length - 1 ? t("quiz.btn.next") : t("quiz.btn.result")}
          </Button>
        </div>
      )}
    </div>
  );
}
