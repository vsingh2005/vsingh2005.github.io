"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { RecruiterBriefModal } from "@/components/ui/RecruiterBriefModal";
import { PERSONAL_INFO } from "@/data/portfolioData";

const NAV_LINKS = [
  { name: "Projects", href: "/#projects" },
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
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
    "px-3 py-2.5 rounded-md text-base font-medium text-left text-brand-navy dark:text-gray-200 hover:underline underline-offset-4 decoration-2 decoration-brand-ember";

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-surface-light dark:bg-surface-dark border-b border-surface-lightBorder dark:border-surface-darkBorder">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/mii-96.png"
              alt=""
              width={48}
              height={48}
              className="w-11 h-11 rounded-lg object-cover object-top bg-brand-cream"
              priority
            />
            <span className="flex flex-col leading-tight">
              <span className="font-display font-bold text-xl tracking-tight text-brand-navy dark:text-white">Vansh S.</span>
              <span className="text-sm font-medium text-brand-slate dark:text-gray-400">Cloud and Data Engineer</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link key={link.name} href={link.href} className={item}>{link.name}</Link>
            ))}
            <button type="button" onClick={() => setBriefOpen(true)} className={item}>Recruiter Brief</button>
            <a href={PERSONAL_INFO.resumePdf} target="_blank" rel="noopener noreferrer" className={item}>Resume</a>
            <ThemeToggle />
          </nav>

          <div className="flex items-center gap-2 md:hidden">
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
          <nav aria-label="Main" className="md:hidden flex flex-col px-2 py-3 border-t border-surface-lightBorder dark:border-surface-darkBorder">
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
              Recruiter Brief
            </button>
            <a href={PERSONAL_INFO.resumePdf} target="_blank" rel="noopener noreferrer" className={item}>Resume (PDF)</a>
          </nav>
        )}
      </header>

      <RecruiterBriefModal isOpen={briefOpen} onClose={closeBrief} />
    </>
  );
}
