"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FEATURED_ITEMS } from "@/lib/constants";
import SectionHeader from "../ui/SectionHeader";
import RevealOnScroll from "../ui/RevealOnScroll";

export default function FeaturedMenu() {
  return (
    <section id="menu" className="relative overflow-hidden py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <SectionHeader
          labelAr="قائمة التميز"
          labelEn="Signature Selection"
          titleAr="مشروبات وحلويات مميزة"
          titleEn="Featured Drinks & Desserts"
          subtitleAr="تحف فنية من المذاق والجمال، كل قطعة تُحضَّر بعناية فائقة"
          subtitleEn="Edible artistry crafted with meticulous care"
        />

        <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:auto-rows-[200px] sm:grid-cols-2 md:auto-rows-[240px] md:grid-cols-4 md:gap-6">
          {FEATURED_ITEMS.map((item, i) => (
            <RevealOnScroll
              key={item.titleEn}
              delay={i * 0.08}
              className={`${item.span} group relative overflow-hidden rounded-2xl`}
            >
              <motion.div
                className="relative h-full w-full"
                whileHover="hover"
              >
                <motion.div
                  className="absolute inset-0"
                  variants={{
                    hover: { scale: 1.08 },
                  }}
                  transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                >
                  <Image
                    src={item.image}
                    alt={item.titleEn}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                  />
                </motion.div>

                <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/80 via-coffee-dark/20 to-transparent transition-opacity duration-500 group-hover:from-coffee-dark/90" />

                <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5 md:p-6">
                  <span className="mb-2 inline-block w-fit rounded-full glass px-3 py-1 font-[family-name:var(--font-tajawal)] text-xs text-luxury-gold">
                    {item.categoryAr}
                  </span>
                  <h3 className="font-[family-name:var(--font-tajawal)] text-base text-warm-cream sm:text-lg md:text-xl">
                    {item.titleAr}
                  </h3>
                  <p className="font-[family-name:var(--font-playfair-display)] text-sm italic text-warm-cream/60">
                    {item.titleEn}
                  </p>
                </div>

                <div className="pointer-events-none absolute inset-0 rounded-2xl border border-luxury-gold/0 transition-all duration-500 group-hover:border-luxury-gold/30 group-hover:shadow-gold-glow" />
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
