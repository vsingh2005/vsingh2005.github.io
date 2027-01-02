import React from "react";
import { FitTitle } from "@/components/ui/FitTitle";
import Link from "next/link";
import { TurbineMedia } from "@/components/visuals/ProjectMedia";
import { ExplodedDrawing, ExplodedView } from "@/components/visuals/ExplodedView";
import { TURBINE_PARTS } from "@/data/turbineParts";
import { TURBINE_ROTOR } from "@/data/turbineRotor";

const LED = "My subteam's electronics run off this.";

const TURBINE: ExplodedDrawing = {
  notes: [
    { title: "Generator", ids: ["gen"], text: "The rotor turns it, and it makes three-phase AC. Our electronics turn that into DC. It also reports how fast it's spinning.", role: LED },
    { title: "Slip ring", ids: ["bearing"], text: "Keeps an electrical connection across a joint that turns, so the wires don't twist." },
    { title: "Cover and tail fin", ids: ["cover"], text: "The cover closes over the generator. The fin on top catches the wind and turns the whole head to face it, with no motor." },
    { title: "Nacelle", ids: ["tray", "trayNear", "trayFront"], text: "The housing at the top of the tower. It holds the generator and the slip ring." },
    { title: "Turning bearing", ids: ["outer", "inner", "flange"], text: "Lets the nacelle swing around on top of the tower when the wind changes direction." },
    { title: "Tower", ids: ["tower"], text: "Aluminum 6061, cut and machined to fit. The real one is taller than this drawing." },
    { title: "Base", ids: ["base", "baseFront"], text: "The foot that the tower stands on." },
  ],
  parts: TURBINE_PARTS,
  rotor: TURBINE_ROTOR,
  sheet: "/images/projects/turbine-parts.webp?v=3",
  sheetSize: [2600, 2200],
  anchor: "tray",
  maxZoom: 1.6,
  frame: { left: -365, top: -492, width: 810, height: 922 },
  start: {
    sleeve: 0.1,
    cover: 0, gen: 0.14, bearing: 0.24,
    base: 0.1, baseFront: 0.1, tower: 0.2, flange: 0.3, outer: 0.36, inner: 0.4,
    tray: 0, trayNear: 0, trayFront: 0,
  },
  labels: [
    { text: "Tail fin", x: 128, y: -448, align: "right", line: [138, -448, 180, -433] },
    { text: "Cover", x: 20, y: -363, align: "right", line: [30, -363, 62, -356] },
    { text: "Generator", x: 300, y: -232, align: "left", line: [290, -232, 242, -232], small: true },
    { text: "Slip ring", x: -14, y: -178, align: "right", line: [-4, -178, 30, -178] },
    { text: "Nacelle", x: 282, y: -36, align: "left", line: [272, -36, 234, -36], small: true },
    { text: "Blades", x: -147, y: -176, align: "center", line: [-147, -162, -147, -152], small: true },
    { text: "Nose cone", x: -185, y: 130, align: "center", line: [-185, 116, -185, 106] },
    { text: "Turning bearing", x: 232, y: 24, align: "left", line: [222, 24, 184, 14] },
    { text: "Tower", x: 214, y: 190, align: "left", line: [204, 190, 162, 190], small: true },
    { text: "Base", x: 232, y: 372, align: "left", line: [222, 372, 190, 372] },
  ],
  alt: "CAD drawing of the wind turbine coming apart into its blades, nose cone, slip ring, generator, nacelle, cover with tail fin, turning bearing, tower, and base",
};

export function TurbineExploded() {
  return (
    <ExplodedView id="turbine" drawing={TURBINE} flip media={<TurbineMedia />}>
      <FitTitle name="turbine" />
      <p className="mt-3 sm:mt-5 text-lg sm:text-xl xl:text-2xl font-semibold text-brand-navy dark:text-white">
        2nd place in presentation, at the 2026 Collegiate Wind Competition.
      </p>
      <p className="mt-3 sm:mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        I led the electrical subteam. Our electronics rectify the generator&apos;s three-phase AC to DC, regulate the
        voltage as the wind changes, and brake the rotor with relays in an emergency.
      </p>
      <p className="short-hide tall-only hidden sm:block mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        The U.S. Department of Energy runs the competition. The tail fin turns the turbine into the wind by itself.
      </p>
      <p className="mt-2 sm:mt-6">
        <Link href="/projects/doe-wind-turbine/" className="text-link">See the electronics</Link>
      </p>
    </ExplodedView>
  );
}
