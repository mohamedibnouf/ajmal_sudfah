"use client";

import { motion } from "framer-motion";
import {
  Coffee,
  Cake,
  Leaf,
  Music,
  Sparkles,
  Briefcase,
  LucideIcon,
} from "lucide-react";
import { EXPERIENCE_CARDS } from "@/lib/constants";
import SectionHeader from "../ui/SectionHeader";
import RevealOnScroll from "../ui/RevealOnScroll";

const iconMap: Record<string, LucideIcon> = {
  coffee: Coffee,
  cake: Cake,
  leaf: Leaf,
  music: Music,
  sparkles: Sparkles,
  briefcase: Briefcase,
};

export default function SignatureExperience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-coffee-dark py-16 sm:py-24 md:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-luxury-gold/5 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-coffee-brown/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <SectionHeader
          labelAr="التجربة"
          labelEn="Experience"
          titleAr="تجربة لا مثيل لها"
          titleEn="An Unmatched Experience"
          subtitleAr="كل تفصيلة مصممة لتمنحك شعوراً بالفخامة والراحة"
          subtitleEn="Every detail designed to envelop you in luxury and comfort"
          dark
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERIENCE_CARDS.map((card, i) => {
            const Icon = iconMap[card.icon];
            return (
              <RevealOnScroll key={card.titleEn} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                  className="group relative overflow-hidden rounded-2xl glass p-6 transition-all duration-500 hover:shadow-gold-glow sm:p-8"
                  data-cursor-hover
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/0 to-luxury-gold/0 transition-all duration-500 group-hover:from-luxury-gold/5 group-hover:to-luxury-gold/10" />

                  <div className="relative">
                    <div className="mb-6 inline-flex rounded-xl bg-luxury-gold/10 p-4 transition-all duration-500 group-hover:bg-luxury-gold/20 group-hover:shadow-gold-glow">
                      <Icon className="text-luxury-gold" size={28} />
                    </div>

                    <h3 className="font-[family-name:var(--font-tajawal)] text-xl text-warm-cream">
                      {card.titleAr}
                    </h3>
                    <p className="mt-1 font-[family-name:var(--font-poppins)] text-sm font-light text-luxury-gold/70">
                      {card.titleEn}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-warm-cream/60">
                      {card.descAr}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-poppins)] text-xs font-light text-warm-cream/40">
                      {card.descEn}
                    </p>
                  </div>
                </motion.div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
