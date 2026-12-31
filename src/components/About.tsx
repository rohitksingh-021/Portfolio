import { PORTFOLIO } from "@/data/portfolio";
import { resolvePortraitSrc } from "@/lib/portrait";
import { Reveal, SectionHeader } from "./MotionPrimitives";
import { PortraitFrame } from "./PortraitFrame";

export function About() {
  const portraitSrc = resolvePortraitSrc(PORTFOLIO.about.portrait.src);

  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-[#DEDDD7] bg-[#F7F6F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeader
              label={PORTFOLIO.about.label}
              heading={PORTFOLIO.about.headingLines}
              className="mb-0"
            />
            <Reveal delay={0.08} className="mt-8">
              <PortraitFrame
                src={portraitSrc}
                alt={PORTFOLIO.about.portrait.alt}
                label={PORTFOLIO.about.portrait.label}
                caption={PORTFOLIO.about.portrait.caption}
                meta={PORTFOLIO.about.portrait.meta}
              />
            </Reveal>
            <Reveal delay={0.14} className="mt-8 border-t border-[#DEDDD7] pt-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
                Education & Base
              </p>
              <p className="mt-2 text-sm font-medium text-[#191919]">
                {PORTFOLIO.identity.degree}
              </p>
              <p className="mt-0.5 text-sm text-[#77756F]">
                {PORTFOLIO.identity.institution} · {PORTFOLIO.identity.location}
              </p>
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-7">
            {PORTFOLIO.about.paragraphs.map((paragraph, idx) => (
              <Reveal key={idx} delay={0.08 * idx}>
                <p className="text-base leading-[1.75] text-[#191919]/90 sm:text-[1.0625rem]">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            {/* Engineering Philosophy */}
            <Reveal delay={0.22}>
              <div className="mt-10 border-l-2 border-[#A3C66B] bg-[#EFEDE7]/70 px-6 py-6 sm:px-8">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#77756F]">
                  Engineering Philosophy
                </p>
                <p className="font-display mt-3 text-lg font-medium leading-snug tracking-[-0.015em] text-[#191919] sm:text-xl">
                  {PORTFOLIO.about.philosophy}
                </p>
              </div>
            </Reveal>

            {/* Verified Certifications */}
            <Reveal delay={0.28}>
              <div className="border-t border-[#DEDDD7] pt-6">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
                  Certifications
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {PORTFOLIO.about.certifications.map((cert) => (
                    <li
                      key={cert}
                      className="flex items-center gap-2.5 text-sm text-[#191919]"
                    >
                      <span className="h-1 w-1 shrink-0 bg-[#A3C66B]" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
