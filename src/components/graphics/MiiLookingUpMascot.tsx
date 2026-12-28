"use client";

import React, { useState } from "react";
import Image from "next/image";

const THOUGHTS = [
  "Is it the code or the wiring?",
  "What if the drivetrain had its own Terraform module?",
  "Clock jitter. It's always clock jitter.",
];

export function MiiLookingUpMascot({ className = "" }: { className?: string }) {
  const [index, setIndex] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setIndex((i) => (i + 1) % THOUGHTS.length)}
      aria-label="Show another thought"
      className={`w-[320px] max-w-full flex flex-col items-center select-none ${className}`}
    >
      <span className="min-h-[4.5rem] flex items-center px-5 py-3 rounded-2xl bg-surface-light dark:bg-surface-dark border-2 border-brand-navy dark:border-brand-amber text-base font-semibold text-center text-brand-navy dark:text-white">
        {THOUGHTS[index]}
      </span>
      <span aria-hidden="true" className="flex flex-col items-center gap-1 my-2">
        <span className="w-2.5 h-2.5 rounded-full bg-brand-navy dark:bg-brand-amber" />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-navy dark:bg-brand-amber" />
      </span>
      <Image
        src="/images/mii-looking-up.png"
        alt="Vansh's Mii looking up at a thought bubble"
        width={280}
        height={320}
        className="w-56 h-64 sm:w-60 sm:h-72 object-contain"
      />
    </button>
  );
}
