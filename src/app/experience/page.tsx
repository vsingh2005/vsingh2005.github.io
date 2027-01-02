import type { Metadata } from "next";
import { EXPERIENCES, PERSONAL_INFO } from "@/data/portfolioData";

export const metadata: Metadata = { title: "Experience | Vansh" };

export default function ExperiencePage() {
  return (
    <div className="max-w-[71rem] mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <h1 className="section-title">Where I&apos;ve worked</h1>
      <p className="mt-5"><a href={PERSONAL_INFO.resumePdf} target="_blank" rel="noopener noreferrer" className="text-link">Resume (PDF)</a></p>
      <div className="mt-12 space-y-14">
        {EXPERIENCES.map((job) => (
          <section key={job.id}>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold leading-tight text-brand-navy dark:text-white">{job.role}</h2>
            <p className="mt-2 text-base text-brand-slate dark:text-gray-400">{job.company}, {job.location}. {job.period}</p>
            <p className="mt-4 text-lg sm:text-[1.3rem] sm:leading-[1.65] text-brand-slate dark:text-gray-300">{job.description} {job.highlights.join(" ")}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
