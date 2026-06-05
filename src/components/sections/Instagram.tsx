"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import InstagramIcon from "../ui/InstagramIcon";
import TikTokIcon from "../ui/TikTokIcon";
import { INSTAGRAM_POSTS, SOCIAL } from "@/lib/constants";
import SectionHeader from "../ui/SectionHeader";
import RevealOnScroll from "../ui/RevealOnScroll";

export default function Instagram() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <SectionHeader
          labelAr="تابعنا"
          labelEn="Follow Us"
          titleAr="لحظات أجمل صدفة"
          titleEn="Moments at Ajmal Sudfah"
          subtitleAr="تابعونا على انستغرام وتيك توك واكتشفوا أحدث لحظاتنا"
          subtitleEn="Follow us on Instagram and TikTok for our latest moments"
        />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {INSTAGRAM_POSTS.map((src, i) => (
            <RevealOnScroll key={src} delay={i * 0.08}>
              <motion.a
                href={SOCIAL.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                data-cursor-hover
              >
                <Image
                  src={src}
                  alt={`Instagram post ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-coffee-dark/0 transition-all duration-500 group-hover:bg-coffee-dark/50">
                  <InstagramIcon
                    className="scale-0 text-luxury-gold transition-transform duration-500 group-hover:scale-100"
                    size={32}
                  />
                </div>
              </motion.a>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-12 sm:flex-row sm:items-center sm:gap-4">
          <a
            href={SOCIAL.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="btn-luxury flex min-h-[48px] items-center justify-center gap-3 rounded-full border border-luxury-gold/40 px-8 py-3.5 font-[family-name:var(--font-tajawal)] text-coffee-dark transition-all hover:border-luxury-gold hover:shadow-gold-glow sm:inline-flex sm:py-4"
          >
            <InstagramIcon size={20} className="text-luxury-gold" />
            {SOCIAL.instagram.handle}
          </a>
          <a
            href={SOCIAL.tiktok.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="btn-luxury flex min-h-[48px] items-center justify-center gap-3 rounded-full bg-coffee-dark px-8 py-3.5 font-[family-name:var(--font-tajawal)] text-warm-cream transition-all hover:shadow-gold-glow sm:inline-flex sm:py-4"
          >
            <TikTokIcon size={20} className="text-luxury-gold" />
            {SOCIAL.tiktok.handle}
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
