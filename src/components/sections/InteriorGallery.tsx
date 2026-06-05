"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { GALLERY_IMAGES } from "@/lib/constants";
import SectionHeader from "../ui/SectionHeader";
import RevealOnScroll from "../ui/RevealOnScroll";

export default function InteriorGallery() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative overflow-hidden bg-rich-black py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <SectionHeader
          labelAr="المعرض"
          labelEn="Gallery"
          titleAr="جولة بصرية فاخرة"
          titleEn="A Visual Journey"
          subtitleAr="اكتشف أجواءنا الساحرة من خلال عدسة الفخامة"
          subtitleEn="Discover our enchanting ambiance through the lens of luxury"
          dark
        />

        <div className="grid auto-rows-[240px] grid-cols-1 gap-3 sm:auto-rows-[220px] sm:grid-cols-2 sm:gap-4 md:auto-rows-[280px] md:grid-cols-3 md:gap-6">
          {GALLERY_IMAGES.map((img, i) => (
            <RevealOnScroll
              key={img.src}
              delay={i * 0.1}
              className={`group relative overflow-hidden rounded-2xl ${img.span}`}
            >
              <motion.button
                onClick={() => setLightbox(img.src)}
                className="relative h-full w-full"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
                data-cursor-hover
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-coffee-dark/0 transition-all duration-500 group-hover:bg-coffee-dark/40" />
                <div className="absolute inset-0 flex items-center justify-center opacity-60 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
                  <div className="rounded-full glass p-4">
                    <ZoomIn className="text-luxury-gold" size={24} />
                  </div>
                </div>
              </motion.button>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-coffee-dark/95 p-4 pt-[env(safe-area-inset-top)] backdrop-blur-xl sm:p-6"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 left-4 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full glass text-warm-cream transition-colors hover:text-luxury-gold sm:top-6 sm:left-6"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="relative h-[70vh] w-full max-w-4xl overflow-hidden rounded-2xl shadow-gold-glow"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox}
                alt="Gallery preview"
                fill
                className="object-contain"
                sizes="90vw"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
