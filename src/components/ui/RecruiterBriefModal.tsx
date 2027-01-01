"use client";

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface RecruiterBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RecruiterBriefModal({ isOpen, onClose }: RecruiterBriefModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const brief = PERSONAL_INFO.recruiterBrief;

  // A native dialog gives us Escape, focus trapping, and focus return.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const label = "text-base font-bold text-brand-navy dark:text-white";
  const text = "text-base leading-relaxed text-brand-slate dark:text-gray-300";

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby="brief-title"
      className="w-[calc(100%-2rem)] max-w-2xl max-h-[85vh] p-0 rounded-xl bg-white dark:bg-surface-darkCard text-brand-navy dark:text-white backdrop:bg-black/80"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="brief-title" className="text-3xl font-display font-bold tracking-tight">{PERSONAL_INFO.name}</h2>
            <p className={`mt-1 ${text}`}>BS Computer Engineering &apos;26, MS Business Analytics &apos;27, UMass Amherst</p>
          </div>
          <button type="button" onClick={onClose} className="p-2 -mr-2 rounded-xl" aria-label="Close recruiter brief">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={PERSONAL_INFO.resumePdf} target="_blank" rel="noopener noreferrer" className="btn-primary">Resume (PDF)</a>
          <a href="/#contact" onClick={onClose} className="text-link">Send me a message</a>
        </div>

        <dl className="mt-8 space-y-6">
          <div>
            <dt className={label}>Availability</dt>
            <dd className={text}>{brief.availability}. {brief.workAuth}.</dd>
          </div>
          <div>
            <dt className={label}>Location</dt>
            <dd className={text}>{brief.relocation}</dd>
          </div>
          <div>
            <dt className={label}>Roles I&apos;m looking for</dt>
            <dd className={text}>
              <ul>{brief.targetRoles.map((role) => <li key={role}>{role}</li>)}</ul>
            </dd>
          </div>
          <div>
            <dt className={label}>Results</dt>
            <dd className={text}>
              <ul className="space-y-2">
                {brief.flagshipWins.map((win) => (
                  <li key={win.headline}>
                    <strong className="text-brand-navy dark:text-white">{win.metric}, {win.headline}.</strong> {win.detail}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className={label}>Stack</dt>
            <dd className={text}>
              <ul>
                {brief.coreStack.map((g) => (
                  <li key={g.category}>{g.category}: {g.items.join(", ")}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </dialog>
  );
}
