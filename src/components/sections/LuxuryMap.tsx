"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { BRANCH_INFO } from "@/lib/constants";

export default function LuxuryMap() {
  return (
    <div className="group relative h-[360px] overflow-hidden rounded-2xl shadow-luxury-lg sm:h-[420px] lg:h-full lg:min-h-[520px] lg:rounded-3xl">
      <div className="pointer-events-none absolute inset-0 z-20 rounded-2xl ring-1 ring-luxury-gold/30 ring-inset lg:rounded-3xl" />
      <div className="pointer-events-none absolute top-3 right-3 z-20 hidden h-6 w-6 border-t-2 border-r-2 border-luxury-gold/50 sm:block sm:top-4 sm:right-4 sm:h-8 sm:w-8" />
      <div className="pointer-events-none absolute bottom-3 left-3 z-20 hidden h-6 w-6 border-b-2 border-l-2 border-luxury-gold/50 sm:block sm:bottom-4 sm:left-4 sm:h-8 sm:w-8" />

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-coffee-dark/50 via-transparent to-coffee-dark/20" />

      <div className="absolute inset-0 overflow-hidden rounded-2xl lg:rounded-3xl">
        <iframe
          title="موقع كافيه ولاونج أجمل صدفة على خرائط جوجل"
          src={BRANCH_INFO.mapsEmbedUrl}
          className="h-full w-full border-0"
          style={{ filter: "saturate(0.85) contrast(1.05) brightness(0.92)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="absolute right-3 bottom-3 left-3 z-30 sm:right-4 sm:bottom-4 sm:left-4 md:right-6 md:bottom-6 md:left-6"
      >
        <div className="glass-dark max-h-[50vh] overflow-y-auto rounded-xl p-4 shadow-luxury-lg backdrop-blur-xl sm:rounded-2xl sm:p-5 md:max-h-none md:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="relative shrink-0">
                <div className="relative h-12 w-12 overflow-hidden rounded-lg ring-2 ring-luxury-gold/40 sm:h-14 sm:w-14 sm:rounded-xl">
                  <Image
                    src="/images/exterior.png"
                    alt={BRANCH_INFO.nameAr}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 rounded-full bg-luxury-gold p-1">
                  <MapPin size={10} className="text-coffee-dark sm:hidden" />
                  <MapPin size={12} className="hidden text-coffee-dark sm:block" />
                </div>
              </div>

              <div className="min-w-0">
                <p className="font-[family-name:var(--font-tajawal)] text-sm font-medium text-warm-cream sm:text-base md:text-lg">
                  {BRANCH_INFO.nameAr}
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-poppins)] text-xs text-luxury-gold/80">
                  {BRANCH_INFO.nameEn}
                </p>
                <p className="mt-1.5 line-clamp-2 font-[family-name:var(--font-tajawal)] text-xs text-warm-cream/70 sm:mt-2 sm:text-sm">
                  {BRANCH_INFO.fullAddressAr}
                </p>
              </div>
            </div>

            <a
              href={BRANCH_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="btn-luxury flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-luxury-gold px-5 py-3 font-[family-name:var(--font-tajawal)] text-sm text-coffee-dark transition-all hover:shadow-gold-glow sm:w-auto sm:px-6"
            >
              <Navigation size={16} />
              احصل على الاتجاهات
              <ExternalLink size={14} className="opacity-60" />
            </a>
          </div>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute top-1/3 left-1/2 z-20 hidden -translate-x-1/2 md:block">
        <motion.div
          animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="absolute -inset-4 rounded-full bg-luxury-gold/30"
        />
        <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-luxury-gold shadow-gold-glow">
          <MapPin size={20} className="text-coffee-dark" fill="currentColor" />
        </div>
      </div>
    </div>
  );
}
