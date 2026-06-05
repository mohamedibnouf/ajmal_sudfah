"use client";

import { motion } from "framer-motion";
import { seeded } from "@/lib/seeded";

const beans = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: seeded(i, 1) * 100,
  delay: seeded(i, 2) * 5,
  duration: 8 + seeded(i, 3) * 6,
  size: 4 + seeded(i, 4) * 6,
  opacity: 0.1 + seeded(i, 5) * 0.2,
}));

export default function FloatingBeans() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {beans.map((bean) => (
        <motion.div
          key={bean.id}
          className="absolute rounded-full bg-coffee-dark"
          style={{
            left: `${bean.x}%`,
            width: bean.size,
            height: bean.size * 1.4,
            opacity: bean.opacity,
            borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
          }}
          animate={{
            y: ["100vh", "-10vh"],
            x: [0, Math.sin(bean.id) * 50, 0],
            rotate: [0, 360],
          }}
          transition={{
            y: {
              duration: bean.duration,
              repeat: Infinity,
              delay: bean.delay,
              ease: "linear",
            },
            x: {
              duration: bean.duration / 2,
              repeat: Infinity,
              ease: "easeInOut",
            },
            rotate: {
              duration: bean.duration,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        />
      ))}
    </div>
  );
}
