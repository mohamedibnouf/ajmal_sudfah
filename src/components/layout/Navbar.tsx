"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import BrandLogo from "../ui/BrandLogo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 1.2, ease: [0.23, 1, 0.32, 1] }}
        className={`fixed top-0 right-0 left-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500 ${
          scrolled ? "glass-dark py-2 shadow-luxury sm:py-3" : "bg-transparent py-4 sm:py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 md:px-12">
          <a href="#" className="group" data-cursor-hover>
            <BrandLogo size="nav" withFrame />
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor-hover
                className="group relative font-[family-name:var(--font-tajawal)] text-sm text-warm-cream/80 transition-colors hover:text-luxury-gold"
              >
                {link.labelAr}
                <span className="absolute -bottom-1 right-0 h-px w-0 bg-luxury-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            <a
              href="#location"
              data-cursor-hover
              className="btn-luxury rounded-full border border-luxury-gold/40 px-6 py-2.5 font-[family-name:var(--font-tajawal)] text-sm text-luxury-gold transition-all hover:border-luxury-gold hover:bg-luxury-gold/10"
            >
              زورنا اليوم
            </a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center text-warm-cream lg:hidden"
            aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-2 glass-dark px-6 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] lg:hidden"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex min-h-[48px] w-full max-w-xs items-center justify-center rounded-xl font-[family-name:var(--font-tajawal)] text-xl text-warm-cream transition-colors active:bg-luxury-gold/10"
              >
                {link.labelAr}
              </motion.a>
            ))}
            <motion.a
              href="#location"
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.08 }}
              className="btn-luxury mt-4 flex min-h-[48px] w-full max-w-xs items-center justify-center rounded-full bg-luxury-gold px-8 py-3 font-[family-name:var(--font-tajawal)] text-coffee-dark"
            >
              زورنا اليوم
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
