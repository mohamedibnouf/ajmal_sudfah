"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import InstagramIcon from "../ui/InstagramIcon";
import TikTokIcon from "../ui/TikTokIcon";
import { BRANCH_INFO, SITE, SOCIAL } from "@/lib/constants";
import BrandLogo from "../ui/BrandLogo";

export default function Footer() {
  return (
    <footer className="bg-coffee-dark py-12 text-warm-cream/70 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 pb-[env(safe-area-inset-bottom)] sm:px-6 md:px-12">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <BrandLogo size="footer" withFrame />
            <p className="mt-6 text-sm leading-relaxed">
              {SITE.taglineAr}
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-tajawal)] text-sm tracking-widest text-luxury-gold uppercase">
              تواصل معنا
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <MapPin size={16} className="shrink-0 text-luxury-gold" />
                <a
                  href={BRANCH_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-luxury-gold"
                >
                  {BRANCH_INFO.fullAddressAr}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-luxury-gold" />
                <a
                  href={`tel:${BRANCH_INFO.phone.replace(/\s/g, "")}`}
                  dir="ltr"
                  className="transition-colors hover:text-luxury-gold"
                >
                  {BRANCH_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-luxury-gold" />
                {BRANCH_INFO.email}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-[family-name:var(--font-tajawal)] text-sm tracking-widest text-luxury-gold uppercase">
              ساعات العمل
            </h4>
            <ul className="space-y-2 text-sm">
              {BRANCH_INFO.hours.map((h) => (
                <li key={h.dayAr} className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                  <span>{h.dayAr}</span>
                  <span dir="ltr" className="text-luxury-gold/80">{h.time}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2 sm:gap-4">
              <a
                href={SOCIAL.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 px-1 text-sm text-luxury-gold transition-colors hover:text-luxury-gold/80"
              >
                <InstagramIcon size={16} />
                {SOCIAL.instagram.handle}
              </a>
              <a
                href={SOCIAL.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 px-1 text-sm text-luxury-gold transition-colors hover:text-luxury-gold/80"
              >
                <TikTokIcon size={16} />
                {SOCIAL.tiktok.handle}
              </a>
            </div>
          </div>
        </div>

        <div className="section-divider my-10" />

        <p className="text-center text-xs text-warm-cream/40">
          © {new Date().getFullYear()} {SITE.nameAr} | {SITE.nameEn}. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
}
