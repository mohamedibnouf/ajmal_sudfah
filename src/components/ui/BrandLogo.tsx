"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type BrandLogoProps = {
  size?: "hero" | "loading" | "nav" | "footer";
  className?: string;
  animated?: boolean;
  withFrame?: boolean;
  priority?: boolean;
};

const circleSizes = {
  hero: "h-28 w-28 md:h-36 md:w-36",
  loading: "h-32 w-32 md:h-40 md:w-40",
  nav: "h-10 w-10 md:h-11 md:w-11",
  footer: "h-20 w-20 sm:h-24 sm:w-24",
};

export default function BrandLogo({
  size = "nav",
  className = "",
  animated = false,
  withFrame = false,
  priority = false,
}: BrandLogoProps) {
  const content = (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full ${
        withFrame ? "shadow-luxury-lg ring-1 ring-luxury-gold/20" : ""
      } ${circleSizes[size]} ${className}`}
    >
      <Image
        src="/images/logo.png"
        alt="شعار أجمل صدفة | Ajmal Sudfah Logo"
        fill
        priority={priority}
        className="object-cover object-center"
        sizes={
          size === "hero"
            ? "(max-width: 768px) 112px, 144px"
            : size === "loading"
              ? "(max-width: 768px) 128px, 160px"
              : size === "footer"
                ? "112px"
                : "44px"
        }
      />
    </div>
  );

  if (!animated) return content;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
    >
      {content}
    </motion.div>
  );
}
