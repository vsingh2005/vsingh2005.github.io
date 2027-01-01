import React from "react";
import { FitTitle } from "@/components/ui/FitTitle";
import { Shoulders } from "@/components/layout/Shoulders";
import Link from "next/link";
import { CloudPipeline } from "@/components/visuals/CloudPipeline";
import { DroneExploded } from "@/components/visuals/DroneExploded";
import { TurbineExploded } from "@/components/visuals/TurbineExploded";
import { PROJECTS } from "@/data/portfolioData";

const heading = "font-display font-extrabold leading-tight text-brand-navy dark:text-white";
const lead = "text-lg font-semibold text-brand-navy dark:text-white";
const body = "text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300";

/** Seconds per epoch, drawn to scale. */
function EpochBars() {
  return (
    <dl className="mt-6 space-y-2 text-base text-brand-navy dark:text-white">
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
    <section id="projects" className="overflow-x-clip pt-10 sm:pt-14 pb-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="section-title">Things I&apos;ve built</h2>

        <div id="docs" className="relative scroll-mt-10 mt-10 mb-14 sm:mb-20">
          <Shoulders kind="pages" />
          <h3 className={`text-3xl sm:text-4xl ${heading}`}>Docs pipeline at UMass IT</h3>
          <p className="mt-4 text-lg sm:text-xl leading-relaxed max-w-3xl text-brand-slate dark:text-gray-300">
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

        <div className="relative pt-16 sm:pt-24">
        <Shoulders kind="tracks" />
        <div id="rover" className="scroll-mt-10 reveal grid lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-12 items-center">
          <div className="rounded-[2rem] p-6 sm:p-10 bg-[#9ddcbd] dark:bg-[#0c7552]">
          <img
            src="/images/projects/rover-assembled.webp?v=4"
            alt="CAD render of a four-wheeled rover with a digging arm, a gold claw, and a collection bucket"
            width={1633}
            height={1409}
            loading="lazy"
            className="w-full h-auto"
          />
          </div>
          <div>
            <FitTitle name="rover" />
            <p className={`mt-4 ${lead}`}>I led the three-person controls subteam</p>
            <p className={`mt-3 ${body}`}>
              It digs, and you drive it over an ExpressLRS radio link. A Teensy 4.0 runs the wheels, arm, and claw. It watches the current each motor draws, and cuts the power when one stalls.
            </p>
            <p className="mt-5"><Link href="/projects/asme-mechatronics/" className="text-link">See how we drive it</Link></p>
          </div>
        </div>

        <div className="reveal mt-16 sm:mt-24 grid md:grid-cols-[1.35fr_1fr] gap-12 items-start">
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
      </div>
    </section>
  );
}
