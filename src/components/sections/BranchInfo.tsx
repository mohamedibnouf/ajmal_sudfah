"use client";

import { MapPin, Clock, Phone, Mail } from "lucide-react";
import InstagramIcon from "../ui/InstagramIcon";
import TikTokIcon from "../ui/TikTokIcon";
import { BRANCH_INFO, SOCIAL } from "@/lib/constants";
import SectionHeader from "../ui/SectionHeader";
import RevealOnScroll from "../ui/RevealOnScroll";
import LuxuryMap from "./LuxuryMap";

export default function BranchInfo() {
  return (
    <section id="location" className="relative overflow-hidden py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12">
        <SectionHeader
          labelAr="الموقع"
          labelEn="Location"
          titleAr="زورونا اليوم"
          titleEn="Visit Us Today"
          subtitleAr="نحن في انتظاركم لنرحب بكم في عالم أجمل صدفة"
          subtitleEn="We await your arrival in the world of Ajmal Sudfah"
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <RevealOnScroll direction="right">
            <LuxuryMap />
          </RevealOnScroll>

          <RevealOnScroll direction="left" delay={0.2}>
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl glass-light p-6 shadow-luxury transition-all duration-500 hover:shadow-gold-glow sm:p-8">
                <div className="mb-6 flex items-center gap-3">
                  <Clock className="text-luxury-gold" size={22} />
                  <h3 className="font-[family-name:var(--font-tajawal)] text-xl text-coffee-dark">
                    ساعات العمل
                  </h3>
                </div>
                <div className="space-y-4">
                  {BRANCH_INFO.hours.map((h) => (
                    <div
                      key={h.dayAr}
                      className="flex items-center justify-between border-b border-coffee-dark/5 pb-3 last:border-0"
                    >
                      <div>
                        <p className="font-[family-name:var(--font-tajawal)] text-coffee-dark">
                          {h.dayAr}
                        </p>
                        <p className="font-[family-name:var(--font-poppins)] text-xs text-coffee-brown/50">
                          {h.dayEn}
                        </p>
                      </div>
                      <span
                        dir="ltr"
                        className="font-[family-name:var(--font-poppins)] text-sm text-luxury-gold"
                      >
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Phone,
                    label: "الهاتف",
                    value: BRANCH_INFO.phone,
                    dir: "ltr" as const,
                    href: `tel:${BRANCH_INFO.phone.replace(/\s/g, "")}`,
                  },
                  { icon: Mail, label: "البريد", value: BRANCH_INFO.email, dir: "ltr" as const },
                  {
                    icon: InstagramIcon,
                    label: "انستغرام",
                    value: SOCIAL.instagram.handle,
                    dir: "ltr" as const,
                    href: SOCIAL.instagram.url,
                  },
                  {
                    icon: TikTokIcon,
                    label: "تيك توك",
                    value: SOCIAL.tiktok.handle,
                    dir: "ltr" as const,
                    href: SOCIAL.tiktok.url,
                  },
                  {
                    icon: MapPin,
                    label: "العنوان",
                    value: BRANCH_INFO.addressAr,
                    sub: BRANCH_INFO.districtAr,
                    dir: "rtl" as const,
                    href: BRANCH_INFO.mapsUrl,
                    wide: true,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-2xl glass-light p-5 transition-all duration-500 hover:shadow-luxury-lg sm:p-6 ${"wide" in item && item.wide ? "sm:col-span-2" : ""}`}
                    data-cursor-hover
                  >
                    <item.icon className="mb-3 text-luxury-gold" size={20} />
                    <p className="font-[family-name:var(--font-tajawal)] text-xs text-coffee-brown/60">
                      {item.label}
                    </p>
                    {"href" in item && item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        dir={item.dir}
                        className="mt-1 block font-[family-name:var(--font-poppins)] text-sm text-coffee-dark transition-colors hover:text-luxury-gold"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p
                        dir={item.dir}
                        className="mt-1 font-[family-name:var(--font-poppins)] text-sm text-coffee-dark"
                      >
                        {item.value}
                      </p>
                    )}
                    {"sub" in item && item.sub && (
                      <p className="mt-1 font-[family-name:var(--font-tajawal)] text-xs text-coffee-brown/50">
                        {item.sub}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
