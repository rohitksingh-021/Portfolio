import type { Metadata } from "next";
import { ResumePrintBar } from "@/components/ResumePrintBar";
import { RESUME } from "@/data/resume";

export const metadata: Metadata = {
  title: "Resume — Rohit Kumar Singh",
  description:
    "Resume of Rohit Kumar Singh — B.Tech Information Technology student, AI Engineering Intern at Grasim Industries, and Web Development Intern at Hindalco Industries.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#191919] print:min-h-0 print:bg-white">
      <ResumePrintBar />

      <main className="mx-auto max-w-[900px] px-6 py-8 sm:px-10 sm:py-10 print:max-w-none print:p-0">
        <article className="border border-[#DEDDD7] bg-white p-7 sm:p-10 print:border-0 print:p-0">
          {/* Header */}
          <header className="border-b border-[#191919] pb-4 print:pb-2.5">
            <h1 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#191919] print:text-[22px] print:leading-tight">
              {RESUME.name}
            </h1>
            <p className="mt-0.5 text-sm font-medium text-[#191919] print:text-[11px]">
              {RESUME.tagline}
            </p>
            <p className="mt-1.5 flex flex-wrap gap-x-2 text-xs text-[#77756F] print:mt-1 print:text-[10px]">
              <span>{RESUME.phone}</span>
              <span>|</span>
              <a
                href={`mailto:${RESUME.email}`}
                className="text-[#191919] hover:underline"
              >
                {RESUME.email}
              </a>
              <span>|</span>
              <a
                href={RESUME.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#191919] hover:underline"
              >
                {RESUME.linkedinLabel}
              </a>
              <span>|</span>
              <a
                href={RESUME.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#191919] hover:underline"
              >
                {RESUME.githubLabel}
              </a>
            </p>
          </header>

          {/* Education */}
          <section className="mt-5 print:mt-3">
            <h2 className="border-b border-[#DEDDD7] pb-1 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#191919] print:pb-0.5 print:text-[10px]">
              Education
            </h2>
            <div className="mt-2.5 space-y-2 print:mt-1.5 print:space-y-1">
              {RESUME.education.map((edu, idx) => (
                <div
                  key={`${edu.institution}-${idx}`}
                  className="flex items-baseline justify-between gap-4 text-xs print:text-[10.5px] print:leading-snug"
                >
                  <div>
                    <p className="font-semibold text-[#191919]">
                      {edu.institution}
                    </p>
                    <p className="italic text-[#77756F]">{edu.degree}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold tabular-nums text-[#191919]">
                      {edu.period}
                    </p>
                    {edu.location ? (
                      <p className="italic text-[#77756F]">{edu.location}</p>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section className="mt-5 print:mt-3">
            <h2 className="border-b border-[#DEDDD7] pb-1 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#191919] print:pb-0.5 print:text-[10px]">
              Professional Experience
            </h2>
            <div className="mt-2.5 space-y-4 print:mt-1.5 print:space-y-2.5">
              {RESUME.experience.map((exp) => (
                <div
                  key={exp.company}
                  className="text-xs print:text-[10.5px] print:leading-[1.38]"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="font-semibold text-[#191919]">
                        {exp.company}
                      </p>
                      <p className="italic text-[#77756F]">{exp.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-[#191919]">
                        {exp.period}
                      </p>
                      <p className="italic text-[#77756F]">{exp.mode}</p>
                    </div>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 leading-relaxed text-[#191919]/90 print:mt-1 print:space-y-0.5 print:leading-[1.36]">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mt-5 print:mt-3">
            <h2 className="border-b border-[#DEDDD7] pb-1 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#191919] print:pb-0.5 print:text-[10px]">
              Projects
            </h2>
            <div className="mt-2.5 space-y-3 text-xs print:mt-1.5 print:space-y-2 print:text-[10.5px] print:leading-[1.38]">
              {RESUME.projects.map((proj) => (
                <div key={proj.title}>
                  <p className="font-semibold text-[#191919]">
                    {proj.title}
                    {proj.subtitle ? (
                      <span className="font-normal text-[#77756F]">
                        {" "}
                        | {proj.subtitle}
                      </span>
                    ) : null}
                  </p>
                  <ul className="mt-1 list-disc space-y-1 pl-4 leading-relaxed text-[#191919]/90 print:mt-0.5 print:space-y-0.5 print:leading-[1.36]">
                    {proj.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-5 print:mt-3">
            <h2 className="border-b border-[#DEDDD7] pb-1 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#191919] print:pb-0.5 print:text-[10px]">
              Technical Skills
            </h2>
            <div className="mt-2 space-y-1 text-xs leading-relaxed print:mt-1.5 print:space-y-0.5 print:text-[10.5px] print:leading-[1.38]">
              {RESUME.technicalSkills.map((group) => (
                <p key={group.label}>
                  <span className="font-semibold text-[#191919]">
                    {group.label}:{" "}
                  </span>
                  <span className="text-[#191919]/90">
                    {group.items.join(", ")}
                  </span>
                </p>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="mt-5 print:mt-3">
            <h2 className="border-b border-[#DEDDD7] pb-1 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#191919] print:pb-0.5 print:text-[10px]">
              Certifications
            </h2>
            <ul className="mt-2 list-disc space-y-0.5 pl-4 text-xs text-[#191919]/90 print:mt-1 print:text-[10.5px] print:leading-[1.35]">
              {RESUME.certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </section>

          {/* Achievements */}
          <section className="mt-5 print:mt-3">
            <h2 className="border-b border-[#DEDDD7] pb-1 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#191919] print:pb-0.5 print:text-[10px]">
              Achievements
            </h2>
            <ul className="mt-2 list-disc space-y-0.5 pl-4 text-xs text-[#191919]/90 print:mt-1 print:text-[10.5px] print:leading-[1.35]">
              {RESUME.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}
