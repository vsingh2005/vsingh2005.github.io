import React from "react";
import { FIT_TITLES } from "@/data/fitTitles";

type Name = keyof typeof FIT_TITLES;

/** The stretched "o" of Rover is a tread. The grooves are cut out, so the background shows through. */
function Tread() {
  const { star, height } = FIT_TITLES.rover;
  return (
    <>
      <mask id="tread-grooves" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height={height}>
        <rect width="1000" height={height} fill="#fff" />
        <path className="star-tread" d={star.edge} fill="none" stroke="#000" strokeWidth="26" pathLength="40" strokeDasharray="0.32 0.68" />
      </mask>
      <path d={star.d} mask="url(#tread-grooves)" />
    </>
  );
}

/** The stretched "o" of Drone is a blade guard with a propeller in it, seen from a little above. It turns about an upright axis. */
function Propeller() {
  const { star } = FIT_TITLES.drone;
  const [x, y, w, h] = star.inner;
  const r = w / 2 - 14;
  const flat = (h / 2 - 9) / r;
  // Drawn from straight above: the front edge is nearly straight, the back edge is round.
  const blade = `M${r * 0.1} ${-r * 0.1}C${r * 0.35} ${-r * 0.2} ${r * 0.75} ${-r * 0.17} ${r * 0.97} ${-r * 0.07}Q${r * 1.02} ${r * 0.03} ${r * 0.95} ${r * 0.08}C${r * 0.7} ${r * 0.26} ${r * 0.35} ${r * 0.3} ${r * 0.1} ${r * 0.1}Z`;
  return (
    <>
      <path d={star.d} />
      <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(1 ${flat})`}>
        <g className="star-blades">
          {[0, 120, 240].map((turn) => <path key={turn} d={blade} transform={`rotate(${turn})`} />)}
        </g>
        <circle r={r * 0.15} />
      </g>
    </>
  );
}

/** Wind blows through the stretched "d" of Wind. */
function Gust() {
  const { star } = FIT_TITLES.turbine;
  const [x, y, w, h] = star.inner;
  const mid = y + h / 2;
  const lines = [
    `M${x + 36} ${mid - 7}H${x + w * 0.5}a12.5 12.5 0 1 0 -12.5 -12.5`,
    `M${x + 62} ${mid + 17}H${x + w * 0.85}a15.5 15.5 0 1 0 -15.5 -15.5`,
  ];
  return (
    <>
      <path d={star.d} />
      {lines.map((d, i) => (
        <path key={d} className={`star-gust ${i ? "is-late" : ""}`} d={d} pathLength="1" fill="none" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
      ))}
    </>
  );
}

const STAR = { drone: Propeller, turbine: Gust, rover: Tread };

/** A project name on two lines of equal width, with one letter stretched to get there. On phones it is one line, to save height. */
export function FitTitle({ name }: { name: Name }) {
  const { title, height, d, one } = FIT_TITLES[name];
  const Star = STAR[name];
  return (
    <h3 className="fit-title text-brand-navy dark:text-white">
      <span className="sr-only">{title}</span>
      <svg viewBox={`0 0 1000 ${one.height}`} fill="currentColor" aria-hidden="true" className="lg:hidden"><path d={one.d} /></svg>
      <svg viewBox={`0 0 1000 ${height}`} fill="currentColor" aria-hidden="true" className="hidden lg:block">
        <path d={d} />
        <Star />
      </svg>
    </h3>
  );
}
