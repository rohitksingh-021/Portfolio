import { ArrowUpRight, Download, FileText } from "lucide-react";
import Link from "next/link";
import { RESUME } from "@/data/resume";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Resume() {
  return (
    <section
      id="resume"
      className="scroll-mt-16 border-b border-[#DEDDD7] bg-[#EFEDE7]/45 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DEDDD7] pb-10 lg:flex-row lg:items-end">
          <SectionHeader
            label="06 / RESUME"
            heading="Curriculum Vitae."
            supporting="Education, credentials, and full technical summary — formatted for a single-page print sheet or direct PDF download."
            className="mb-0"
          />

          <Reveal delay={0.08} className="flex flex-wrap items-center gap-3">
            <a
              href={RESUME.pdfHref}
              download="Rohit-Kumar-Singh-Resume.pdf"
              className="group inline-flex items-center gap-2 border border-[#191919] bg-[#191919] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F7F6F2] transition-colors hover:border-[#A3C66B] hover:bg-[#A3C66B] hover:text-[#191919]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>

            <Link
              href="/resume"
              className="group inline-flex items-center gap-2 border border-[#DEDDD7] bg-[#F7F6F2] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#191919] transition-colors hover:border-[#191919]"
            >
              <FileText className="h-3.5 w-3.5 text-[#77756F]" />
              <span>Open Full Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        {/* Concise Architectural CV Dossier (non-repetitive) */}
        <Reveal
          delay={0.1}
          className="mt-10 grid grid-cols-1 border border-[#DEDDD7] bg-[#F7F6F2] lg:grid-cols-12"
        >
          {/* Left: Education Timeline */}
          <div className="min-w-0 border-b border-[#DEDDD7] p-6 sm:p-8 lg:col-span-6 lg:border-r lg:border-b-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#77756F]">
              Education
            </p>
            <div className="mt-5 divide-y divide-[#DEDDD7]">
              {RESUME.education.map((edu, idx) => (
                <div
                  key={`${edu.institution}-${idx}`}
                  className="flex flex-col justify-between gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4"
                >
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-medium text-[#191919]">
                      {edu.institution}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#77756F]">{edu.degree}</p>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <p className="text-xs font-medium tabular-nums text-[#191919]">
                      {edu.period}
                    </p>
                    {edu.location ? (
                      <p className="text-[11px] text-[#77756F]">
                        {edu.location}
                      </p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Document Meta, Stack & Direct Contact */}
          <div className="flex min-w-0 flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#77756F]">
                Resume Stack Summary
              </p>
              <div className="mt-5 space-y-2.5">
                {RESUME.technicalSkills.map((group) => (
                  <p key={group.label} className="text-xs leading-relaxed">
                    <span className="font-medium text-[#191919]">
                      {group.label}:{" "}
                    </span>
                    <span className="text-[#77756F]">
                      {group.items.join(", ")}
                    </span>
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DEDDD7] pt-5 text-xs">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756F]">
                  Direct Line & Format
                </p>
                <p className="text-[#191919]">
                  <a
                    href={`tel:${RESUME.phone.replace(/\s+/g, "")}`}
                    className="hover:underline"
                  >
                    {RESUME.phone}
                  </a>{" "}
                  · Single-Page A4 PDF
                </p>
              </div>

              <Link
                href="/resume"
                className="group inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#191919] transition-colors hover:text-[#77756F]"
              >
                <span>Inspect Full Sheet</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
