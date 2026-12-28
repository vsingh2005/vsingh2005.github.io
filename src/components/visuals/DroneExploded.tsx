import React from "react";
import Link from "next/link";
import { ExplodedDrawing, ExplodedView } from "@/components/visuals/ExplodedView";
import { DRONE_PARTS } from "@/data/droneParts";

const DRONE: ExplodedDrawing = {
  parts: DRONE_PARTS,
  sheet: "/images/projects/drone-parts.webp?v=2",
  maxZoom: 1.5,
  frame: { left: -430, top: -660, width: 860, height: 905 },
  start: {
    upperB: 0, upperF: 0, battery: 0.06, plate: 0.14, recv: 0.2, stack: 0.2, cam: 0.26, holder: 0.26, chip: 0.26,
    gT: 0.12, gL: 0.12, gR: 0.12, gB: 0.12,
    pT: 0.28, pL: 0.28, pR: 0.28, pB: 0.28, mT: 0.38, mL: 0.38, mR: 0.38, mB: 0.38,
  },
  labels: [
    { text: "Battery", x: -290, y: -588, align: "right", line: [-280, -588, -249, -588], small: true },
    { text: "Upper chassis", x: 158, y: -590, align: "left", line: [148, -590, 112, -590] },
    { text: "Radio receiver", x: -238, y: -419, align: "right", line: [-228, -419, -196, -419] },
    { text: "Flight controller", x: 108, y: -378, align: "left", line: [98, -378, 48, -378], small: true },
    { text: "FPV camera", x: 214, y: -287, align: "left", line: [204, -287, 164, -287] },
    { text: "Video transmitter", x: -120, y: -262, align: "right", line: [-110, -262, -38, -268] },
    { text: "Propellers", x: 212, y: -196, align: "center", line: [212, -180, 212, -152] },
    { text: "Blade guard", x: 302, y: 78, align: "center", line: [302, 60, 302, 32], small: true },
    { text: "Lower chassis", x: -140, y: 92, align: "right", line: [-130, 88, -64, 54] },
  ],
  alt: "CAD drawing of the drone coming apart into its battery, chassis, flight controller, camera, motors, propellers, and round blade guards",
};

export function DroneExploded() {
  return (
    <ExplodedView drawing={DRONE}>
      <h3 className="text-2xl sm:text-4xl font-display font-bold tracking-tight leading-tight text-brand-navy dark:text-white">
        Payload drone
      </h3>
      <p className="mt-3 sm:mt-5 text-base sm:text-lg font-semibold text-brand-navy dark:text-white">
        2nd place globally, against 40+ universities.
      </p>
      <p className="mt-3 sm:mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        A 3D-printed racing drone that picks up a one-inch cube and carries it, built with the UMass ASME team for the
        2025 IAM3D competition.
      </p>
      <p className="hidden sm:block mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        The electronics sit in a box that slides into the chassis, so a broken frame can be swapped without rewiring the
        drone.
      </p>
      <p className="hidden sm:block mt-5 text-base max-w-prose text-brand-slate dark:text-gray-300">
        The payload grabber isn&apos;t shown.
      </p>
      <p className="mt-2 sm:mt-6">
        <Link href="/projects/asme-mechatronics/" className="text-link">Read the case study</Link>
      </p>
    </ExplodedView>
  );
}
