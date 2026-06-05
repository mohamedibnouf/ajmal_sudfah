"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 right-0 left-0 z-[100] h-[2px] origin-right bg-gradient-to-l from-luxury-gold via-luxury-gold/80 to-transparent"
      style={{ scaleX }}
    />
  );
}
