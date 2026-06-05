"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32 md:py-40">
      <div className="absolute inset-0">
        <Image
          src="/images/lounge-bar.png"
          alt="Luxury lounge atmosphere"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark via-coffee-dark/80 to-coffee-dark/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold/10 via-transparent to-luxury-gold/10" />
      </div>

      {/* Golden light effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-luxury-gold/30 to-transparent"
            style={{
              top: `${20 + i * 15}%`,
              left: 0,
              right: 0,
            }}
            animate={{ opacity: [0.2, 0.6, 0.2] }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <span className="mb-6 inline-block h-px w-20 bg-luxury-gold" />

          <h2 className="font-[family-name:var(--font-tajawal)] text-2xl leading-relaxed text-warm-cream sm:text-3xl md:text-5xl lg:text-6xl">
            صُنعت أجمل صدفة لتكون أكثر من مجرد مقهى
          </h2>
          <p className="mt-4 font-[family-name:var(--font-playfair-display)] text-lg italic text-luxury-gold sm:mt-6 sm:text-xl md:text-2xl lg:text-3xl">
            Designed to be more than a café
          </p>

          <motion.a
            href="#location"
            data-cursor-hover
            className="btn-luxury mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full bg-luxury-gold px-10 py-4 font-[family-name:var(--font-tajawal)] text-base text-coffee-dark transition-all hover:shadow-gold-glow sm:mt-12 sm:px-12 sm:py-5 sm:text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            زورنا اليوم
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
