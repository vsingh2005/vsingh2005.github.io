import React from "react";
import Link from "next/link";
import { DroneMedia } from "@/components/visuals/ProjectMedia";
import { ExplodedDrawing, ExplodedView } from "@/components/visuals/ExplodedView";
import { DRONE_PARTS } from "@/data/droneParts";
import { DRONE_PROPELLERS } from "@/data/dronePropellers";

const LED = "I led the electronics.";
const PRINTED = "I helped print it.";

const DRONE: ExplodedDrawing = {
  notes: [
    { title: "Battery", ids: ["battery"], text: "A LiPo pack that powers the motors and the electronics.", role: LED },
    { title: "Flight controller", ids: ["stack"], text: "Runs the stabilization loop: it reads the gyro and adjusts all four motor speeds to hold the drone steady.", role: LED },
    { title: "Radio receiver", ids: ["recv"], text: "Picks up the pilot's stick inputs and passes them to the flight controller.", role: LED },
    { title: "Video transmitter", ids: ["chip"], text: "The VTX. It broadcasts the live camera feed to the pilot.", role: LED },
    { title: "FPV camera", ids: ["cam"], text: "The pilot flies from this first-person view.", role: LED },
    { title: "Motors", ids: ["mT", "mL", "mR", "mB"], text: "Brushless motors, one for each propeller.", role: LED },
    { title: "Propellers", ids: ["pT", "pL", "pR", "pB"], text: "Three-blade props. Neighbors counter-rotate, so their torque cancels out and the drone doesn't yaw." },
    { title: "Blade guard", ids: ["gT", "gL", "gR", "gB"], text: "3D-printed prop guards. The first version snapped on and rattled in flight, so these are screwed on.", role: PRINTED },
    { title: "Electronics box", ids: ["holder", "plate"], text: "A modular bay for the electronics. It slides out in one piece, so a new frame needs no rewiring.", role: PRINTED },
    { title: "Payload grabber", ids: ["grabber"], text: "A servo turns a gear on a rack, which closes two compliant printed fingers around the cube. It ran 400+ cycles without wearing out.", role: "I led the electronics and helped print it." },
    { title: "Upper chassis", ids: ["upperB", "upperF"], text: "The top half of the printed frame. It closes over the electronics box.", role: PRINTED },
    { title: "Lower chassis", ids: ["lowerB", "lowerF"], text: "The bottom half of the printed frame, with the four motor arms.", role: PRINTED },
  ],
  parts: DRONE_PARTS,
  spinners: DRONE_PROPELLERS,
  sheet: "/images/projects/drone-parts.webp?v=5",
  maxZoom: 1.5,
  frame: { left: -430, top: -660, width: 860, height: 1025 },
  start: {
    upperB: 0, upperF: 0, battery: 0.06, plate: 0.14, recv: 0.2, stack: 0.2, cam: 0.26, holder: 0.26, chip: 0.26,
    grabber: 0.04, gT: 0.12, gL: 0.12, gR: 0.12, gB: 0.12,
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
    { text: "Payload grabber", x: 100, y: 264, align: "right", line: [108, 259, 122, 246], small: true },
    { text: "Lower chassis", x: -140, y: 92, align: "right", line: [-130, 88, -64, 54] },
  ],
  alt: "CAD drawing of the drone coming apart into its battery, chassis, flight controller, camera, motors, propellers, round blade guards, and two-finger payload grabber",
};

export function DroneExploded() {
  return (
    <ExplodedView drawing={DRONE} media={<DroneMedia />}>
      <h3 className="text-4xl sm:text-5xl xl:text-7xl font-display font-bold tracking-tight leading-none text-brand-navy dark:text-white">
        Payload drone
      </h3>
      <p className="mt-3 sm:mt-5 text-lg sm:text-xl xl:text-2xl font-semibold text-brand-navy dark:text-white">
        2nd place globally, against 40+ universities.
      </p>
      <p className="mt-3 sm:mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        It&apos;s a 3D-printed FPV quadcopter with a servo-driven grabber that can pick up a one-inch cube and fly off with it. I built it with the UMass
        ASME team for IAM3D 2025.
      </p>
      <p className="exploded-extra hidden sm:block mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        All the electronics live in one box that slides into the chassis. If the frame broke, we could swap it without
        rewiring anything.
      </p>
      <p className="mt-2 sm:mt-6">
        <Link href="/projects/asme-mechatronics/" className="text-link">Read the case study</Link>
      </p>
    </ExplodedView>
  );
}
