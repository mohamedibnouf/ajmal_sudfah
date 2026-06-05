"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";
import { SITE } from "@/lib/constants";
import { seeded } from "@/lib/seeded";
import BrandLogo from "../ui/BrandLogo";
import FloatingBeans from "../effects/FloatingBeans";

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: seeded(i, 10) * 100,
  top: seeded(i, 11) * 100,
  duration: 4 + seeded(i, 12) * 4,
  delay: seeded(i, 13) * 3,
}));

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="hero" className="relative min-h-[100dvh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <div className="relative h-full w-full animate-ken-burns">
          <Image
            src="/images/hero-exterior.png"
            alt="واجهة مقهى أجمل صدفة ليلاً"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-coffee-dark/60 via-coffee-dark/40 to-coffee-dark/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-coffee-dark/35 via-transparent to-coffee-dark/35" />

      {/* Light rays */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="light-ray absolute top-0 h-full w-32 bg-gradient-to-b from-luxury-gold/10 via-luxury-gold/5 to-transparent"
            style={{
              left: `${20 + i * 30}%`,
              animationDelay: `${i * 2}s`,
            }}
          />
        ))}
      </div>

      <FloatingBeans />

      {/* Floating particles */}
      <div className="pointer-events-none absolute inset-0">
        {PARTICLES.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute h-1 w-1 rounded-full bg-luxury-gold/40"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-center px-4 pb-20 pt-24 text-center sm:px-6 sm:pb-16 sm:pt-28"
      >
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="mb-6 flex justify-center">
            <BrandLogo size="hero" withFrame animated priority />
          </div>

          <h1 className="font-[family-name:var(--font-tajawal)] text-3xl leading-tight font-light text-warm-cream sm:text-4xl md:text-6xl lg:text-7xl">
            {SITE.nameAr}
          </h1>
          <p className="mt-3 font-[family-name:var(--font-playfair-display)] text-lg italic text-luxury-gold sm:text-xl md:text-2xl lg:text-3xl">
            {SITE.nameEn}
          </p>

          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 1.9 }}
            className="my-6 inline-block h-px w-16 bg-luxury-gold"
          />

          <p className="mx-auto max-w-xl px-2 font-[family-name:var(--font-tajawal)] text-base leading-relaxed text-warm-cream/80 sm:text-lg md:text-xl">
            {SITE.taglineAr}
          </p>
          <p className="mx-auto mt-2 max-w-xl font-[family-name:var(--font-poppins)] text-sm font-light text-warm-cream/50 md:text-base">
            {SITE.taglineEn}
          </p>

          <div className="mt-8 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:mt-12 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#about"
              data-cursor-hover
              className="btn-luxury flex min-h-[48px] items-center justify-center rounded-full bg-luxury-gold px-8 py-3.5 font-[family-name:var(--font-tajawal)] text-coffee-dark transition-all hover:shadow-gold-glow sm:px-10 sm:py-4"
            >
              استكشف المكان
            </a>
            <a
              href="#gallery"
              data-cursor-hover
              className="btn-luxury flex min-h-[48px] items-center justify-center rounded-full border border-warm-cream/30 px-8 py-3.5 font-[family-name:var(--font-tajawal)] text-warm-cream transition-all hover:border-luxury-gold hover:text-luxury-gold sm:px-10 sm:py-4"
            >
              شاهد الأجواء
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-6 pb-[env(safe-area-inset-bottom)]"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="text-luxury-gold/60" size={28} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
