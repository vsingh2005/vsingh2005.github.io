"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Shoulders } from "@/components/layout/Shoulders";
import { MiiHeroMascot } from "@/components/graphics/MiiHeroMascot";

export function HeroSection() {
  return (
    <section className="hero relative overflow-hidden pt-10 sm:pt-14 pb-14 sm:pb-16">
      <Shoulders kind="cloud" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5">
          <h1 className="text-[2.65rem] sm:text-6xl lg:text-[3.5rem] font-display font-extrabold leading-[1.02] text-brand-navy dark:text-white">
            I build robots, cloud tools, and <span className="text-accent">things that spin.</span>
          </h1>
          <p className="hero-lead mt-6 text-lg leading-relaxed max-w-xl text-brand-slate dark:text-gray-300">
            Hi, I&apos;m Vansh. I got my computer engineering degree at UMass Amherst in 2026, and I&apos;m there until May 2027
            for a master&apos;s in business analytics. I automate cloud work at UMass IT. Outside of that I build robots,
            power electronics, and the occasional quantum neural network.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a href="#projects" className="btn-primary !px-5">See my projects</a>
            <a href={PERSONAL_INFO.resumePdf} target="_blank" rel="noopener noreferrer" className="text-link">
              Resume (PDF)
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-recruiter-brief"))}
              className="text-link"
            >
              Quick summary
            </button>
          </div>
          <p className="hero-note mt-6 text-base text-brand-slate dark:text-gray-400">
            I&apos;m looking for full-time and internship roles, and I can start in January 2027. I&apos;m a US citizen, so you won&apos;t need to sponsor me.
          </p>
        </div>
        <div className="hero-reach lg:col-span-7 lg:pl-8">
          <MiiHeroMascot className="w-full" />
        </div>
      </div>
    </section>
  );
}
