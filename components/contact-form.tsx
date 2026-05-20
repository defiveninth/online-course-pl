"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="h-7 w-7 text-primary" />
        </div>
        <h3 className="font-display text-xl font-bold text-foreground">
          {t("contact.success.title")}
        </h3>
        <p className="text-sm text-muted-foreground">
          {t("contact.success.desc")}
        </p>
        <Button
          variant="outline"
          size="sm"
          className="mt-2 bg-transparent"
          onClick={() => setSubmitted(false)}
        >
          {t("contact.success.btn")}
        </Button>
      </div>
    );
  }

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          {t("contact.label.name")}
        </label>
        <input
          type="text"
          id="name"
          required
          className="w-full rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
          placeholder={t("contact.placeholder.name")}
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          {t("contact.label.email")}
        </label>
        <input
          type="email"
          id="email"
          required
          className="w-full rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
          placeholder={t("contact.placeholder.email")}
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          {t("contact.label.message")}
        </label>
        <textarea
          id="message"
          rows={4}
          required
          className="w-full resize-none rounded-lg border border-input bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/20"
          placeholder={t("contact.placeholder.message")}
        />
      </div>
      <Button size="lg" type="submit" className="mt-2 w-full">
        {t("contact.btn.submit")}
      </Button>
    </form>
  );
}
