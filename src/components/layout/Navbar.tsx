"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Atom, Blocks, ChevronDown, FileText, GraduationCap, Menu, NotebookPen, ShieldCheck, Trash2, X } from "lucide-react";
import { Shelf } from "@/components/layout/Shelf";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { RecruiterBriefModal } from "@/components/ui/RecruiterBriefModal";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface Entry { slug: string; title: string; subtitle: string }

const toy = (file: string) => <img src={`/images/shelf/${file}.webp`} alt="" />;

// The picture and the color of each project in the menu.
const LOOKS: Record<string, [React.ReactNode, string]> = {
  "asme-mechatronics": [toy("drone"), "#1f4fd1"],
  "doe-wind-turbine": [toy("turbine"), "#b43a0c"],
  "umass-cloud-iac": [<FileText key="i" />, "#a3195b"],
  "quantum-hybrid-nn": [<Atom key="i" />, "#5b3fd6"],
  hacktheherd: [<Trash2 key="i" />, "#0c7552"],
  "stem-embedded-platform": [<GraduationCap key="i" />, "#8a5a00"],
  "security-incident-response": [<ShieldCheck key="i" />, "#b3261e"],
  synccraft: [<Blocks key="i" />, "#2e6b1f"],
  "ringos-notepad": [<NotebookPen key="i" />, "#0b6a86"],
};

// The builds come first in the menu.
const ORDER = Object.keys(LOOKS);

interface Stop { id: string; label: string; href: string; color: string }

const TOP: Stop = { id: "", label: "See my projects", href: "/#projects", color: "#ff5722" };

// Where the button leads, for each section of the home page, from top to bottom.
const STOPS: Stop[] = [
  { id: "docs", label: "Pipeline details", href: "/projects/umass-cloud-iac/", color: "#ff5722" },
  { id: "drone", label: "Drone details", href: "/projects/asme-mechatronics/", color: "#7fa6ff" },
  { id: "turbine", label: "Turbine details", href: "/projects/doe-wind-turbine/", color: "#ffb48a" },
  { id: "rover", label: "Rover details", href: "/projects/asme-mechatronics/", color: "#35c08c" },
  { id: "about", label: "My experience", href: "/experience/", color: "#ff5722" },
  { id: "skills", label: "My experience", href: "/experience/", color: "#ff5722" },
  { id: "contact", label: "All projects", href: "/projects/", color: "#ff5722" },
];

export function Navbar({ projects }: { projects: Entry[] }) {
  const path = usePathname();
  const home = path === "/";
  const bar = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [briefOpen, setBriefOpen] = useState(false);
  const [here, setHere] = useState<Stop>(TOP);
  const closeBrief = useCallback(() => setBriefOpen(false), []);
  const sorted = [...projects].sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug));

  // Any page can open the brief by dispatching this event.
  useEffect(() => {
    const open = () => setBriefOpen(true);
    window.addEventListener("open-recruiter-brief", open);
    return () => window.removeEventListener("open-recruiter-brief", open);
  }, []);

  // Keep the button on the section that is on the screen.
  useEffect(() => {
    setListOpen(false);
    setMenuOpen(false);
    if (!home) return;
    let frame = 0;
    const look = () => {
      frame = 0;
      const eye = window.innerHeight * 0.5;
      let now = TOP;
      for (const stop of STOPS) {
        const top = document.getElementById(stop.id)?.getBoundingClientRect().top;
        if (top !== undefined && top < eye) now = stop;
      }
      setHere(now);
    };
    const queue = () => { frame = frame || requestAnimationFrame(look); };
    look();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [path, home]);

  useEffect(() => {
    if (!listOpen) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setListOpen(false);
      bar.current?.querySelector<HTMLElement>("[aria-controls=project-list]")?.focus();
    };
    const away = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setListOpen(false); };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", away);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", away);
    };
  }, [listOpen]);

  const stop: Stop = home ? here : path === "/projects/" ? { ...TOP, label: "Back to home", href: "/" } : { ...TOP, label: "All projects", href: "/projects/" };
  const at = (name: string) => (home ? here.id === name : path === `/${name}/`);
  const shut = () => { setListOpen(false); setMenuOpen(false); };
  const item =
    "px-2.5 py-2.5 rounded-md text-base font-medium whitespace-nowrap text-left text-brand-navy dark:text-gray-200 hover:underline underline-offset-4 decoration-2 decoration-brand-ember";

  const list = (
    <ul className="project-list">
      {sorted.map((p) => {
        const [picture, color] = LOOKS[p.slug] ?? [<FileText key="i" />, "#52525b"];
        return (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}/`} onClick={shut} aria-current={path === `/projects/${p.slug}/` ? "page" : undefined}>
              <span className="project-picture" style={{ background: color }} aria-hidden="true">{picture}</span>
              <span className="min-w-0">
                <b>{p.title}</b>
                <small>{p.subtitle}</small>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <header ref={bar} className={`shelf-bar ${menuOpen || listOpen ? "is-open" : ""}`}>
        <div className="px-4 sm:px-5 h-[4.5rem] flex items-center justify-between gap-5">
          <div className="shelf-name shrink-0 flex items-center gap-5">
            <Link href="/" className="flex items-center gap-3 leading-tight">
              <span className="shelf-face" aria-hidden="true"><img src="/mii-96.png" alt="" width={96} height={96} /></span>
              <span>
                <span className="block font-display font-extrabold text-xl text-brand-navy dark:text-white">Vansh S.</span>
                <span className="block text-sm font-medium text-brand-slate dark:text-gray-300">Computer Engineer</span>
              </span>
            </Link>
            <Link href={stop.href} onClick={shut} className="shelf-go" style={{ "--go": stop.color } as React.CSSProperties}>
              <span key={stop.label}>{stop.label}</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <div className="shelf-case"><Shelf /></div>

          <div className="hidden lg:flex items-center shrink-0 gap-2.5">
            <nav aria-label="Main" className="shelf-keys">
              <button type="button" aria-expanded={listOpen} aria-controls="project-list" onClick={() => setListOpen(!listOpen)}>
                Projects <ChevronDown aria-hidden="true" className={listOpen ? "rotate-180" : ""} />
              </button>
              <Link href="/#about" onClick={shut} className={at("about") ? "is-here" : ""}>About</Link>
              <Link href="/#contact" onClick={shut} className={at("contact") ? "is-here" : ""}>Contact</Link>
            </nav>
            <a href={PERSONAL_INFO.resumePdf} target="_blank" rel="noopener noreferrer" className="shelf-resume">Resume</a>
            <ThemeToggle />
          </div>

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

        <div id="project-list" className="hidden lg:block" hidden={!listOpen}>
          {listOpen && (
            <div className="project-panel">
              {list}
              <Link href="/projects/" onClick={shut} className="text-link">See all {projects.length} projects on one page</Link>
            </div>
          )}
        </div>

        {menuOpen && (
          <nav aria-label="Main" className="lg:hidden flex flex-col px-2 py-3 max-h-[calc(100svh-6rem)] overflow-y-auto">
            {list}
            <Link href="/#about" onClick={shut} className={item}>About</Link>
            <Link href="/#contact" onClick={shut} className={item}>Contact</Link>
            <button type="button" onClick={() => { shut(); setBriefOpen(true); }} className={item}>Quick summary</button>
            <a href={PERSONAL_INFO.resumePdf} target="_blank" rel="noopener noreferrer" className={item}>Resume (PDF)</a>
          </nav>
        )}
      </header>

      <RecruiterBriefModal isOpen={briefOpen} onClose={closeBrief} />
    </>
  );
}
