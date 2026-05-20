"use client";

import Link from "next/link";
import { Circle, Heart, Leaf, Dna, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { useLanguage } from "@/components/language-provider";
import { labTopicsLocalized } from "@/lib/lab-data-localized";

const previewTopics = [
  {
    id: "cell",
    icon: Circle,
    accent: "border-emerald-200 bg-emerald-500/10 text-emerald-600",
  },
  {
    id: "heart",
    icon: Heart,
    accent: "border-rose-200 bg-rose-500/10 text-rose-600",
  },
  {
    id: "photosynthesis",
    icon: Leaf,
    accent: "border-green-200 bg-green-500/10 text-green-600",
  },
  {
    id: "dna",
    icon: Dna,
    accent: "border-sky-200 bg-sky-500/10 text-sky-600",
  },
];

export default function LabPage() {
  const { locale, t } = useLanguage();

  return (
    <>
      <Navbar />
      <main className="pt-20 pb-16 px-6">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            {t("lab.page.title")}
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
            {t("lab.page.subtitle")}
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {previewTopics.map((item) => {
              const topic = labTopicsLocalized[item.id][locale];
              return (
                <Link
                  key={item.id}
                  href={`/lab/${item.id}`}
                  className="group flex flex-col rounded-2xl border border-border bg-card transition-all hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl border ${item.accent}`}
                      >
                        <item.icon className="h-6 w-6" />
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" />
                    </div>
                    <h2 className="font-display mt-4 text-lg font-bold text-foreground">
                      {topic.title}
                    </h2>
                    <p className="mt-0.5 text-sm font-medium text-primary">
                      {topic.subtitle}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {topic.description}
                    </p>
                  </div>
                  <div className="mt-auto border-t border-border px-6 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        {t("lab.preview.tag.3d")}
                      </span>
                      <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        {t("lab.preview.tag.audio")}
                      </span>
                      <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        Drag-and-drop
                      </span>
                      <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        {t("lab.preview.tag.test")}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>
    </>
  );
}
