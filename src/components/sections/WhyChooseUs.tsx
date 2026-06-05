"use client";

import { STATS } from "@/lib/constants";
import SectionHeader from "../ui/SectionHeader";
import AnimatedCounter from "../ui/AnimatedCounter";
import RevealOnScroll from "../ui/RevealOnScroll";

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-luxury-gold/5 blur-[100px] md:h-[600px] md:w-[600px] md:blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <SectionHeader
          labelAr="لماذا نحن"
          labelEn="Why Choose Us"
          titleAr="أرقام تتحدث عن نفسها"
          titleEn="Numbers That Speak"
          subtitleAr="ثقة آلاف الضيوف هي أكبر شهادة على تميزنا"
          subtitleEn="The trust of thousands is our greatest testament"
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <RevealOnScroll key={stat.labelEn} delay={i * 0.15}>
              <div className="group rounded-2xl glass-light p-6 text-center transition-all duration-500 hover:shadow-gold-glow sm:p-8">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  decimal={stat.decimal}
                />
                <p className="mt-4 font-[family-name:var(--font-tajawal)] text-lg text-coffee-dark">
                  {stat.labelAr}
                </p>
                <p className="mt-1 font-[family-name:var(--font-poppins)] text-sm font-light text-coffee-brown/60">
                  {stat.labelEn}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
