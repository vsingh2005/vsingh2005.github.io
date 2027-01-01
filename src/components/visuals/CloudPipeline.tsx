import React from "react";

const STEPS = [
  { name: "Write", detail: "Teams write their docs in Bitbucket" },
  { name: "Merge", detail: "A merge to main triggers Bitbucket Pipelines" },
  { name: "Convert", detail: "Pandoc converts the Markdown, and PlantUML draws the diagrams" },
  { name: "Publish", detail: "A Bash script pushes the pages through the Confluence REST API" },
];

/** The documentation path at UMass IT, drawn as one line with four stops. */
export function CloudPipeline() {
  return (
    <ol className="doc-route relative grid gap-8 sm:grid-cols-4 sm:gap-6">
      <li aria-hidden="true" className="absolute left-[7px] top-2 bottom-2 w-px sm:left-0 sm:right-0 sm:top-[7px] sm:bottom-auto sm:w-auto sm:h-px bg-surface-lightBorder dark:bg-white/20" />
      <li aria-hidden="true" className="doc-page">
        <svg viewBox="0 0 24 30" width="24" height="30">
          <path d="M2 1h13l7 7v21H2z" className="fill-white dark:fill-surface-darkCard stroke-brand-ember" strokeWidth="2" strokeLinejoin="round" />
          <path d="M15 1v7h7M7 14h10M7 19h10M7 24h6" className="stroke-brand-ember" strokeWidth="2" fill="none" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      </li>
      {STEPS.map((s, i) => (
        <li key={s.name} className="relative pl-8 sm:pl-0 sm:pt-9">
          <span
            aria-hidden="true"
            className={`absolute left-0 top-1.5 sm:top-0 w-[15px] h-[15px] rounded-full border-2 border-brand-ember ${
              i === STEPS.length - 1 ? "bg-brand-ember" : "bg-surface-light dark:bg-surface-dark"
            }`}
          />
          <p className="text-lg font-bold text-brand-navy dark:text-white">{s.name}</p>
          <p className="mt-1 text-base leading-relaxed text-brand-slate dark:text-gray-300">{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}
