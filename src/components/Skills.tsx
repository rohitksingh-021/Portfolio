"use client";

import { useState } from "react";
import { PORTFOLIO } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Skills() {
  const [activeIndex, setActiveIndex] = useState<string>("all");

  const visibleCategories =
    activeIndex === "all"
      ? PORTFOLIO.skills
      : PORTFOLIO.skills.filter((cat) => cat.index === activeIndex);

  return (
    <section
      id="skills"
      className="scroll-mt-16 border-b border-[#DEDDD7] bg-[#F7F6F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            label="04 / WHAT I WORK WITH"
            heading="Tools behind the ideas."
            className="mb-0"
          />

          {/* Minimal Interactive Explorer */}
          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Filter technologies by category"
              className="flex flex-wrap gap-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeIndex === "all"}
                onClick={() => setActiveIndex("all")}
                className={`border px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                  activeIndex === "all"
                    ? "border-[#191919] bg-[#191919] text-[#F7F6F2]"
                    : "border-[#DEDDD7] text-[#77756F] hover:border-[#191919] hover:text-[#191919]"
                }`}
              >
                All
              </button>
              {PORTFOLIO.skills.map((category) => (
                <button
                  key={category.index}
                  type="button"
                  role="tab"
                  aria-selected={activeIndex === category.index}
                  onClick={() => setActiveIndex(category.index)}
                  className={`border px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] tabular-nums transition-colors ${
                    activeIndex === category.index
                      ? "border-[#191919] bg-[#191919] text-[#F7F6F2]"
                      : "border-[#DEDDD7] text-[#77756F] hover:border-[#191919] hover:text-[#191919]"
                  }`}
                >
                  {category.index}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 border-t border-[#DEDDD7] md:mt-14">
          {visibleCategories.map((category, idx) => (
            <Reveal
              key={category.index}
              delay={idx * 0.04}
              className="grid grid-cols-1 gap-4 border-b border-[#DEDDD7] py-6 md:grid-cols-12 md:items-baseline md:py-7"
            >
              <div className="flex items-baseline gap-4 md:col-span-4">
                <span className="text-xs font-medium tabular-nums text-[#77756F]">
                  {category.index}.
                </span>
                <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-[#191919]">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 md:col-span-8">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="border border-[#DEDDD7] bg-[#EFEDE7]/50 px-3 py-1 text-xs text-[#191919] transition-colors hover:border-[#A3C66B] hover:bg-[#A3C66B]/15"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
