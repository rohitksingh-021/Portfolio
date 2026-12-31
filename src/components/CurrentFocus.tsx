import { PORTFOLIO } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function CurrentFocus() {
  return (
    <section
      aria-label="Current focus"
      className="border-b border-[#DEDDD7] bg-[#EFEDE7]/55 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-14">
        <Reveal>
          <p className="mb-10 text-[11px] font-medium uppercase tracking-[0.2em] text-[#77756F]">
            NOW / CURRENT FOCUS
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {PORTFOLIO.currentFocus.map((col, idx) => (
            <Reveal
              key={col.label}
              delay={idx * 0.06}
              className="border-t border-[#DEDDD7] pt-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#191919]">
                  {col.label}
                </h3>
                <span className="h-1.5 w-1.5 rounded-full bg-[#A3C66B]" />
              </div>

              <ul className="mt-5 space-y-2.5">
                {col.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#77756F]"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#191919]/50" />
                    <span className="text-[#191919]/90">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
