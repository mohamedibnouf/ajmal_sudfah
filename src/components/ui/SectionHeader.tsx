"use client";

import RevealOnScroll from "./RevealOnScroll";

interface SectionHeaderProps {
  labelAr: string;
  labelEn: string;
  titleAr: string;
  titleEn: string;
  subtitleAr?: string;
  subtitleEn?: string;
  dark?: boolean;
  centered?: boolean;
}

export default function SectionHeader({
  labelAr,
  labelEn,
  titleAr,
  titleEn,
  subtitleAr,
  subtitleEn,
  dark = false,
  centered = true,
}: SectionHeaderProps) {
  return (
    <RevealOnScroll className={`mb-10 sm:mb-16 md:mb-20 ${centered ? "text-center" : ""}`}>
      <div className="mb-4 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
        <span className="hidden h-px w-8 bg-luxury-gold/60 sm:block sm:w-12" />
        <span
          className={`text-center font-[family-name:var(--font-tajawal)] text-xs tracking-[0.15em] uppercase sm:text-sm sm:tracking-[0.25em] ${
            dark ? "text-luxury-gold" : "text-coffee-brown"
          }`}
        >
          {labelAr}
          <span className="mx-1.5 opacity-40 sm:mx-2">·</span>
          <span className="font-[family-name:var(--font-poppins)] tracking-[0.1em] sm:tracking-[0.2em]">
            {labelEn}
          </span>
        </span>
        <span className="hidden h-px w-8 bg-luxury-gold/60 sm:block sm:w-12" />
      </div>

      <h2
        className={`font-[family-name:var(--font-playfair-display)] text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl ${
          dark ? "text-warm-cream" : "text-coffee-dark"
        }`}
      >
        <span className="block">{titleAr}</span>
        <span
          className={`mt-2 block text-xl font-light italic sm:text-2xl md:text-3xl lg:text-4xl ${
            dark ? "text-luxury-gold/80" : "text-coffee-brown"
          }`}
        >
          {titleEn}
        </span>
      </h2>

      {(subtitleAr || subtitleEn) && (
        <p
          className={`mx-auto mt-4 max-w-2xl px-2 text-sm leading-relaxed sm:mt-6 sm:px-0 sm:text-base md:text-lg ${
            dark ? "text-warm-cream/70" : "text-coffee-brown/80"
          }`}
        >
          {subtitleAr}
          {subtitleAr && subtitleEn && <br className="hidden md:block" />}
          {subtitleEn && (
            <span className="font-[family-name:var(--font-poppins)] font-light">
              {subtitleEn}
            </span>
          )}
        </p>
      )}
    </RevealOnScroll>
  );
}
