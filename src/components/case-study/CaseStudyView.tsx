"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectCaseStudy } from "@/data/portfolioData";
import { PROJECT_IMAGES } from "@/data/projectMedia";
import { CompareSlider } from "@/components/visuals/CompareSlider";

const heading = "text-2xl font-display font-extrabold text-brand-navy dark:text-white";
const body = "text-base sm:text-lg leading-relaxed text-brand-slate dark:text-gray-300";
const rule = "border-surface-lightBorder dark:border-surface-darkBorder";

export function CaseStudyView({
  project,
  prevProject,
  nextProject,
}: {
  project: ProjectCaseStudy;
  prevProject: ProjectCaseStudy | null;
  nextProject: ProjectCaseStudy | null;
}) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    if (!project.codeSnippet) return;
    navigator.clipboard.writeText(project.codeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const images = PROJECT_IMAGES[project.slug] ?? [];

  const facts = [
    ["Role", project.role],
    ["When", project.period],
    ["With", project.organization],
    ["Award", project.award],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <Link href="/projects/" className="text-link inline-flex items-center gap-2">
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        All projects
      </Link>

      <h1 className="mt-10 text-4xl sm:text-5xl font-display font-extrabold leading-[1.08] text-brand-navy dark:text-white">
        {project.title}
      </h1>
      <p className={`mt-7 ${body}`}>{project.summary}</p>

      {(project.links.github || project.links.devpost) && (
      <div className="mt-6 flex flex-wrap gap-6">
        {project.links.github && (
          <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="text-link">Source on GitHub</a>
        )}
        {project.links.devpost && (
          <a href={project.links.devpost} target="_blank" rel="noopener noreferrer" className="text-link">Devpost page</a>
        )}
      </div>
      )}

      <dl className="name-plate mt-12">
        {[...facts.map(([label, value]) => ({ label, value, note: "" })), ...project.metrics.map((m) => ({ label: m.label, value: m.value, note: m.description }))].map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>
              {f.value}
              {f.note && <span>{f.note}</span>}
            </dd>
          </div>
        ))}
      </dl>

      {images.length > 0 && (
        <div className={`mt-14 grid gap-10 items-end ${images.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {images.map((img) => (
            <figure key={img.src}>
              <img
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                className={`h-auto ${images.length > 1 ? "w-full" : "w-full max-w-md mx-auto rounded-lg"}`}
              />
              <figcaption className="mt-4 text-center text-base text-brand-slate dark:text-gray-400">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className="mt-12 space-y-12">
        {project.slug === "asme-mechatronics" && (
          <section>
            <h2 className={heading}>Will the chassis hold?</h2>
            <p className={`mt-5 mb-8 ${body}`}>
              The team simulated 100 newtons pressing on the rover&apos;s chassis, 2.5 times the heaviest load it was
              designed to lift. The middle sagged by about 0.04 mm. Drag the handle to see where.
            </p>
            <CompareSlider
              before={{ src: "/images/projects/chassis-plain.webp", label: "Chassis" }}
              after={{ src: "/images/projects/chassis-load.webp", label: "Under load" }}
              alt="Rover chassis under simulated load. It bends most at the center, shown in red, and hardly at all at the wheels, shown in blue."
              width={1200}
              height={732}
            />
            <p className="mt-3 text-base text-brand-slate dark:text-gray-400">
              Red moved the most, blue the least. Simulation by the UMass ASME IAM3D team, from its 2026 design report.
            </p>
          </section>
        )}

        <section>
          <h2 className={heading}>The problem</h2>
          <p className={`mt-5 ${body}`}>{project.problem}</p>
        </section>

        <section>
          <h2 className={heading}>How it works</h2>
          <p className={`mt-5 ${body}`}>{project.architecture.description}</p>
          <p className={`mt-5 ${body}`}>{project.architecture.points.join(" ")}</p>
        </section>

        {project.codeSnippet && (
          <section>
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-mono text-base text-brand-navy dark:text-white">{project.codeSnippet.filename}</h2>
              <button type="button" onClick={copyCode} className="text-link">{copied ? "Copied" : "Copy code"}</button>
            </div>
            <pre className="mt-3 p-5 overflow-x-auto rounded-lg bg-brand-charcoal border border-surface-darkBorder font-mono text-sm leading-relaxed text-gray-100">
              <code>{project.codeSnippet.code}</code>
            </pre>
          </section>
        )}

        <section>
          <h2 className={heading}>A few details</h2>
          <p className={`mt-5 ${body}`}>{project.keyFeatures.join(" ")}</p>
        </section>

        <section>
          <h2 className={heading}>What happened</h2>
          <p className={`mt-5 ${body}`}>{project.results.join(" ")}</p>
        </section>

        <section>
          <h2 className={heading}>Built with</h2>
          <p className={`mt-5 ${body}`}>{project.technologies.join(", ")}</p>
        </section>
      </div>

      <nav aria-label="More projects" className={`mt-16 pt-8 border-t grid sm:grid-cols-2 gap-8 ${rule}`}>
        {prevProject ? (
          <Link href={`/projects/${prevProject.slug}/`} className="group">
            <span className="block text-base text-brand-slate dark:text-gray-400">Previous</span>
            <span className="text-lg font-bold text-brand-navy dark:text-white group-hover:text-accent">{prevProject.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {nextProject && (
          <Link href={`/projects/${nextProject.slug}/`} className="group sm:text-right">
            <span className="block text-base text-brand-slate dark:text-gray-400">Next</span>
            <span className="text-lg font-bold text-brand-navy dark:text-white group-hover:text-accent">{nextProject.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
