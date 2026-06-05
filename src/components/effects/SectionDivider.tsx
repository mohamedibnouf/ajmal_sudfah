"use client";

import RevealOnScroll from "../ui/RevealOnScroll";

interface SectionDividerProps {
  className?: string;
}

export default function SectionDivider({ className = "" }: SectionDividerProps) {
  return (
    <RevealOnScroll className={`px-4 sm:px-6 md:px-12 ${className}`}>
      <div className="section-divider" />
    </RevealOnScroll>
  );
}
