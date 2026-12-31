"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { useEffect } from "react";
import type { ProjectItem } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#191919]/55 p-4 backdrop-blur-[2px] sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#DEDDD7] bg-[#F7F6F2] text-[#191919]"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DEDDD7] bg-[#F7F6F2] px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#77756F]">
                <span>{project.index} / CASE STUDY</span>
                <span>·</span>
                <span>{project.timeframe}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-8 w-8 items-center justify-center border border-[#DEDDD7] text-[#191919] transition-colors hover:border-[#191919] hover:bg-[#191919] hover:text-[#F7F6F2]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Visual */}
            <div className="border-b border-[#DEDDD7]">
              <ProjectVisual kind={project.visualKind} />
            </div>

            {/* Modal Body */}
            <div className="space-y-8 p-6 sm:p-8">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
                  {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display mt-2 text-2xl font-medium tracking-[-0.025em] text-[#191919] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#77756F]">
                  {project.organization} — {project.visibilityNote}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#191919] sm:text-base">
                {project.shortDescription}
              </p>

              <div className="grid grid-cols-1 gap-6 border-t border-[#DEDDD7] pt-6 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
                    Verified Contribution
                  </h4>
                </div>
                <div className="md:col-span-8">
                  <p className="text-sm leading-relaxed text-[#77756F]">
                    {project.contribution}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-[#DEDDD7] pt-6 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
                    Engineering Highlights
                  </h4>
                </div>
                <ul className="space-y-2.5 md:col-span-8">
                  {project.architectureHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#191919]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#A3C66B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-6 border-t border-[#DEDDD7] pt-6 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
                    Technologies
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2 md:col-span-8">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#DEDDD7] bg-[#EFEDE7]/70 px-2.5 py-1 text-xs text-[#191919]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DEDDD7] pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 border border-[#191919] bg-[#191919] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F7F6F2] transition-colors hover:border-[#A3C66B] hover:bg-[#A3C66B] hover:text-[#191919]"
                    >
                      <span>View Repository</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 border border-[#DEDDD7] bg-[#EFEDE7] px-4 py-2.5 text-xs text-[#77756F]">
                      <Lock className="h-3.5 w-3.5" />
                      <span>Private / Enterprise Repository</span>
                    </span>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 border border-[#DEDDD7] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#191919] transition-colors hover:border-[#191919]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-[#77756F] transition-colors hover:text-[#191919]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
