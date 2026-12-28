"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { MiiHeroMascot } from "@/components/graphics/MiiHeroMascot";

export function HeroSection() {
  return (
    <section className="overflow-hidden pt-12 sm:pt-24 pb-20 sm:pb-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7">
          <h1 className="text-[2.75rem] sm:text-6xl xl:text-7xl font-display font-bold tracking-tight leading-[1.02] text-brand-navy dark:text-white">
            Engineering systems from <span className="text-accent">physical silicon</span> to cloud scale.
          </h1>
          <p className="mt-10 text-lg leading-relaxed max-w-xl text-brand-slate dark:text-gray-300">
            Hi, I&apos;m Vansh, a computer engineer at UMass Amherst (BS &apos;26, MSBA &apos;27). I automate cloud
            infrastructure at UMass IT, and I build robots, power electronics, and the occasional quantum neural network.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#projects" className="btn-primary">See my projects</a>
            <a href={PERSONAL_INFO.resumePdf} target="_blank" rel="noopener noreferrer" className="text-link">
              Resume (PDF)
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-recruiter-brief"))}
              className="text-link"
            >
              Recruiter brief
            </button>
          </div>
          <p className="mt-10 text-base text-brand-slate dark:text-gray-400">
            Open to full-time and internship roles. US citizen, no sponsorship needed.
          </p>
        </div>
        <div className="lg:col-span-5">
          <MiiHeroMascot className="w-full" />
        </div>
      </div>
    </section>
  );
}
