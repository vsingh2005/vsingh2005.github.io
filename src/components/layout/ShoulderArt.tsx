import React from "react";

// Small flat drawings for the sides of the project pages. Every picture is drawn around its own middle.

export type JourneyKind = "mail" | "qubits" | "food" | "notes" | "trail" | "spark" | "mine";

interface Journey {
  swing: number; // how tall one bend of the path is
  turn: "along" | "lean" | "none"; // how the traveler stands on the path
  line: "dots" | "steps" | "rails" | "solid";
  drawn?: boolean; // the path shows only after the traveler has passed
  aside?: boolean; // the things stand beside the path, inside the bend
  rider: React.ReactNode;
  things: React.ReactNode[];
}

const INK = "#1d2433";

const Art = ({ size = 104, children, className = "" }: { size?: number; children: React.ReactNode; className?: string }) => (
  <svg viewBox="-60 -60 120 120" width={size} className={`overflow-visible ${className}`}>{children}</svg>
);

const Tag = ({ children }: { children: string }) => (
  <g className="thing-tag" transform="translate(0 62)">
    <rect x={-children.length * 5.4 - 12} y="-14" width={children.length * 10.8 + 24} height="28" rx="14" fill="#f2d21f" />
    <text textAnchor="middle" y="6" fontSize="17" fontWeight="700" fill={INK}>{children}</text>
  </g>
);

// Docs pipeline: a paper plane brings the pages from one place to the next.
const Sheet = ({ tint, children }: { tint: string; children: React.ReactNode }) => (
  <Art>
    <path d="M-34 -44H16L34 -26V44H-34Z" fill="#ffffff" stroke={tint} strokeWidth="5" strokeLinejoin="round" />
    <path d="M16 -44V-26H34" fill="none" stroke={tint} strokeWidth="5" strokeLinejoin="round" />
    {children}
  </Art>
);
const MAIL = [
  <Sheet key="a" tint="#3b6ef0"><path d="M-20 -14H12M-20 2H20M-20 18H20M-20 32H4" stroke="#3b6ef0" strokeWidth="5" strokeLinecap="round" /></Sheet>,
  <Art key="b">
    <path d="M-38 30H36A21 21 0 0 0 40 -11A28 28 0 0 0 -8 -26A22 22 0 0 0 -40 -12A21 21 0 0 0 -38 30Z" fill="#ffffff" stroke="#3b6ef0" strokeWidth="5" />
    <path d="M0 20V-6M-12 5L0 -7L12 5" fill="none" stroke="#ff5722" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </Art>,
  <Sheet key="c" tint="#35a06f"><path d="M-16 8L-4 20L20 -8" fill="none" stroke="#35a06f" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></Sheet>,
  <Art key="d">
    <g className="thing-gear">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x="-8" y="-46" width="16" height="20" rx="4" transform={`rotate(${a})`} fill="#ff8a5c" />)}
      <circle r="33" fill="#ff8a5c" />
      <circle r="13" className="thing-hole" />
    </g>
  </Art>,
];
const Plane = (
  <Art size={100}>
    <path d="M0 50L-44 -36L0 -18L44 -36Z" fill="#ffffff" stroke="#3b6ef0" strokeWidth="5" strokeLinejoin="round" />
    <path d="M0 50V-18L-14 -24Z" fill="#a9c3ff" stroke="#3b6ef0" strokeWidth="5" strokeLinejoin="round" />
  </Art>
);

// Quantum network: an atom runs through the gates of a circuit.
const Gate = ({ name, tint }: { name: string; tint: string }) => (
  <Art>
    <rect x="-36" y="-36" width="72" height="72" rx="18" fill={tint} />
    <text textAnchor="middle" y="16" fontSize="46" fontWeight="800" fill="#ffffff">{name}</text>
  </Art>
);
const QUBITS = [
  <Gate key="h" name="H" tint="#5b3fd6" />,
  <Art key="s">
    <circle r="40" fill="#e7dfff" stroke="#8b6df2" strokeWidth="5" />
    <ellipse rx="40" ry="13" fill="none" stroke="#8b6df2" strokeWidth="3.5" strokeDasharray="5 6" />
    <g className="thing-gear"><path d="M0 0L20 -24" stroke="#ff5722" strokeWidth="7" strokeLinecap="round" /><circle cx="21" cy="-25" r="7" fill="#ff5722" /></g>
    <circle r="5" fill={INK} />
  </Art>,
  <Gate key="x" name="X" tint="#e0407a" />,
  <Gate key="z" name="Z" tint="#1f8fb8" />,
  <Art key="c">
    <circle r="34" fill="#ffb02e" />
    <path d="M-34 0H34M0 -34V34" stroke="#ffffff" strokeWidth="8" />
  </Art>,
];
const Atom = (
  <Art size={116}>
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <ellipse rx="48" ry="17" fill="none" stroke="#8b6df2" strokeWidth="4" />
        <circle r="6.5" fill="#ffb02e" className="atom-dot" style={{ animationDelay: `${a / -50}s` }} />
      </g>
    ))}
    <circle r="12" fill="#ff5722" />
  </Art>
);

// Food waste camera: the camera's frame finds the food.
const FOOD = [
  <Art key="apple">
    <path d="M0 -20C-22 -38 -46 -18 -40 12C-36 34 -18 46 0 38C18 46 36 34 40 12C46 -18 22 -38 0 -20Z" fill="#ef4a3c" />
    <path d="M0 -20C0 -32 4 -40 12 -46" fill="none" stroke="#7a4a22" strokeWidth="6" strokeLinecap="round" />
    <path d="M8 -34C16 -48 32 -46 38 -40C30 -28 16 -28 8 -34Z" fill="#4caf50" />
    <path d="M-26 -4C-26 -14 -20 -20 -12 -20" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
    <Tag>Apple</Tag>
  </Art>,
  <Art key="orange">
    <circle r="40" cy="2" fill="#ff9a2e" /><path d="M0 -38C4 -52 20 -56 32 -48C26 -36 12 -32 0 -38Z" fill="#4caf50" />
    <path d="M-25 -6A27 27 0 0 1 -8 -24" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
    <g fill="#e07d12"><circle cx="8" cy="14" r="2.5" /><circle cx="18" cy="2" r="2.5" /><circle cx="-4" cy="26" r="2.5" /></g>
    <Tag>Orange</Tag>
  </Art>,
  <Art key="pear">
    <path d="M0 -40C14 -40 17 -26 19 -12C22 2 36 8 36 24C36 40 20 48 0 48C-20 48 -36 40 -36 24C-36 8 -22 2 -19 -12C-17 -26 -14 -40 0 -40Z" fill="#b5d334" />
    <path d="M0 -40C0 -48 3 -54 9 -58" fill="none" stroke="#7a4a22" strokeWidth="6" strokeLinecap="round" />
    <path d="M-24 22C-24 14 -18 10 -13 6" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
    <Tag>Pear</Tag>
  </Art>,
  <Art key="banana">
    <path d="M-38 -26C-34 16 -4 40 40 26C44 22 42 16 38 15C8 18 -14 2 -24 -32C-28 -36 -38 -34 -38 -26Z" fill="#ffd93b" />
    <path d="M-38 -27C-40 -38 -30 -42 -24 -33Z" fill="#7a4a22" /><path d="M36 15L44 20L39 27Z" fill="#7a4a22" />
    <Tag>Banana</Tag>
  </Art>,
  <Art key="grapes">
    <path d="M0 -34V-54" stroke="#7a4a22" strokeWidth="6" strokeLinecap="round" /><path d="M2 -42C12 -56 30 -54 36 -46C28 -36 12 -34 2 -42Z" fill="#4caf50" />
    <g fill="#8d4fd0">{[[-26, -20], [0, -22], [26, -20], [-13, 0], [13, 0], [0, 21]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="15" />)}</g>
    <g fill="#ffffff" opacity="0.5">{[[-30, -25], [-4, -27], [22, -25], [-17, -5], [9, -5], [-4, 16]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" />)}</g>
    <Tag>Grapes</Tag>
  </Art>,
];
const Finder = (
  <Art size={122}>
    <path d="M-52 -30V-44A8 8 0 0 1 -44 -52H-30M30 -52H44A8 8 0 0 1 52 -44V-30M52 30V44A8 8 0 0 1 44 52H30M-30 52H-44A8 8 0 0 1 -52 44V30" fill="none" stroke="#2fbf71" strokeWidth="7" strokeLinecap="round" />
    <path className="finder-scan" d="M-44 0H44" stroke="#2fbf71" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
  </Art>
);

// Notepad: a pencil draws the line that links the notes.
const Note = ({ tint, lean, children }: { tint: string; lean: number; children: React.ReactNode }) => (
  <Art size={116}>
    <g transform={`rotate(${lean})`}>
      <path d="M-42 -42H42V24L24 42H-42Z" fill={tint} /><path d="M42 24H24V42Z" fill="#000000" opacity="0.18" />
      <circle cy="-38" r="8" fill="#ff5722" />
      <g fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">{children}</g>
    </g>
  </Art>
);
const NOTES = [
  <Note key="a" tint="#ffe066" lean={-6}><path d="M-26 -12H26M-26 4H18M-26 20H6" /></Note>,
  <Note key="b" tint="#8fd3ff" lean={5}><path d="M-6 8L8 -6M-2 -10L6 -18A11 11 0 0 1 22 -2L14 6M2 12L-6 20A11 11 0 0 1 -22 4L-14 -4" /></Note>,
  <Note key="c" tint="#ffb3c9" lean={-4}><path d="M-26 -10L-20 -4L-10 -16M0 -10H26M-26 14L-20 20L-10 8M0 14H26" /></Note>,
  <Note key="d" tint="#b6ec9b" lean={7}><path d="M0 22C-34 0 -22 -24 -8 -20C-2 -18 0 -12 0 -10C0 -12 2 -18 8 -20C22 -24 34 0 0 22Z" /></Note>,
];
const Pencil = (
  <Art size={120}>
    <g transform="rotate(38)">
      <path d="M0 0L-10 -24H10Z" fill="#f3d3a7" /><path d="M0 0L-4 -10H4Z" fill={INK} />
      <rect x="-10" y="-74" width="20" height="50" fill="#ffb02e" /><path d="M-3 -74V-24M4 -74V-24" stroke="#d98a12" strokeWidth="3" />
      <rect x="-10" y="-82" width="20" height="9" fill="#b9c0cc" /><path d="M-10 -82V-90A6 6 0 0 1 -4 -96H4A6 6 0 0 1 10 -90V-82Z" fill="#ff7a90" />
    </g>
  </Art>
);

// Hacked website: a magnifying glass follows the tracks from file to file, and finds the bugs.
const File = ({ bad = false }: { bad?: boolean }) => (
  <Art>
    <path d="M-34 -44H16L34 -26V44H-34Z" fill={bad ? "#ffd9d3" : "#ffffff"} stroke={bad ? "#e23d2c" : "#7f8aa0"} strokeWidth="5" strokeLinejoin="round" />
    <path d="M-10 -12L-22 0L-10 12M10 -12L22 0L10 12" fill="none" stroke={bad ? "#e23d2c" : "#7f8aa0"} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    {bad && <text textAnchor="middle" y="38" fontSize="24" fontWeight="800" fill="#e23d2c">!</text>}
  </Art>
);
const Bug = (
  <Art>
    <g className="thing-bug">
      <path d="M-22 -16L-42 -28M-26 4H-48M-22 22L-40 36M22 -16L42 -28M26 4H48M22 22L40 36M-8 -36L-18 -52M8 -36L18 -52" stroke="#8a1f16" strokeWidth="6" strokeLinecap="round" />
      <circle cy="-26" r="15" fill="#8a1f16" /><ellipse cy="8" rx="26" ry="32" fill="#e23d2c" />
      <path d="M0 -22V40" stroke="#8a1f16" strokeWidth="5" /><circle cx="-12" cy="2" r="5" fill="#8a1f16" /><circle cx="12" cy="2" r="5" fill="#8a1f16" /><circle cx="-9" cy="20" r="4" fill="#8a1f16" /><circle cx="9" cy="20" r="4" fill="#8a1f16" />
    </g>
  </Art>
);
const TRAIL = [
  <File key="a" />,
  <React.Fragment key="b">{Bug}</React.Fragment>,
  <File key="c" bad />,
  <Art key="d">
    <path d="M0 -46L38 -32V0C38 24 20 40 0 48C-20 40 -38 24 -38 0V-32Z" fill="#35a06f" />
    <path d="M-16 0L-4 13L18 -12" fill="none" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
  </Art>,
];
const Lens = (
  <Art size={122}>
    <path d="M30 30L54 54" stroke="#ffb02e" strokeWidth="14" strokeLinecap="round" />
    <circle r="40" fill="#bfe3ff" opacity="0.35" /><circle r="40" fill="none" stroke="#3b82c4" strokeWidth="8" />
    <path d="M-26 -8A27 27 0 0 1 -8 -26" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
  </Art>
);

// Teaching electronics: a spark runs down the wire, and every part it passes comes on.
const Led = ({ tint }: { tint: string }) => (
  <Art>
    <path d="M-9 20V46M9 20V38" stroke="#9aa4b5" strokeWidth="5" strokeLinecap="round" />
    <circle cy="-8" r="46" fill={tint} className="thing-glow" />
    <path d="M-24 16V-8A24 24 0 0 1 24 -8V16Z" fill={tint} className="thing-lamp" /><rect x="-29" y="12" width="58" height="10" rx="4" fill={tint} className="thing-lamp" />
    <path d="M-12 -8A12 12 0 0 1 0 -20" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
  </Art>
);
const SPARK = [
  <Led key="r" tint="#ff4d3d" />,
  <Art key="chip">
    <path d="M-42 -24H-28M-42 0H-28M-42 24H-28M28 -24H42M28 0H42M28 24H42" stroke="#9aa4b5" strokeWidth="7" strokeLinecap="round" />
    <rect x="-28" y="-40" width="56" height="80" rx="8" fill="#2c3446" stroke="#9aa4b5" strokeWidth="4" /><circle cx="-14" cy="-26" r="5" fill="#9aa4b5" />
    <text textAnchor="middle" y="14" fontSize="19" fontWeight="800" fill="#ffffff">ESP</text>
  </Art>,
  <Led key="g" tint="#36c46f" />,
  <Art key="res">
    <path d="M0 -56V56" stroke="#9aa4b5" strokeWidth="6" strokeLinecap="round" />
    <rect x="-16" y="-36" width="32" height="72" rx="13" fill="#e6c89a" /><path d="M-16 -18H16" stroke="#8a5a2b" strokeWidth="8" /><path d="M-16 -2H16" stroke={INK} strokeWidth="8" /><path d="M-16 14H16" stroke="#e23d2c" strokeWidth="8" />
  </Art>,
  <Led key="b" tint="#3f8cff" />,
  <Art key="servo">
    <rect x="-32" y="-22" width="64" height="52" rx="7" fill="#3f6fd8" /><rect x="-46" y="-8" width="92" height="12" rx="4" fill="#3f6fd8" />
    <g transform="translate(12 -22)"><path className="thing-horn" d="M0 0L-30 -10" stroke="#ffffff" strokeWidth="11" strokeLinecap="round" /><circle r="9" fill="#ffffff" /></g>
  </Art>,
];
const Bolt = (
  <Art size={104}>
    <g className="spark-rays" stroke="#ffb02e" strokeWidth="6" strokeLinecap="round">{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M0 -38V-50" transform={`rotate(${a})`} />)}</g>
    <circle r="31" fill="#ffd93b" /><path d="M6 -24L-13 4H0L-6 24L13 -5H1Z" fill={INK} />
  </Art>
);

// Minecraft server: a cart rolls down the rails, past floating blocks.
const Cube = ({ top, left, right, children }: { top: string; left: string; right: string; children?: React.ReactNode }) => (
  <Art size={112}>
    <path d="M0 -46L40 -23L0 0L-40 -23Z" fill={top} /><path d="M-40 -23L0 0V46L-40 23Z" fill={left} /><path d="M40 -23L0 0V46L40 23Z" fill={right} />
    {children}
  </Art>
);
const gems = (c: string) => <g fill={c}><path d="M-30 -6L-20 0V12L-30 6Z M-14 14L-6 19V29L-14 24Z M10 8L20 2V14L10 20Z M26 -4L33 -8V2L26 6Z" /></g>;
const MINE = [
  <Cube key="a" top="#79c74f" left="#9a6a42" right="#7d5433"><path d="M-40 -23L0 0V11L-10 5V12L-20 6V0L-30 -6V0L-40 -6ZM40 -23L0 0V11L10 5V12L22 4V-2L40 -10Z" fill="#5fae3a" /></Cube>,
  <Cube key="b" top="#b4bac6" left="#8d95a5" right="#727a8b">{gems("#4fd8e8")}</Cube>,
  <Cube key="c" top="#e4bd7f" left="#c79a5b" right="#a97e45"><path d="M-40 -8L0 15L40 -8M-40 8L0 31L40 8" fill="none" stroke="#8a6232" strokeWidth="3" /></Cube>,
  <Cube key="d" top="#b4bac6" left="#8d95a5" right="#727a8b">{gems("#ff5a4a")}</Cube>,
  <Cube key="e" top="#ffe79a" left="#ffc94d" right="#eda92a"><circle cy="-23" r="7" fill="#ffffff" opacity="0.7" /></Cube>,
];
const Cart = (
  <Art size={112}>
    <rect x="-38" y="-46" width="11" height="26" rx="4" fill={INK} /><rect x="27" y="-46" width="11" height="26" rx="4" fill={INK} /><rect x="-38" y="20" width="11" height="26" rx="4" fill={INK} /><rect x="27" y="20" width="11" height="26" rx="4" fill={INK} />
    <rect x="-30" y="-52" width="60" height="104" rx="9" fill="#8d95a5" /><rect x="-21" y="-43" width="42" height="86" rx="5" fill="#3a4254" />
    <rect x="-16" y="-36" width="19" height="19" rx="3" fill="#4fd8e8" /><rect x="-2" y="-14" width="19" height="19" rx="3" fill="#79c74f" /><rect x="-17" y="6" width="19" height="19" rx="3" fill="#ffc94d" /><rect x="3" y="19" width="15" height="15" rx="3" fill="#ff5a4a" />
  </Art>
);

export const JOURNEYS: Record<JourneyKind, Journey> = {
  mail: { swing: 400, turn: "along", line: "dots", rider: Plane, things: MAIL },
  qubits: { swing: 360, turn: "none", line: "solid", rider: Atom, things: QUBITS },
  food: { swing: 340, turn: "none", line: "dots", rider: Finder, things: FOOD },
  notes: { swing: 380, turn: "none", line: "solid", drawn: true, rider: Pencil, things: NOTES },
  trail: { swing: 380, turn: "none", line: "steps", rider: Lens, things: TRAIL },
  spark: { swing: 340, turn: "none", line: "solid", rider: Bolt, things: SPARK },
  mine: { swing: 440, turn: "along", line: "rails", aside: true, rider: Cart, things: MINE },
};
