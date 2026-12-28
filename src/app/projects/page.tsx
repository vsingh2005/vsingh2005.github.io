import React from "react";
import type { Metadata } from "next";
import { PROJECTS } from "@/data/portfolioData";
import { ProjectCard } from "@/components/ui/ProjectCard";

export const metadata: Metadata = {
  title: "Projects | Vansh",
  description: "Case studies in robotics, power electronics, cloud automation, and machine learning.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-28">
      <h1 className="section-title">All projects</h1>
      <ul className="mt-12 border-t-2 border-brand-navy dark:border-white/70">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </div>
  );
}
