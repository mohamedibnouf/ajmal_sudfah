"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import BrandLogo from "../ui/BrandLogo";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 600);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-coffee-dark"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            <BrandLogo size="loading" withFrame animated priority />
          </motion.div>

          <div className="absolute bottom-20 w-48">
            <div className="h-px w-full overflow-hidden bg-luxury-gold/20">
              <motion.div
                className="h-full bg-luxury-gold"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <p className="mt-3 text-center font-[family-name:var(--font-poppins)] text-xs tracking-widest text-luxury-gold/60">
              {Math.min(Math.floor(progress), 100)}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
