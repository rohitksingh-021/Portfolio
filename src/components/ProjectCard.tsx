"use client";

import { ArrowUpRight, Lock } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { Reveal } from "./MotionPrimitives";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  delay?: number;
}

export function ProjectCard({ project, onSelect, delay = 0 }: ProjectCardProps) {
  const isFull = project.featuredSpan === "full";

  return (
    <Reveal
      delay={delay}
      className={`min-w-0 ${isFull ? "lg:col-span-12" : "lg:col-span-6"}`}
    >
      <article className="group flex h-full min-w-0 flex-col border border-[#DEDDD7] bg-[#F7F6F2] transition-colors duration-300 hover:border-[#191919]/45">
        {/* Clickable Visual + Summary Body */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open case study for ${project.title}`}
          className="flex w-full min-w-0 flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#191919]"
        >
          {/* Visual Frame */}
          <div
            className={`w-full overflow-hidden border-b border-[#DEDDD7] ${
              isFull ? "min-h-[250px] lg:min-h-[295px]" : "min-h-[225px]"
            }`}
          >
            <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
              <ProjectVisual kind={project.visualKind} compact={!isFull} />
            </div>
          </div>

          {/* Editorial Content */}
          <div
            className={`flex w-full flex-1 flex-col justify-between p-5 sm:p-8 ${
              isFull ? "lg:grid lg:grid-cols-12 lg:gap-8" : ""
            }`}
          >
            <div className={`min-w-0 ${isFull ? "lg:col-span-7" : ""}`}>
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#77756F]">
                <span className="tabular-nums font-medium text-[#191919]">
                  {project.index}
                </span>
                <span>/</span>
                <span className="truncate">{project.category}</span>
                {project.visibility === "enterprise" ? (
                  <span className="inline-flex items-center gap-1 border border-[#DEDDD7] bg-[#EFEDE7] px-2 py-0.5 text-[9px] text-[#77756F]">
                    <Lock className="h-2.5 w-2.5" />
                    Enterprise
                  </span>
                ) : null}
              </div>

              <div className="mt-3 flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-medium tracking-[-0.025em] text-[#191919] transition-transform duration-300 group-hover:translate-x-1 sm:text-[1.7rem]">
                  {project.title}
                </h3>
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#DEDDD7] text-[#191919] transition-all duration-300 group-hover:border-[#A3C66B] group-hover:bg-[#A3C66B]">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#77756F]">
                {project.shortDescription}
              </p>
            </div>

            <div
              className={`mt-6 flex min-w-0 flex-col justify-between gap-4 ${
                isFull
                  ? "border-t border-[#DEDDD7] pt-5 lg:col-span-5 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                  : "border-t border-[#DEDDD7] pt-5"
              }`}
            >
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#77756F]">
                  Contribution
                </p>
                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#191919]/85">
                  {project.contribution}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, isFull ? 6 : 4).map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#DEDDD7] px-2 py-0.5 text-[11px] text-[#77756F]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </button>

        {/* Single Unified Editorial Action Baseline */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DEDDD7] bg-[#EFEDE7]/45 px-5 py-3 sm:px-8">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#191919] transition-colors hover:text-[#77756F]"
          >
            Read Case Study →
          </button>

          <div className="flex flex-wrap items-center gap-4">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#77756F] transition-colors hover:text-[#191919]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#191919] transition-colors hover:text-[#77756F]"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
