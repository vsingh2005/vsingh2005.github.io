import React from "react";
import Link from "next/link";
import { MiiRunnerMascot } from "@/components/graphics/MiiRunnerMascot";
import { DroneExploded } from "@/components/visuals/DroneExploded";
import { RoverExploded } from "@/components/visuals/RoverExploded";
import { PROJECTS } from "@/data/portfolioData";

// Short homepage copy. The full write-ups live in portfolioData.ts.
const FEATURED = [
  {
    slug: "umass-cloud-iac",
    title: "Cloud automation at UMass IT",
    body: "Python provisioning scripts, Docker templates, and Terraform that let IT teams set up environments from a repo.",
    result: "Replaced 3+ hours of manual server setup",
  },
  {
    slug: "quantum-hybrid-nn",
    title: "Hybrid quantum neural network",
    body: "PyTorch convolutional layers feeding quantum circuits written in PennyLane, run on AWS Braket.",
    result: "Cached quantum features, so training skips repeat simulations",
  },
  {
    slug: "hacktheherd",
    title: "WasteLess, a food waste camera",
    body: "A camera and a neural network that log what's left on dining hall plates, without counting the same plate twice.",
    result: "Built at Hack the Herd, fall 2025",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-16 py-20 sm:py-32 border-t border-surface-lightBorder dark:border-surface-darkBorder">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <h2 className="section-title">Things I&apos;ve built</h2>
          <MiiRunnerMascot className="self-end" />
        </div>

        <div className="mt-8 border-t-2 border-brand-navy dark:border-white/70">
          <DroneExploded />
        </div>
        <div className="border-t border-surface-lightBorder dark:border-surface-darkBorder">
          <RoverExploded />
        </div>

        <ul className="border-t border-surface-lightBorder dark:border-surface-darkBorder">
          {FEATURED.map((p) => (
            <li key={p.slug} className="border-b border-surface-lightBorder dark:border-surface-darkBorder">
              <Link
                href={`/projects/${p.slug}/`}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-4 py-10 sm:py-14"
              >
                <div className="lg:col-span-5">
                  <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-tight leading-tight text-brand-navy dark:text-white group-hover:text-accent transition-colors">
                    {p.title}
                  </h3>
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-lg font-semibold text-brand-navy dark:text-white">{p.result}</p>
                  <p className="text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">{p.body}</p>
                  <span className="inline-block text-base font-semibold text-accent underline underline-offset-4 decoration-1 group-hover:decoration-2">
                    Read the case study
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-center">
          <Link href="/projects/" className="text-link">See all {PROJECTS.length} projects</Link>
        </p>
      </div>
    </section>
  );
}
