import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { MiiSleepingMascot } from "@/components/graphics/MiiSleepingMascot";

const LINKS = [
  { name: "GitHub", href: PERSONAL_INFO.github },
  { name: "LinkedIn", href: PERSONAL_INFO.linkedin },
  { name: "Devpost", href: PERSONAL_INFO.devpost },
  { name: "Resume (PDF)", href: PERSONAL_INFO.resumePdf },
  { name: "Portfolio (PDF)", href: PERSONAL_INFO.portfolioPdf },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-surface-lightBorder dark:border-surface-darkBorder py-10">
      {/* The Mii naps on the footer's top border */}
      <div className="absolute -top-[80px] sm:-top-[96px] right-6 sm:right-16 lg:right-32">
        <MiiSleepingMascot />
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6 text-base text-brand-slate dark:text-gray-400">
        <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {LINKS.map((l) => (
            <li key={l.name}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:underline underline-offset-4 text-brand-navy dark:text-gray-200">
                {l.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
