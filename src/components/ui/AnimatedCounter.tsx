"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, motion } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  decimal?: boolean;
  duration?: number;
}

export default function AnimatedCounter({
  value,
  suffix = "",
  decimal = false,
  duration = 2,
}: AnimatedCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const increment = end / (duration * 60);
    let frame: number;

    const animate = () => {
      start += increment;
      if (start < end) {
        setCount(decimal ? parseFloat(start.toFixed(1)) : Math.floor(start));
        frame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value, duration, decimal]);

  return (
    <motion.span
      ref={ref}
      className="font-[family-name:var(--font-playfair-display)] text-4xl text-luxury-gold sm:text-5xl md:text-6xl lg:text-7xl"
    >
      {decimal ? count.toFixed(1) : count}
      {suffix}
    </motion.span>
  );
}
