import React from "react";

/* Same look as the CAD pictures: flat grays, thin dark edges, holes, and bolts. One unit is a tenth of a cqw. */
const INK = "#171a26";
const TOP = "#d3d7e2";
const FRONT = "#aab0c0";
const DARK = "#7f8598";

const bolt = (x: number, y: number) => (
  <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
    <circle r="9" fill={DARK} />
    <path d="M4.6 0 2.3 4h-4.6L-4.6 0l2.3-4h4.6z" fill={INK} stroke="none" />
  </g>
);

const holes = Array.from({ length: 4 }, (_, row) => Array.from({ length: 11 - (row % 2) }, (_, i) => [66 + i * 17 + (row % 2) * 8.5, 627 + row * 14.5])).flat();

/** The TV around the screen, the antenna, and the aluminum beam it stands on. */
export function TvBody() {
  return (
    <svg className="tv-body" viewBox="-40 -130 920 910" aria-hidden="true">
      <g stroke={INK} strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">
        {/* Antenna */}
        <g fill="none">
          <path d="M268 12 128-112M292 12 452-96" strokeWidth="9" />
          <path d="M268 12 128-112M292 12 452-96" stroke={TOP} strokeWidth="3.6" />
        </g>
        <circle cx="126" cy="-114" r="8" fill="#f0a818" />
        <circle cx="454" cy="-98" r="8" fill="#f0a818" />
        <path d="M236 26c0-30 20-44 44-44s44 14 44 44z" fill="#3a4052" />
        <ellipse cx="280" cy="27" rx="52" ry="9" fill="#4c5367" />

        {/* Beam with its slots */}
        <path d="M-22 722H862L878 738H-38z" fill={TOP} />
        <path d="M-38 738H878V776H-38z" fill={FRONT} />
        <path d="M-38 751H878M-38 763H878" strokeWidth="2.4" />
        <path d="M-38 751H878V763H-38z" fill="#555c70" />
        {[20, 420, 620].map((x) => <path key={x} d={`M${x} 746h40v22h-40z`} fill={DARK} />)}
        {[40, 440, 640].map((x) => bolt(x, 757))}

        {/* Feet */}
        <path d="M84 700h86l-8 28H92zM640 700h86l-8 28h-70z" fill="#2b3040" />

        {/* Case */}
        <path d="M52 8H758L810 46H0z" fill={TOP} />
        <path d="M108 20h74M102 28h80" strokeWidth="2.4" />
        <rect x="0" y="45" width="810" height="657" rx="20" fill={FRONT} />
        <path d="M0 612H810" strokeWidth="2.4" />

        {/* Recess for the screen */}
        <rect x="36" y="56" width="738" height="546" rx="38" fill="#5a6073" />
        <path d="M47 591 70 568H740L763 591Q752 602 736 602H74Q58 602 47 591z" fill={TOP} />
        <path d="M47 67 70 92M763 67 740 92" strokeWidth="2.4" />
        {[[19, 64], [791, 64], [19, 594], [791, 594]].map(([x, y]) => bolt(x, y))}

        {/* Speaker */}
        {holes.map(([x, y]) => <circle key={`${x} ${y}`} cx={x} cy={y} r="4" fill={INK} stroke="none" />)}

        {/* Label tape */}
        <g transform="rotate(-1.6 380 655)">
          <rect x="272" y="636" width="232" height="38" rx="3" fill="#1d2130" />
          <text x="389" y="663" textAnchor="middle" fill="#ffffff" stroke="none" fontSize="22" fontWeight="700" letterSpacing="2">PROJECT RING0</text>
        </g>

        {/* Volume */}
        <circle cx="716" cy="657" r="26" fill={DARK} />
        <circle cx="716" cy="657" r="17" fill="#3a4052" />
        <path d="M716 657 727 645" stroke="#ffffff" />

        {/* Places the channel dial points at */}
        {Array.from({ length: 9 }, (_, i) => {
          const a = ((i * 30 - 120) * Math.PI) / 180;
          const at = (r: number) => `${(603 + Math.sin(a) * r).toFixed(1)} ${(659 - Math.cos(a) * r).toFixed(1)}`;
          return <path key={i} d={`M${at(37)}L${at(42)}`} strokeWidth="3" />;
        })}
      </g>
    </svg>
  );
}

/** Turns to the channel that is on. */
export function TvDial({ channel }: { channel: number }) {
  return (
    <button type="button" className="tv-dial" aria-label="Next channel" onClick={() => window.dispatchEvent(new Event("tv-next"))}>
      <svg viewBox="-34 -34 68 68" aria-hidden="true" style={{ rotate: `${channel * 30 - 120}deg` }}>
        <circle r="31" fill="#f0a818" stroke={INK} strokeWidth="3.2" />
        <path d="M-8-29.5V28Q0 31 8 28V-29.5Q0-32-8-29.5z" fill="#ffc64a" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M0-26V-10" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      </svg>
    </button>
  );
}
