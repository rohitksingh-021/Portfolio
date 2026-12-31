import { PORTFOLIO } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-16 border-b border-[#DEDDD7] bg-[#EFEDE7]/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-14">
        <SectionHeader label="03 / EXPERIENCE" heading="Learning by building." />

        <div className="border-t border-[#DEDDD7]">
          {PORTFOLIO.experience.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.08}
              className="grid grid-cols-1 gap-6 border-b border-[#DEDDD7] py-10 lg:grid-cols-12 lg:gap-12 lg:py-12"
            >
              {/* Left Timeline Marker */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#77756F]">
                  <span className="h-2 w-2 rounded-full border border-[#191919] bg-[#A3C66B]" />
                  <span>{item.period}</span>
                  <span>·</span>
                  <span>{item.mode}</span>
                </div>
                <h3 className="font-display mt-3 text-xl font-medium tracking-[-0.02em] text-[#191919] sm:text-2xl">
                  {item.company}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#77756F]">
                  {item.role}
                </p>
              </div>

              {/* Right Details */}
              <div className="space-y-5 lg:col-span-8">
                <p className="text-base leading-relaxed text-[#191919]">
                  {item.summary}
                </p>

                <ul className="space-y-2.5">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#77756F]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#191919]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#DEDDD7] bg-[#F7F6F2] px-2.5 py-1 text-[11px] text-[#77756F]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
