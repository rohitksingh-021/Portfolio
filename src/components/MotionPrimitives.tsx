"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ y: [y, 0] }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  label: string;
  heading: string | readonly string[];
  supporting?: string;
  className?: string;
}

export function SectionHeader({
  label,
  heading,
  supporting,
  className = "",
}: SectionHeaderProps) {
  const lines = Array.isArray(heading) ? heading : [heading];

  return (
    <Reveal className={`mb-10 min-w-0 md:mb-14 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="h-[1px] w-5 bg-[#191919]/35" aria-hidden="true" />
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#77756F]">
          {label}
        </p>
      </div>
      <h2 className="font-display mt-3.5 text-3xl font-medium tracking-[-0.032em] text-[#191919] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.06]">
        {lines.map((line, idx) => (
          <span key={idx} className="block">
            {line}
          </span>
        ))}
      </h2>
      {supporting ? (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-[#77756F]">
          {supporting}
        </p>
      ) : null}
    </Reveal>
  );
}
