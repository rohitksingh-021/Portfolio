"use client";

import { useState } from "react";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { SectionHeader } from "./MotionPrimitives";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function SelectedWork() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  return (
    <section
      id="work"
      className="scroll-mt-16 border-b border-[#DEDDD7] bg-[#F7F6F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-14">
        <SectionHeader
          label="01 / SELECTED WORK"
          heading="Things I've built."
          supporting="Exploring ideas through engineering, experimentation and thoughtful execution."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
              delay={index * 0.05}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
