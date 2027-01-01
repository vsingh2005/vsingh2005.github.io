"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Shelf } from "@/components/layout/Shelf";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { RecruiterBriefModal } from "@/components/ui/RecruiterBriefModal";
import { PERSONAL_INFO } from "@/data/portfolioData";

const NAV_LINKS = [
  { name: "Projects", href: "/#projects" },
  { name: "About", href: "/#about" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const closeBrief = useCallback(() => setBriefOpen(false), []);

  // Any page can open the brief by dispatching this event.
  useEffect(() => {
    const open = () => setBriefOpen(true);
    window.addEventListener("open-recruiter-brief", open);
    return () => window.removeEventListener("open-recruiter-brief", open);
  }, []);

  const item =
    "px-2.5 py-2.5 rounded-md text-base font-medium whitespace-nowrap text-left text-brand-navy dark:text-gray-200 hover:underline underline-offset-4 decoration-2 decoration-brand-ember";

  return (
    <>
      <header className={`shelf-bar ${menuOpen ? "is-open" : ""}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-[4.5rem] flex items-stretch justify-between gap-5">
          <Link href="/" className="self-center shrink-0 leading-tight">
            <span className="block font-display font-extrabold text-xl text-brand-navy dark:text-white">Vansh S.</span>
            <span className="block text-sm font-medium text-brand-slate dark:text-gray-300">Computer Engineer</span>
          </Link>

          <Shelf />

          <nav aria-label="Main" className="hidden lg:flex items-center shrink-0 gap-3">
            {NAV_LINKS.map((link) => (
              <Link key={link.name} href={link.href} className={item}>{link.name}</Link>
            ))}
            <a href={PERSONAL_INFO.resumePdf} target="_blank" rel="noopener noreferrer" className="ml-1 mr-2 px-5 py-2 rounded-full text-base font-bold bg-brand-navy text-white dark:bg-white dark:text-brand-charcoal hover:opacity-85 transition-opacity">Resume</a>
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-2.5 rounded-md text-brand-navy dark:text-white"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>


        {menuOpen && (
          <nav aria-label="Main" className="lg:hidden flex flex-col px-2 py-3">
            {NAV_LINKS.map((link) => (
              <Link key={link.name} href={link.href} onClick={() => setMenuOpen(false)} className={item}>{link.name}</Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setBriefOpen(true);
              }}
              className={item}
            >
              Quick summary
            </button>
            <a href={PERSONAL_INFO.resumePdf} target="_blank" rel="noopener noreferrer" className={item}>Resume (PDF)</a>
          </nav>
        )}
      </header>

      <RecruiterBriefModal isOpen={briefOpen} onClose={closeBrief} />
    </>
  );
}
