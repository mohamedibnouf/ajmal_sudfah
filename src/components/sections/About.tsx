"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import RevealOnScroll from "../ui/RevealOnScroll";

const TIMELINE = [
  {
    year: "2020",
    titleAr: "البداية",
    titleEn: "The Beginning",
    descAr: "ولدت أجمل صدفة من شغف بتحويل كل لقاء إلى لحظة استثنائية",
    descEn: "Born from a passion to transform every encounter into an exceptional moment",
  },
  {
    year: "2022",
    titleAr: "التوسع",
    titleEn: "Expansion",
    descAr: "أصبحنا وجهة مفضلة لعشاق القهوة الفاخرة والأجواء الراقية",
    descEn: "Became a preferred destination for luxury coffee and refined ambiance",
  },
  {
    year: "2024",
    titleAr: "التميز",
    titleEn: "Excellence",
    descAr: "حصدنا تقييمات استثنائية وأصبحنا رمزاً للضيافة السعودية الفاخرة",
    descEn: "Earned exceptional ratings, becoming a symbol of Saudi luxury hospitality",
  },
  {
    year: "2026",
    titleAr: "المستقبل",
    titleEn: "The Future",
    descAr: "نستمر في ابتكار تجارب لا تُنسى تليق بأجمل اللحظات",
    descEn: "Continuing to craft unforgettable experiences worthy of life's finest moments",
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <SectionHeader
          labelAr="قصتنا"
          labelEn="Our Story"
          titleAr="حيث تولد الذكريات"
          titleEn="Where Memories Are Born"
          subtitleAr="في أجمل صدفة، نؤمن أن كل فنجان قهوة يحمل قصة، وكل لحظة تستحق أن تُحتفى بها"
          subtitleEn="At Ajmal Sudfah, we believe every cup tells a story, and every moment deserves to be celebrated"
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Image collage */}
          <RevealOnScroll direction="right" className="relative pb-16 sm:pb-20 md:pb-0">
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
              <div className="relative col-span-1 aspect-[3/4] overflow-hidden rounded-2xl shadow-luxury-lg">
                <Image
                  src="/images/coffee-beans.png"
                  alt="Premium coffee beans"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div className="relative col-span-1 mt-6 aspect-[3/4] overflow-hidden rounded-2xl shadow-luxury-lg sm:mt-12">
                <Image
                  src="/images/exterior.png"
                  alt="Ajmal Sudfah exterior"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <motion.div
                className="absolute -bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-2xl p-1 shadow-gold-glow"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="relative h-28 w-40 overflow-hidden rounded-xl sm:h-32 sm:w-48 md:h-40 md:w-56">
                  <Image
                    src="/images/dessert-display.png"
                    alt="Artisan desserts"
                    fill
                    className="object-cover"
                    sizes="200px"
                  />
                </div>
              </motion.div>
            </div>
          </RevealOnScroll>

          {/* Timeline */}
          <div className="space-y-0">
            {TIMELINE.map((item, i) => (
              <RevealOnScroll key={item.year} delay={i * 0.15}>
                <div className="group relative flex gap-6 border-r border-luxury-gold/20 pr-8 pb-12 last:pb-0">
                  <div className="absolute -right-[5px] top-0 h-2.5 w-2.5 rounded-full bg-luxury-gold transition-all group-hover:shadow-gold-glow group-hover:scale-150" />
                  <div>
                    <span className="font-[family-name:var(--font-playfair-display)] text-2xl text-luxury-gold">
                      {item.year}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-tajawal)] text-xl text-coffee-dark">
                      {item.titleAr}
                      <span className="mr-2 font-[family-name:var(--font-poppins)] text-sm font-light text-coffee-brown">
                        — {item.titleEn}
                      </span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-coffee-brown/80">
                      {item.descAr}
                    </p>
                    <p className="mt-1 font-[family-name:var(--font-poppins)] text-xs font-light text-coffee-brown/50">
                      {item.descEn}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
