"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

const HERO_METADATA_COLOPHON = [
  { key: "Base", value: "India" },
  { key: "Discipline", value: "Software Engineering" },
  { key: "Focus", value: "AI / Full Stack" },
  { key: "Status", value: "Open to opportunities", live: true },
] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const settle = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: false as const,
          animate: { y: [8, 0] },
          transition: {
            duration: 0.5,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="top"
      className="border-b border-[#DEDDD7] bg-[#F7F6F2] pt-12 pb-10 sm:pt-20 sm:pb-14 lg:pt-24 lg:pb-18"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="min-w-0 lg:col-span-9">
            <motion.div
              {...settle(0)}
              className="flex items-center gap-3"
            >
              <span className="h-[1px] w-6 bg-[#191919]/40" aria-hidden="true" />
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#77756F]">
                {PORTFOLIO.hero.eyebrow}
              </p>
            </motion.div>

            <motion.h1
              {...settle(0.05)}
              className="font-display mt-6 text-[2.25rem] font-medium leading-[1.03] tracking-[-0.04em] text-[#191919] sm:text-6xl lg:text-[4.4rem] xl:text-[5rem]"
            >
              <span className="block">{PORTFOLIO.hero.headlineLines[0]}</span>
              <span className="block text-[#191919]/85">
                {PORTFOLIO.hero.headlineLines[1]}
              </span>
            </motion.h1>

            <motion.p
              {...settle(0.1)}
              className="mt-7 max-w-2xl text-base leading-[1.7] text-[#77756F] sm:text-[1.125rem]"
            >
              {PORTFOLIO.hero.intro}
            </motion.p>

            <motion.div
              {...settle(0.14)}
              className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 border border-[#191919] bg-[#191919] px-5 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#F7F6F2] transition-colors duration-200 hover:border-[#A3C66B] hover:bg-[#A3C66B] hover:text-[#191919] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#191919] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F6F2]"
              >
                <span>Explore Selected Work</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#about"
                className="group inline-flex items-center gap-2 border border-[#DEDDD7] bg-transparent px-5 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#191919] transition-colors duration-200 hover:border-[#191919] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#191919]"
              >
                <span>More About Me</span>
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Architectural Monogram Plate */}
          <motion.div
            {...settle(0.12)}
            aria-hidden="true"
            className="hidden lg:col-span-3 lg:flex lg:justify-end"
          >
            <div className="relative flex h-60 w-56 flex-col justify-between border border-[#DEDDD7] bg-[#EFEDE7]/60 p-5">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#77756F]">
                <span>00 / COLOPHON</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#A3C66B]" />
              </div>

              <svg
                viewBox="0 0 160 124"
                className="my-auto h-28 w-full"
                fill="none"
              >
                <line
                  x1="4"
                  y1="62"
                  x2="156"
                  y2="62"
                  stroke="#DEDDD7"
                  strokeWidth="0.9"
                />
                <line
                  x1="80"
                  y1="4"
                  x2="80"
                  y2="120"
                  stroke="#DEDDD7"
                  strokeWidth="0.9"
                />
                <circle
                  cx="80"
                  cy="62"
                  r="44"
                  stroke="#191919"
                  strokeOpacity="0.22"
                  strokeWidth="0.9"
                />
                <circle
                  cx="80"
                  cy="62"
                  r="26"
                  stroke="#191919"
                  strokeOpacity="0.14"
                  strokeDasharray="2.5 3"
                  strokeWidth="0.9"
                />
                <text
                  x="80"
                  y="69"
                  textAnchor="middle"
                  fill="#191919"
                  fontSize="24"
                  fontWeight="500"
                  letterSpacing="-1.2"
                  className="font-display"
                >
                  RS
                </text>
                <circle cx="111" cy="31" r="3" fill="#A3C66B" />
              </svg>

              <div className="flex items-center justify-between border-t border-[#DEDDD7] pt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
                <span>{PORTFOLIO.identity.handle}</span>
                <span>B.TECH IT</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Colophon Metadata Strip */}
        <div className="mt-12 grid grid-cols-2 gap-y-4 border-t border-[#DEDDD7] pt-5 sm:grid-cols-4 lg:mt-16 lg:divide-x lg:divide-[#DEDDD7]">
          {HERO_METADATA_COLOPHON.map((item, idx) => (
            <div
              key={item.key}
              className={`min-w-0 ${idx > 0 ? "lg:pl-6" : ""} ${idx < 3 ? "pr-4" : ""}`}
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756F]">
                {item.key}
              </p>
              <div className="mt-1 flex items-center gap-2 text-xs">
                {"live" in item && item.live ? (
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A3C66B] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A3C66B]" />
                  </span>
                ) : null}
                <span className="font-medium text-[#191919]">{item.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
