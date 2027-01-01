import React from "react";
import { FitTitle } from "@/components/ui/FitTitle";
import Link from "next/link";
import { TurbineMedia } from "@/components/visuals/ProjectMedia";
import { ExplodedDrawing, ExplodedView } from "@/components/visuals/ExplodedView";
import { TURBINE_PARTS } from "@/data/turbineParts";
import { TURBINE_ROTOR } from "@/data/turbineRotor";

const TURBINE: ExplodedDrawing = {
  parts: TURBINE_PARTS,
  rotor: TURBINE_ROTOR,
  sheet: "/images/projects/turbine-parts.webp?v=2",
  anchor: "tray",
  maxZoom: 1.6,
  frame: { left: -365, top: -492, width: 810, height: 922 },
  start: {
    sleeve: 0.1,
    cover: 0, gen: 0.14, bearing: 0.24,
    base: 0.1, tower: 0.2, flange: 0.3, outer: 0.36, inner: 0.4,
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
        2nd place in presentation.
      </p>
      <p className="mt-3 sm:mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        I led the electrical subteam. Our electronics rectify the generator&apos;s three-phase AC to DC, regulate the
        voltage as the wind changes, and brake the rotor with relays in an emergency.
      </p>
      <p className="hidden sm:block mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        We built it for the U.S. Department of Energy&apos;s 2026 Collegiate Wind Competition. The tail fin gives it
        passive yaw, so it turns into the wind by itself.
      </p>
      <p className="short-hide hidden sm:block mt-5 text-base max-w-prose text-brand-slate dark:text-gray-300">
        The real tower is taller than this one.
      </p>
      <p className="mt-2 sm:mt-6">
        <Link href="/projects/doe-wind-turbine/" className="text-link">See the electronics</Link>
      </p>
    </ExplodedView>
  );
}
