"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { PORTFOLIO } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#DEDDD7] bg-[#F7F6F2]/94 backdrop-blur-sm">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-6 md:px-10 lg:px-14"
      >
        {/* Left: Monogram & Name */}
        <a
          href="#top"
          className="group inline-flex min-w-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#191919]"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#191919] bg-[#191919] font-display text-[11px] font-semibold tracking-tight text-[#F7F6F2] transition-colors duration-200 group-hover:border-[#A3C66B] group-hover:bg-[#A3C66B] group-hover:text-[#191919]">
            {PORTFOLIO.identity.shortName}
          </span>
          <span className="truncate font-display text-[11px] font-medium uppercase tracking-[0.16em] text-[#191919] sm:text-xs">
            {PORTFOLIO.identity.name}
          </span>
        </a>

        {/* Right: Desktop Links & Availability */}
        <div className="hidden shrink-0 items-center gap-5 md:flex lg:gap-7">
          <ul className="flex items-center gap-5 lg:gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#77756F] transition-colors duration-200 hover:text-[#191919] focus-visible:outline-none focus-visible:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div
            className="flex items-center gap-2 border-l border-[#DEDDD7] pl-5 text-xs text-[#77756F] lg:pl-6"
            title={PORTFOLIO.identity.availabilityLabel}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3C66B] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A3C66B]" />
            </span>
            <span className="hidden whitespace-nowrap tracking-tight text-[#191919] lg:inline">
              {PORTFOLIO.identity.availabilityLabel}
            </span>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#191919]/25 bg-[#EFEDE7]/55 text-[#191919] transition-colors hover:border-[#191919] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Subtle Scroll Progress Hairline */}
      {!prefersReducedMotion ? (
        <motion.div
          aria-hidden="true"
          className="h-[1.5px] w-full origin-left bg-[#A3C66B]"
          style={{ scaleX }}
        />
      ) : null}

      {/* Expandable Mobile Menu */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#DEDDD7] bg-[#F7F6F2] md:hidden"
          >
            <div className="mx-auto flex max-w-[1280px] flex-col gap-1 px-5 py-4 sm:px-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-[#DEDDD7]/70 py-3 font-display text-base font-medium text-[#191919] transition-colors hover:text-[#77756F]"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#77756F]">↗</span>
                </a>
              ))}
              <div className="flex items-center gap-2.5 pt-3 text-xs text-[#77756F]">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3C66B] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A3C66B]" />
                </span>
                <span className="text-[#191919]">
                  {PORTFOLIO.identity.availabilityLabel}
                </span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
