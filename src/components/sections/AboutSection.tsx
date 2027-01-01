import React from "react";
import { Shoulders } from "@/components/layout/Shoulders";
import { MiiLookingUpMascot } from "@/components/graphics/MiiLookingUpMascot";

export function AboutSection({ asPage = false }: { asPage?: boolean }) {
  const Title = asPage ? "h1" : "h2";
  return (
    <section id="about" className="relative scroll-mt-16 py-14 sm:py-20 bg-white dark:bg-surface-darkCard">
      <Shoulders kind="traces" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10 items-center">
          <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
            <Title className="section-title">I started with circuit boards and worked my way up to the cloud.</Title>
            <div className="mt-6 space-y-4 max-w-prose text-base sm:text-lg leading-relaxed text-brand-slate dark:text-gray-300">
              <p>
                I got into engineering by soldering circuits and simulating power supplies. Then our ASME team took a drone
                up against 40+ universities and came in 2nd. That&apos;s when I figured out that I like building things that
                have to work in the real world.
              </p>
              <p>
                Now I do cloud work at UMass IT. I write scripts and templates so that people don&apos;t have to set things up
                by hand every time.
              </p>
              <p>
                I finished my BS in Computer Engineering in May 2026. I&apos;m doing an MS in Business Analytics at Isenberg
                until May 2027, and I split my time between Amherst and Chicago.
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 lg:row-start-1 flex justify-center">
            <MiiLookingUpMascot />
          </div>
        </div>
      </div>
    </section>
  );
}
