import React from "react";
import Link from "next/link";
import { ProjectCaseStudy } from "@/data/portfolioData";
import { PROJECT_IMAGES } from "@/data/projectMedia";

export function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const image = PROJECT_IMAGES[project.slug]?.[0];

  return (
    <li className="border-b border-surface-lightBorder dark:border-surface-darkBorder">
      <Link href={`/projects/${project.slug}/`} className="group grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-5 py-12 sm:py-14 lg:items-center">
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-display font-bold tracking-tight leading-tight text-brand-navy dark:text-white group-hover:text-accent transition-colors">
            {project.title}
          </h2>
          <p className="mt-2 text-base text-brand-slate dark:text-gray-400">{project.period}</p>
          {image && (
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="lazy"
              className={`mt-8 w-full aspect-[16/10] ${image.height > image.width ? "object-cover rounded-lg" : "object-contain"}`}
            />
          )}
        </div>
        <p className="lg:col-span-7 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
          {project.summary}
        </p>
      </Link>
    </li>
  );
}
