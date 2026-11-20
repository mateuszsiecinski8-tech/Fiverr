// ============================================================
// SZKIELET CAŁEJ STRONY (layout)
// Tu podpinamy font, style globalne i meta-dane (SEO).
// ============================================================

import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

// Font Geist (nowoczesny, techniczny krój od Vercela) z Google Fonts — Next.js pobiera go przy budowaniu,
// więc strona nie „mruga" przy wczytywaniu.
const geist = Geist({
  subsets: ["latin", "latin-ext"], // latin-ext = polskie znaki (ą, ę, ś...)
  variable: "--font-geist",
  display: "swap",
});

/* Adres, względem którego liczą się obrazki podglądu (te, które
   widać przy wklejeniu linku na Facebooku czy w Messengerze).
   Vercel sam podstawia swój adres przy budowaniu, więc nie trzeba
   niczego wpisywać ręcznie — a lokalnie działa localhost. */
const bazowyAdres =
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000";

// Meta-dane strony — to widzą Google i podgląd linku na social media.
// ✏️ Podmień tytuł i opis na swoje!
export const metadata: Metadata = {
  metadataBase: new URL(bazowyAdres),
  title: "Maty — Web Design | Websites, Branding, UI/UX",
  description:
    "Freelance designer & developer: websites and landing pages, graphics and branding, UI/UX design. Premium-class projects that sell.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // Strona ma JEDEN motyw: ciemny, kosmiczny (klasa "dark" na stałe).
    // Jasny motyw usunęliśmy — nocne niebo z planetami to tożsamość strony.
    <html lang="en" className="dark">
      <body className={`${geist.variable} font-sans`}>{children}</body>
    </html>
  );
}
