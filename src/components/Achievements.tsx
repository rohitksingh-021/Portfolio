import { PORTFOLIO } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-16 border-b border-[#DEDDD7] bg-[#F7F6F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-14">
        <SectionHeader label="05 / RECOGNITION" heading="A few milestones." />

        <div className="border-t border-[#DEDDD7]">
          {PORTFOLIO.achievements.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.05}
              className="group grid grid-cols-1 gap-4 border-b border-[#DEDDD7] py-7 transition-colors hover:bg-[#EFEDE7]/45 md:grid-cols-12 md:items-center md:px-3"
            >
              <div className="flex items-center gap-4 md:col-span-3">
                <span className="text-xs tabular-nums text-[#77756F]">
                  0{idx + 1}
                </span>
                {item.emphasis ? (
                  <span className="border border-[#DEDDD7] bg-[#EFEDE7] px-2.5 py-0.5 font-display text-[11px] font-medium uppercase tracking-[0.14em] text-[#191919] transition-colors group-hover:border-[#A3C66B] group-hover:bg-[#A3C66B]/20">
                    {item.emphasis}
                  </span>
                ) : null}
              </div>

              <div className="md:col-span-5">
                <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-[#191919] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-[#77756F]">
                  {item.category}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#77756F] md:col-span-4">
                {item.detail}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
