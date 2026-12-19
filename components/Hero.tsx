// ============================================================
// SEKCJA 1: HERO — pierwsze, co widzi odwiedzający.
// Wersja „premium": tekst wyłania się z rozmycia zaraz po
// wczytaniu strony (klasa .wjazd), gradient w nagłówku faluje,
// a poświaty w tle delikatnie dryfują.
// Teksty edytujesz w pliku lib/dane.ts (sekcja „hero").
// ============================================================

import { IkonaStrzalka } from "./Ikony";
import Scena3D from "./Scena3D";
import { hero, linki } from "@/lib/dane";

// Prop „scena3d" (domyślnie true) — używa go TYLKO tryb ZUI
// (components/lot/LotSekcja.tsx). Tam planety rysuje jedna, wspólna
// kanwa rozciągnięta na cały ekran (components/lot/silnik.ts), więc
// hero nie może dokładać drugiej sceny WebGL — zostawia po prostu
// puste miejsce tej samej wysokości, żeby układ się nie ruszył.
// Klasyczna strona nie podaje tego propa, więc wygląda 1:1 jak
// na produkcji.
export default function Hero({ scena3d = true }: { scena3d?: boolean } = {}) {
  return (
    <section
      id="start"
      // items-center-safe = wyśrodkuj w pionie, ALE gdy treść jest wyższa
      // niż ekran (np. laptop z powiększeniem 125%), zacznij od góry.
      // Zwykłe items-center wypychało wtedy plakietkę „Available…" pod logo.
      className="relative flex min-h-screen items-center-safe overflow-hidden px-5 pt-16 md:px-8"
    >
      {/* Dryfujące poświaty w tle — czysto dekoracyjne */}
      <div
        aria-hidden="true"
        className="plywa1 pointer-events-none absolute left-1/2 top-1/4 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-white/[0.03] blur-[130px]"
      />
      {/* Subtelna tekstura ziarna na całym tle */}
      <div aria-hidden="true" className="ziarno" />

      {/* MINIMALIZM: usunięte różowa poświata i dryfujące ozdoby
          (<Ozdoby3D />) — hero ma jedną bohaterkę: planetę. */}

      {/* Na dużych ekranach: tekst mocno po lewej, wielka planeta 3D
          po prawej — to ona jest głównym elementem strony */}
      {/* pointer-events-none = kontener „przepuszcza" myszkę do gwiazd
          pod spodem; [&_a]:pointer-events-auto przywraca klikalność
          wszystkich przycisków/linków w środku */}
      <div className="pointer-events-none relative z-10 mx-auto w-full max-w-[94rem] py-24 [&_a]:pointer-events-auto md:py-28 lg:grid lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:gap-2">
      {/* relative z-10 = tekst zawsze NAD sceną 3D (płótno sięga teraz
          trochę pod lewą kolumnę) */}
      <div className="relative z-10">
        {/* Zielona kropka + „Dostępny do projektów" */}
        <div className="wjazd">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/60 px-4 py-1.5 text-sm font-medium text-zinc-600 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300">
            <span className="relative flex h-2 w-2">
              {/* Pulsująca zielona kropka */}
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {hero.dostepnosc}
          </span>
        </div>

        {/* Wielki nagłówek — imię + specjalizacja, oba białe
            (MINIMALIZM: bez fioletowo-różowego gradientu) */}
        <h1 className="mt-8 text-6xl font-semibold leading-[1.02] tracking-[-0.045em] text-white sm:text-7xl md:text-8xl lg:text-6xl xl:text-[4.75rem]">
          <span className="wjazd block" style={{ animationDelay: "0.1s" }}>
            {hero.imie}
          </span>
          <span className="wjazd block" style={{ animationDelay: "0.22s" }}>
            {hero.imieAkcent}
          </span>
        </h1>

        {/* Jedno zdanie o Tobie */}
        <div className="wjazd" style={{ animationDelay: "0.34s" }}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-zinc-600 md:text-xl dark:text-zinc-400">
            {hero.opis}
          </p>
        </div>

        {/* Dwa główne przyciski */}
        <div className="wjazd" style={{ animationDelay: "0.46s" }}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            {/* „Zobacz prace" — przewija do portfolio (z błyskiem na hover) */}
            <a
              href="#portfolio"
              className="blysk group inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-8 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 dark:hover:text-zinc-950"
            >
              {hero.przyciskPrace}
              {/* Strzałka delikatnie przesuwa się na hover */}
              <IkonaStrzalka className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            {/* „Napisz do mnie" — prowadzi na Fiverr */}
            <a
              href={linki.fiverr}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 px-8 py-4 text-base font-semibold text-zinc-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-akcent hover:text-akcent dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-akcent dark:hover:text-akcent"
            >
              {hero.przyciskKontakt}
            </a>
          </div>
        </div>

        {/* Trzy liczby budujące wiarygodność */}
        <div className="wjazd" style={{ animationDelay: "0.6s" }}>
          <dl className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-zinc-200 pt-8 dark:border-zinc-800">
            {hero.statystyki.map((stat) => (
              <div key={stat.opis}>
                <dt className="sr-only">{stat.opis}</dt>
                <dd className="text-2xl font-extrabold tracking-tight md:text-3xl">
                  {stat.liczba}
                </dd>
                <dd className="mt-1 text-xs font-medium text-zinc-500 md:text-sm dark:text-zinc-400">
                  {stat.opis}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

        {/* Scena 3D (Three.js): planeta z pierścieniami + różowa planeta
            + słońce w oddali — główny element strony.
            Szczegóły w components/Scena3D.tsx */}
        <div className="wjazd pointer-events-none relative mt-14 lg:mt-0" style={{ animationDelay: "0.55s" }}>
          {scena3d ? (
            <Scena3D />
          ) : (
            // tryb ZUI: planety rysuje wspólna kanwa pod całą stroną —
            // tu zostaje tylko puste miejsce o tej samej wysokości
            <div aria-hidden="true" className="h-72 w-full md:h-96 lg:h-[600px]" />
          )}
        </div>
      </div>
    </section>
  );
}
