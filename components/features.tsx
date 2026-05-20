"use client";

import Link from "next/link";
import {
  Accessibility,
  BrainCircuit,
  Monitor,
  Headphones,
  BookOpen,
  Users,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const features = [
  {
    icon: Monitor,
    titleKey: "feat.1.title",
    descriptionKey: "feat.1.desc",
  },
  {
    icon: Headphones,
    titleKey: "feat.2.title",
    descriptionKey: "feat.2.desc",
  },
  {
    icon: BookOpen,
    titleKey: "feat.3.title",
    descriptionKey: "feat.3.desc",
  },
  {
    icon: Accessibility,
    titleKey: "feat.4.title",
    descriptionKey: "feat.4.desc",
  },
  {
    icon: BrainCircuit,
    titleKey: "feat.5.title",
    descriptionKey: "feat.5.desc",
  },
  {
    icon: Users,
    titleKey: "feat.6.title",
    descriptionKey: "feat.6.desc",
  },
];

export function Features() {
  const { t } = useLanguage();

  return (
    <section className="px-6 py-24 bg-card">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              {t("feat.badge")}
            </span>
            <h2 className="font-display mt-3 text-balance text-3xl font-bold text-foreground sm:text-4xl">
              {t("feat.title")}
            </h2>
            <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
              {t("feat.subtitle")}
            </p>
          </div>
          <Link
            href="/inclusive"
            className="flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            {t("feat.btn.inclusive")}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.titleKey}
              className="group relative rounded-2xl border border-border bg-background p-8 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-5 text-lg font-bold text-foreground">
                {t(feature.titleKey)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {t(feature.descriptionKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
