import React from "react";
import { MiiLookingUpMascot } from "@/components/graphics/MiiLookingUpMascot";

const HABITS = [
  {
    title: "Know the hardware underneath",
    body: "Time spent on clock jitter, registers, and LTSpice still shapes how I design cloud and software systems.",
  },
  {
    title: "Keep infrastructure in code",
    body: "I'd rather rebuild an environment from a repo than from memory and console clicks.",
  },
  {
    title: "Teach what you build",
    body: "Running robotics labs showed me that a clear explanation saves more time than a clever fix.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 py-20 sm:py-32 bg-white dark:bg-surface-darkCard">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <h2 className="section-title">I started with circuit boards and worked my way up to the cloud.</h2>
            <div className="mt-8 space-y-6 max-w-prose text-base sm:text-lg leading-relaxed text-brand-slate dark:text-gray-300">
              <p>
                I started out soldering circuits, simulating power supplies in LTSpice, and writing C for rovers. Taking
                2nd out of 40+ universities with the UMass ASME team showed me how much I like systems that have to work
                in the real world.
              </p>
              <p>
                I took the same habits into cloud work at UMass IT, where I write provisioning scripts and deployment
                templates so nobody has to set up a server by hand.
              </p>
              <p>
                I finished my BS in Computer Engineering in May 2026, and I&apos;m in the MS in Business Analytics
                program at Isenberg until May 2027. I split my time between Amherst and Chicago.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <MiiLookingUpMascot />
          </div>
        </div>

        <dl className="mt-16 sm:mt-24">
          {HABITS.map((h) => (
            <div key={h.title} className="grid lg:grid-cols-12 gap-x-8 gap-y-2 py-7 border-t border-surface-lightBorder dark:border-white/15">
              <dt className="lg:col-span-4 text-lg font-bold text-brand-navy dark:text-white">{h.title}</dt>
              <dd className="lg:col-span-8 text-lg leading-relaxed text-brand-slate dark:text-gray-300">{h.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
