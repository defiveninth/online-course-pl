import React from "react";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { AccessibilityProvider } from "@/components/accessibility-provider";
import { AccessibilityPanel } from "@/components/accessibility-panel";
import { ColorblindFilters } from "@/components/colorblind-filters";
import { LanguageProvider } from "@/components/language-provider";

import "./globals.css";

const _inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});
const _spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "SenseLab - Биологияны сезін",
  description:
    "SenseLab - сенсорлық қабылдауға негізделген биология пәнін оқытуға арналған виртуалды зертхана",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="kk">
      <body
        className={`${_inter.variable} ${_spaceGrotesk.variable} font-sans antialiased`}
      >
        <ColorblindFilters />
        <LanguageProvider>
          <AccessibilityProvider>
            {children}
            <AccessibilityPanel />
          </AccessibilityProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

