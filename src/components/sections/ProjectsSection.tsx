import React from "react";
import { FitTitle } from "@/components/ui/FitTitle";
import { Shoulders } from "@/components/layout/Shoulders";
import Link from "next/link";
import { CloudPipeline } from "@/components/visuals/CloudPipeline";
import { DroneExploded } from "@/components/visuals/DroneExploded";
import { TurbineExploded } from "@/components/visuals/TurbineExploded";
import { RoverExploded } from "@/components/visuals/RoverExploded";
import { PROJECTS } from "@/data/portfolioData";

const heading = "font-display font-extrabold leading-tight text-brand-navy dark:text-white";
const lead = "text-lg xl:text-xl 2xl:text-2xl font-semibold text-brand-navy dark:text-white";
const body = "text-base xl:text-lg 2xl:text-xl leading-relaxed max-w-prose text-brand-slate dark:text-gray-300";

/** Seconds per epoch, drawn to scale. */
function EpochBars() {
  return (
    <dl className="mt-6 space-y-2 text-base xl:text-lg text-brand-navy dark:text-white">
      {[{ name: "Before", seconds: 77 }, { name: "Now", seconds: 35 }].map((b) => (
        <div key={b.name} className="grid grid-cols-[4rem_1fr] items-center">
          <dt>{b.name}</dt>
          <dd className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={`block h-7 rounded-md ${b.name === "Now" ? "bg-brand-ember" : "bg-brand-slate/40 dark:bg-white/25"}`}
              style={{ width: `${(b.seconds / 77) * 75}%` }}
            />
            {b.seconds} s
          </dd>
        </div>
      ))}
    </dl>
  );
}

// Short homepage copy. The full write-ups live in portfolioData.ts.
export function ProjectsSection() {
  return (
    <section id="projects" className="overflow-x-clip pt-10 sm:pt-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="section-title">Things I&apos;ve built</h2>

        <div id="docs" className="relative scroll-mt-10 mt-10 mb-14 sm:mb-20">
          <Shoulders kind="pages" />
          <h3 className={`text-3xl sm:text-4xl ${heading}`}>Docs pipeline at UMass IT</h3>
          <p className="mt-4 text-lg sm:text-xl 2xl:text-2xl 2xl:max-w-4xl leading-relaxed max-w-3xl text-brand-slate dark:text-gray-300">
            Teams wrote their docs in Bitbucket, then someone had to copy every page into Confluence so clients could read it. I built a CI/CD pipeline that does the copying and keeps the folders the way they were.{" "}
            <strong className="text-brand-navy dark:text-white">It saves about 3 hours every week.</strong>
          </p>
          <div className="reveal mt-10">
            <CloudPipeline />
          </div>
          <p className="mt-6">
            <Link href="/projects/umass-cloud-iac/" className="text-link">See how it works</Link>
          </p>
        </div>

        <DroneExploded />
        <TurbineExploded />
        <RoverExploded />
      </div>
    </section>
  );
}

/** The smaller ones, below the three machines. */
export function MoreProjects() {
  return (
    <section className="after-bands relative pb-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal grid md:grid-cols-[1.35fr_1fr] gap-12 items-start">
          <div>
            <h3 className={`text-2xl sm:text-3xl ${heading}`}>Hybrid quantum neural network</h3>
            <EpochBars />
            <p className={`mt-5 ${body}`}>
              That&apos;s training time per epoch. Four of us started it at HackUMass XIII. A PennyLane circuit filters each 4x4 image patch before the PyTorch layers see it. We now precompute those quantum features once, and it costs about 5 points of accuracy.
            </p>
            <p className="mt-4"><Link href="/projects/quantum-hybrid-nn/" className="text-link">See how we sped it up</Link></p>
          </div>
          <div>
            <h3 className={`text-2xl sm:text-3xl ${heading}`}>WasteLess, a food waste camera</h3>
            <p className={`mt-4 ${body}`}>
              A camera and a neural network that recognize food, so a dining hall can see what gets thrown away. Two of us built it at Hack the Herd in fall 2025. I fine-tuned a MobileNetV2 model on photos we took ourselves, and it runs on a Raspberry Pi.
            </p>
            <p className="mt-4"><Link href="/projects/hacktheherd/" className="text-link">See how it spots food</Link></p>
          </div>
        </div>

        <p className="mt-14">
          <Link href="/projects/" className="text-link">See all {PROJECTS.length} projects</Link>
        </p>
      </div>
    </section>
  );
}
