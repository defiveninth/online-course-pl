"use client";

import Link from "next/link";
import {
  Circle,
  Heart,
  Leaf,
  Dna,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";
import { labTopicsLocalized } from "@/lib/lab-data-localized";

const previewTopics = [
  {
    id: "cell",
    icon: Circle,
    accent: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
  },
  {
    id: "heart",
    icon: Heart,
    accent: "bg-rose-500/10 text-rose-600 border-rose-200",
  },
  {
    id: "photosynthesis",
    icon: Leaf,
    accent: "bg-green-500/10 text-green-600 border-green-200",
  },
  {
    id: "dna",
    icon: Dna,
    accent: "bg-sky-500/10 text-sky-600 border-sky-200",
  },
];

export function LabPreview() {
  const { locale, t } = useLanguage();

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            {t("lab.preview.badge")}
          </span>
          <h2 className="font-display mt-3 text-balance text-3xl font-bold text-foreground sm:text-4xl">
            {t("lab.preview.title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground leading-relaxed">
            {t("lab.preview.subtitle")}
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {previewTopics.map((item) => {
            const topic = labTopicsLocalized[item.id][locale];
            return (
              <Link
                key={item.id}
                href={`/lab/${item.id}`}
                className="group flex flex-col rounded-2xl border border-border bg-card p-8 transition-all hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl border ${item.accent} transition-transform group-hover:scale-110`}
                  >
                    <item.icon className="h-7 w-7" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                </div>
                <h3 className="font-display mt-6 text-xl font-bold text-foreground">
                  {topic.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {topic.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {topic.description}
                </p>
                <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="rounded-full bg-muted px-3 py-1">{t("lab.preview.tag.3d")}</span>
                  <span className="rounded-full bg-muted px-3 py-1">{t("lab.preview.tag.audio")}</span>
                  <span className="rounded-full bg-muted px-3 py-1">{t("lab.preview.tag.test")}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Button size="lg" variant="outline" className="bg-transparent gap-2" asChild>
            <Link href="/lab">
              {t("lab.preview.btn.all")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
