import React from "react";
import Link from "next/link";
import { ExplodedDrawing, ExplodedView } from "@/components/visuals/ExplodedView";
import { ROVER_ASSEMBLED, ROVER_PARTS } from "@/data/roverParts";

const ROVER: ExplodedDrawing = {
  parts: ROVER_PARTS,
  sheet: "/images/projects/rover-parts.webp?v=2",
  whole: { src: "/images/projects/rover-assembled.webp?v=2", ...ROVER_ASSEMBLED },
  anchor: "base",
  maxZoom: 1.9,
  frame: { left: -70, top: -10, width: 970, height: 930 },
  start: {
    claw: 0, act30a: 0.02, act30b: 0.02, act50: 0.06, uparm: 0.06, aservo: 0.08, lowarm: 0.12,
    bucket: 0.02, trackL: 0.1, trackR: 0.1, cover: 0.16, battery: 0.16, linkarm: 0.2, bservo: 0.22,
    camera: 0.2, driver: 0.28, boards: 0.28, plate: 0.32, sservo: 0.38, ring: 0.42,
    wheelFL: 0.2, wheelBL: 0.2, wheelFR: 0.2, wheelBR: 0.2,
    mplateFL: 0.28, mplateBL: 0.28, mplateFR: 0.28, mplateBR: 0.28,
    motorFL: 0.36, motorBL: 0.36, motorFR: 0.36, motorBR: 0.36,
  },
  labels: [
    { text: "Collection bucket", x: 390, y: 58, align: "left", line: [378, 58, 312, 66], small: true },
    { text: "Shoulder servo", x: 520, y: 178, align: "center", line: [520, 194, 520, 234] },
    { text: "Claw", x: 806, y: 278, align: "center", line: [806, 298, 806, 338], small: true },
    { text: "Motor drivers", x: 76, y: 474, align: "right", mine: true, line: [88, 473, 194, 467] },
    { text: "Teensy 4.0", x: 418, y: 378, align: "center", mine: true, line: [418, 394, 418, 446] },
    { text: "Slewing ring", x: 122, y: 606, align: "right", line: [134, 606, 180, 612] },
    { text: "Drive motors", x: 500, y: 800, align: "center", line: [488, 784, 444, 726] },
  ],
  alt: "CAD drawing of the rover coming apart into its bucket, arm, claw, electronics, turning ring, motors, and wheels",
};

export function RoverExploded() {
  return (
    <ExplodedView drawing={ROVER} flip>
      <h3 className="text-2xl sm:text-4xl font-display font-bold tracking-tight leading-tight text-brand-navy dark:text-white">
        Excavation rover
      </h3>
      <p className="mt-3 sm:mt-5 text-base sm:text-lg font-semibold text-brand-navy dark:text-white">
        I led the three-person controls subteam.
      </p>
      <p className="mt-3 sm:mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        We built its Teensy 4.0 control system: the radio link, a cutoff that stops a stalled motor, and separate
        14.8&nbsp;V and 5&nbsp;V power.
      </p>
      <p className="hidden sm:block mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        The UMass ASME team designed and 3D-printed the rover for the 2026 IAM3D competition. It fits in a 30&nbsp;cm
        cube, and its upper body turns like an excavator&apos;s.
      </p>
      <p className="hidden sm:block mt-5 text-base max-w-prose text-brand-slate dark:text-gray-300">
        <span className="font-semibold text-accent">Orange labels</span> mark my subteam&apos;s electronics.
      </p>
      <p className="mt-2 sm:mt-6">
        <Link href="/projects/asme-mechatronics/" className="text-link">Read the case study</Link>
      </p>
    </ExplodedView>
  );
}
