"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Lightbulb,
  BookOpen,
  ClipboardCheck,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Accessibility,
  Hand,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LabTopic } from "@/lib/lab-data";
import { ModelLoader } from "@/components/models/model-loader";
import { LabAudioPlayer } from "@/components/lab-audio-player";
import { LabQuiz } from "@/components/lab-quiz";
import { LabDragDrop } from "@/components/lab-drag-drop";
import { LabAiChat } from "@/components/lab-ai-chat";
import { useLanguage } from "@/components/language-provider";
import { labTopicsLocalized } from "@/lib/lab-data-localized";

type TabType = "learn" | "quiz" | "dragdrop" | "ai";

export function LabTopicContent({ topic: originalTopic }: { topic: LabTopic }) {
  const { locale, t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(0);
  const [activeTab, setActiveTab] = useState<TabType>("learn");
  const [show2DFallback, setShow2DFallback] = useState(false);

  // Load the localized topic text based on current locale
  const topic = labTopicsLocalized[originalTopic.id]?.[locale] || labTopicsLocalized[originalTopic.id]?.["kz"] || originalTopic;

  // Retrieve the Kazakh topic specifically for Speech Synthesis
  const kzTopic = labTopicsLocalized[originalTopic.id]?.["kz"] || originalTopic;
  const kzStep = kzTopic.steps[currentStep] || kzTopic.steps[0];

  const step = topic.steps[currentStep] || topic.steps[0];

  const handleAnnotationClick = (stepIndex: number) => {
    setCurrentStep(stepIndex);
  };

  return (
    <div className="px-6 pb-24">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
          <Link
            href="/lab"
            className="flex items-center gap-1 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("lab.content.back")}
          </Link>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-foreground">{topic.title}</span>
        </div>

        {/* Header */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            {topic.subtitle}
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            {topic.title}
          </h1>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
            {topic.description}
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-2 font-display">
          <button
            type="button"
            onClick={() => setActiveTab("learn")}
            className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === "learn"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            {t("lab.content.tab.explore")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("quiz")}
            className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === "quiz"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <ClipboardCheck className="h-4 w-4" />
            {t("lab.content.tab.quiz")} ({topic.quiz.length} {t("lab.content.tab.quiz.questions")})
          </button>
          {topic.dragDrop && topic.dragDrop.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveTab("dragdrop")}
              className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
                activeTab === "dragdrop"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              <Hand className="h-4 w-4" />
              Drag & Drop
            </button>
          )}
          <button
            type="button"
            onClick={() => setActiveTab("ai")}
            className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
              activeTab === "ai"
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            <Sparkles className="h-4 w-4" />
            {t("lab.content.tab.ai")}
          </button>
        </div>

        {activeTab === "learn" ? (
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Left: 3D Visualization */}
            <div className="lg:w-1/2">
              <div className="sticky top-28">
                {/* 3D Model container */}
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-card">
                  {!show2DFallback ? (
                    <ModelLoader
                      topicId={topic.id}
                      activeStep={currentStep}
                      onAnnotationClick={handleAnnotationClick}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center p-6 text-center text-muted-foreground">
                      <p>
                        {t("lab.content.model.error")}
                      </p>
                    </div>
                  )}

                  {/* 3D Controls overlay */}
                  <div className="absolute right-3 top-3 flex flex-col gap-1.5">
                    <div className="rounded-lg bg-card/80 p-1 shadow-md backdrop-blur-sm">
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        aria-label="Zoom In"
                        title="Scroll to zoom"
                      >
                        <ZoomIn className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        aria-label="Zoom Out"
                        title="Scroll to zoom"
                      >
                        <ZoomOut className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        aria-label="Rotate"
                        title="Drag with mouse to rotate"
                      >
                        <RotateCw className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Accessibility badge */}
                  <div className="absolute bottom-3 left-3">
                    <div className="flex items-center gap-1.5 rounded-lg bg-card/80 px-3 py-1.5 text-xs text-muted-foreground shadow-md backdrop-blur-sm">
                      <Accessibility className="h-3.5 w-3.5" />
                      <span>{t("lab.content.model.desc")}</span>
                    </div>
                  </div>

                  {/* Keyboard hint */}
                  <div className="absolute bottom-3 right-3">
                    <button
                      type="button"
                      onClick={() => setShow2DFallback(!show2DFallback)}
                      className="rounded-lg bg-card/80 px-3 py-1.5 text-xs text-muted-foreground shadow-md backdrop-blur-sm transition-colors hover:text-foreground font-semibold"
                    >
                      {show2DFallback ? "3D" : "2D"}
                    </button>
                  </div>
                </div>

                {/* Audio player - ALWAYS receive Kazakh text for speech synthesis! */}
                <div className="mt-4">
                  <LabAudioPlayer title={kzStep.title} text={kzStep.text} />
                </div>

                {/* Parts list */}
                <div className="mt-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {t("lab.content.parts.title")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {topic.parts.map((part, i) => (
                      <button
                        key={part}
                        type="button"
                        onClick={() => setCurrentStep(i)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                          i === currentStep
                            ? "bg-primary text-primary-foreground"
                            : "border border-border bg-card text-muted-foreground hover:bg-muted"
                        }`}
                      >
                        {part}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Steps */}
            <div className="lg:w-1/2">
              {/* Step progress */}
              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm font-semibold text-muted-foreground">
                  {t("lab.content.step")} {currentStep + 1} / {topic.steps.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(0)}
                    className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    aria-label={t("lab.content.restart")}
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                  <div className="flex gap-1.5">
                    {topic.steps.map((_, i) => (
                      <button
                        key={`step-dot-${i}`}
                        type="button"
                        onClick={() => setCurrentStep(i)}
                        className={`h-2.5 w-2.5 rounded-full transition-all ${
                          i === currentStep
                            ? "w-6 bg-primary"
                            : i < currentStep
                              ? "bg-primary/40"
                              : "bg-border"
                        }`}
                        aria-label={`${t("lab.content.step")} ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Step cards */}
              <div className="flex flex-col gap-4">
                {topic.steps.map((s, i) => (
                  <button
                    key={`step-card-${i}`}
                    type="button"
                    onClick={() => setCurrentStep(i)}
                    className={`w-full rounded-2xl border p-6 text-left transition-all ${
                      i === currentStep
                        ? "border-primary/40 bg-primary/5 shadow-lg shadow-primary/5"
                        : "border-border bg-card hover:border-primary/20"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          i === currentStep
                            ? "bg-primary text-primary-foreground"
                            : i < currentStep
                              ? "bg-primary/20 text-primary"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`font-display font-bold ${
                            i === currentStep
                              ? "text-foreground"
                              : "text-muted-foreground"
                          }`}
                        >
                          {s.title}
                        </h3>
                        {i === currentStep && (
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {s.text}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Navigation buttons */}
              <div className="mt-6 flex items-center justify-between font-display">
                <Button
                  variant="outline"
                  className="gap-2 bg-transparent font-semibold"
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                >
                  <ChevronLeft className="h-4 w-4" />
                  {t("lab.content.btn.prev")}
                </Button>
                <Button
                  className="gap-2 font-semibold"
                  onClick={() =>
                    setCurrentStep(
                      Math.min(topic.steps.length - 1, currentStep + 1)
                    )
                  }
                  disabled={currentStep === topic.steps.length - 1}
                >
                  {t("lab.content.btn.next")}
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Fun fact */}
              <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Lightbulb className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-primary">
                      {t("lab.content.fact.title")}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground">
                      {topic.fact}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : activeTab === "quiz" ? (
          <div className="mx-auto max-w-2xl">
            <LabQuiz questions={topic.quiz} />
          </div>
        ) : activeTab === "ai" ? (
          <LabAiChat
            topicId={originalTopic.id}
            topicTitle={topic.title}
            currentStep={currentStep}
            stepTitle={step.title}
          />
        ) : activeTab === "dragdrop" && topic.dragDrop ? (
          <div className="mx-auto max-w-2xl">
            <LabDragDrop items={topic.dragDrop} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
