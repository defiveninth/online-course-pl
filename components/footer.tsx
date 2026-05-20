"use client";

import Link from "next/link";
import { Microscope } from "lucide-react";
import { useLanguage } from "@/components/language-provider";

const footerLinks = [
  { href: "/", labelKey: "nav.home" },
  { href: "/lab", labelKey: "nav.lab" },
  { href: "/inclusive", labelKey: "nav.inclusive" },
  { href: "/about", labelKey: "nav.about" },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <MicrosheetIcon className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <span className="font-bold text-foreground">SenseLab</span>
              <p className="text-xs text-muted-foreground">
                {t("footer.tagline")}
              </p>
            </div>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6" aria-label={t("footer.nav")}>
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {t(link.labelKey)}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            {t("footer.desc")}
          </p>
        </div>
      </div>
    </footer>
  );
}

// Rename Microscope to avoid naming clashes if needed or use directly
const MicrosheetIcon = Microscope;
