"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";
import SectionHeader from "../ui/SectionHeader";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prev = () => {
    setCurrent((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const testimonial = TESTIMONIALS[current];

  return (
    <section className="relative overflow-hidden bg-coffee-dark py-16 sm:py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-luxury-gold/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 md:px-12">
        <SectionHeader
          labelAr="آراء الضيوف"
          labelEn="Testimonials"
          titleAr="كلمات من القلب"
          titleEn="Words From the Heart"
          dark
        />

        <div className="relative mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="rounded-2xl glass p-6 sm:rounded-3xl sm:p-10 md:p-14"
            >
              <Quote className="mb-6 text-luxury-gold/40" size={40} />

              <p className="font-[family-name:var(--font-tajawal)] text-lg leading-relaxed text-warm-cream sm:text-xl md:text-2xl">
                &ldquo;{testimonial.quoteAr}&rdquo;
              </p>
              <p className="mt-4 font-[family-name:var(--font-poppins)] text-base font-light italic text-warm-cream/50">
                &ldquo;{testimonial.quoteEn}&rdquo;
              </p>

              <div className="mt-10 flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-luxury-gold to-coffee-brown" />
                <div>
                  <p className="font-[family-name:var(--font-tajawal)] text-warm-cream">
                    {testimonial.authorAr}
                  </p>
                  <p className="text-sm text-luxury-gold/70">
                    {testimonial.roleAr}
                    <span className="mx-2 opacity-40">·</span>
                    <span className="font-[family-name:var(--font-poppins)] font-light">
                      {testimonial.authorEn}
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              onClick={prev}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full glass text-warm-cream transition-colors hover:text-luxury-gold"
              aria-label="Previous testimonial"
            >
              <ChevronRight size={20} />
            </button>

            <div className="flex gap-1">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center"
                  aria-label={`Go to testimonial ${i + 1}`}
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      i === current
                        ? "h-2 w-8 bg-luxury-gold"
                        : "h-2 w-2 bg-warm-cream/30"
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={next}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full glass text-warm-cream transition-colors hover:text-luxury-gold"
              aria-label="Next testimonial"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
