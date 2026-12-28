"use client";

import React, { useState } from "react";

type Side = { src: string; label: string };

export function CompareSlider({ before, after, alt, width, height }: { before: Side; after: Side; alt: string; width: number; height: number }) {
  const [pos, setPos] = useState(50);
  const tag = "absolute top-3 px-2.5 py-1 rounded bg-brand-charcoal text-white text-sm font-semibold pointer-events-none";

  return (
    <div className="relative overflow-hidden rounded-lg select-none focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-brand-ember">
      <img src={after.src} alt={alt} width={width} height={height} className="block w-full h-auto" draggable={false} />
      <img
        src={before.src}
        alt=""
        width={width}
        height={height}
        className="absolute inset-0 w-full h-full"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        draggable={false}
      />
      <span className={`${tag} left-3`} style={{ opacity: pos > 22 ? 1 : 0 }}>{before.label}</span>
      <span className={`${tag} right-3`} style={{ opacity: pos < 78 ? 1 : 0 }}>{after.label}</span>
      <div className="absolute inset-y-0 w-0.5 -ml-px bg-brand-charcoal pointer-events-none" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-brand-ember text-brand-charcoal flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Compare ${before.label.toLowerCase()} with ${after.label.toLowerCase()}`}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize touch-pan-y"
      />
    </div>
  );
}
