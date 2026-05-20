"use client";

import Link from "next/link";
import { ArrowRight, Eye, Ear, Hand, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";

const senses = [
  {
    icon: Eye,
    labelKey: "hero.sense.1.title",
    descriptionKey: "hero.sense.1.desc",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: Ear,
    labelKey: "hero.sense.2.title",
    descriptionKey: "hero.sense.2.desc",
    color: "bg-sky-500/10 text-sky-600",
  },
  {
    icon: Hand,
    labelKey: "hero.sense.3.title",
    descriptionKey: "hero.sense.3.desc",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: Zap,
    labelKey: "hero.sense.4.title",
    descriptionKey: "hero.sense.4.desc",
    color: "bg-rose-500/10 text-rose-600",
  },
];

function DnaHelix() {
  return (
    <svg
      viewBox="0 0 200 400"
      className="h-full w-full"
      role="img"
      aria-label="DNA Helix"
    >
      {Array.from({ length: 16 }).map((_, i) => {
        const y = 20 + i * 24;
        const x1 = 100 + Math.sin(i * 0.65) * 55;
        const x2 = 100 - Math.sin(i * 0.65) * 55;
        const opacity = 0.15 + Math.abs(Math.sin(i * 0.65)) * 0.35;
        return (
          <g key={`helix-${i}`}>
            <line
              x1={x1}
              y1={y}
              x2={x2}
              y2={y}
              stroke="hsl(160, 60%, 36%)"
              strokeWidth="1"
              opacity={opacity * 0.5}
            />
            <circle cx={x1} cy={y} r="4" fill="hsl(160, 60%, 36%)" opacity={opacity} />
            <circle cx={x2} cy={y} r="4" fill="hsl(172, 50%, 42%)" opacity={opacity} />
          </g>
        );
      })}
      <path
        d={Array.from({ length: 16 })
          .map((_, i) => {
            const y = 20 + i * 24;
            const x = 100 + Math.sin(i * 0.65) * 55;
            return `${i === 0 ? "M" : "L"} ${x} ${y}`;
          })
          .join(" ")}
        fill="none"
        stroke="hsl(160, 60%, 36%)"
        strokeWidth="1.5"
        opacity="0.2"
      />
      <path
        d={Array.from({ length: 16 })
          .map((_, i) => {
            const y = 20 + i * 24;
            const x = 100 - Math.sin(i * 0.65) * 55;
            return `${i === 0 ? "M" : "L"} ${x} ${y}`;
          })
          .join(" ")}
        fill="none"
        stroke="hsl(172, 50%, 42%)"
        strokeWidth="1.5"
        opacity="0.2"
      />
    </svg>
  );
}

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-[600px] w-[300px] opacity-30 lg:opacity-50">
          <DnaHelix />
        </div>
        <div className="absolute -bottom-24 -left-24 h-[600px] w-[300px] rotate-180 opacity-20 lg:opacity-40">
          <DnaHelix />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm text-muted-foreground shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          {t("hero.badge")}
        </div>

        <h1 className="font-display text-balance text-5xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
          SENSELAB
        </h1>
        <p className="font-display mt-3 text-balance text-2xl font-semibold text-primary sm:text-3xl md:text-4xl">
          {t("footer.tagline")}
        </p>

        <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {t("hero.subtitle")}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Button size="lg" className="text-base px-8 gap-2" asChild>
            <Link href="/lab">
              {t("hero.btn.lab")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-base px-8 bg-transparent"
            asChild
          >
            <Link href="/about">{t("hero.btn.more")}</Link>
          </Button>
        </div>

        {/* Sense cards */}
        <div className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {senses.map((sense) => (
            <div
              key={sense.labelKey}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-xl ${sense.color} transition-transform group-hover:scale-110`}
              >
                <sense.icon className="h-7 w-7" />
              </div>
              <span className="font-display text-sm font-bold text-foreground">
                {t(sense.labelKey)}
              </span>
              <span className="text-xs leading-relaxed text-muted-foreground">
                {t(sense.descriptionKey)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
