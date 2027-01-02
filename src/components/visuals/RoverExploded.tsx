import React from "react";
import { FitTitle } from "@/components/ui/FitTitle";
import Link from "next/link";
import { RoverMedia } from "@/components/visuals/ProjectMedia";
import { ExplodedDrawing, ExplodedView } from "@/components/visuals/ExplodedView";
import { ROVER_JAWS, ROVER_PARTS } from "@/data/roverParts";

const LED = "Part of my subteam's control system.";

const ROVER: ExplodedDrawing = {
  notes: [
    { title: "Claw", ids: ["claw"], text: "It curls under a load and holds it, while the sand falls out through the holes. Small spikes on the edges help it dig." },
    { title: "Arm", ids: ["uparm", "lowarm"], text: "Shaped like an excavator's arm. It reaches down to dig, then swings back over the bucket." },
    { title: "Linear actuators", ids: ["act50", "act30a", "act30b"], text: "Three of them move the arm and the claw. They push straight, so they need no extra gears.", role: LED },
    { title: "Shoulder servo", ids: ["aservo"], text: "Does the heavy lifting at the joint of the arm.", role: LED },
    { title: "Motor drivers", ids: ["driver", "driver2"], text: "They power the wheels and measure the current. If a motor stalls, we cut its power before it burns out.", role: LED },
    { title: "Teensy 4.0", ids: ["boards"], text: "The controller. It reads the radio link and runs the wheels, the arm, and the claw.", role: LED },
    { title: "Battery", ids: ["battery"], text: "One 14.8 V pack. Converters on our circuit board turn it into 12, 7.4, and 5 V.", role: LED },
    { title: "Collection bucket", ids: ["bucket", "trackL", "trackR", "linkarm", "bservo"], text: "The claw drops its load in here. A servo lifts and tips the bucket, and the curved slots guide it." },
    { title: "Slewing ring", ids: ["ring", "sservo"], text: "A big 3D-printed bearing. A servo turns the whole upper body on it, like on an excavator." },
    { title: "Drive motors", ids: ["motorFL", "motorFR", "motorBL", "motorBR", "mplateFL", "mplateFR", "mplateBL", "mplateBR"], text: "One for each wheel. The rover steers like a tank.", role: LED },
    { title: "Wheels", ids: ["wheelFR", "wheelFL", "wheelBL", "wheelBR"], text: "3D-printed, with a deep tread that grips in sand." },
    { title: "Camera", ids: ["camera"], text: "The driver's view. It tilts, because the ground is never flat." },
  ],
  parts: ROVER_PARTS,
  jaws: ROVER_JAWS,
  sheet: "/images/projects/rover-parts.webp?v=6",
  sheetSize: [2800, 2230],
  anchor: "base",
  maxZoom: 1.9,
  frame: { left: -70, top: -10, width: 970, height: 930 },
  start: {
    claw: 0, act30a: 0.02, act30b: 0.02, act50: 0.06, uparm: 0.06, aservo: 0.08, lowarm: 0.12,
    bucket: 0.02, trackL: 0.1, trackR: 0.1, cover: 0.16, battery: 0.16, linkarm: 0.2, bservo: 0.22,
    camera: 0.2, driver: 0.28, driver2: 0.28, boards: 0.28, plate: 0.32, platef: 0.32, sservo: 0.38, ring: 0.42,
    wheelFL: 0.2, wheelBL: 0.2, wheelFR: 0.2, wheelBR: 0.2,
    mplateFL: 0.28, mplateBL: 0.28, mplateFR: 0.28, mplateBR: 0.28,
    motorFL: 0.36, motorBL: 0.36, motorFR: 0.36, motorBR: 0.36,
  },
  labels: [
    { text: "Collection bucket", x: 390, y: 58, align: "left", line: [378, 58, 312, 66], small: true },
    { text: "Shoulder servo", x: 486, y: 178, align: "center", line: [494, 194, 512, 234] },
    { text: "Claw", x: 806, y: 278, align: "center", line: [806, 298, 806, 338], small: true },
    { text: "Motor drivers", x: 76, y: 474, align: "right", line: [88, 473, 194, 467] },
    { text: "Teensy 4.0", x: 418, y: 378, align: "center", line: [418, 394, 418, 446] },
    { text: "Slewing ring", x: 122, y: 606, align: "right", line: [134, 606, 180, 612] },
    { text: "Drive motors", x: 500, y: 800, align: "center", line: [488, 784, 444, 726] },
  ],
  alt: "CAD drawing of the rover coming apart into its bucket, arm, claw, electronics, turning ring, motors, and wheels",
};

export function RoverExploded() {
  return (
    <ExplodedView id="rover" drawing={ROVER} media={<RoverMedia />}>
      <FitTitle name="rover" />
      <p className="mt-3 sm:mt-5 text-lg sm:text-xl xl:text-2xl font-semibold text-brand-navy dark:text-white">
        I led the three-person controls subteam.
      </p>
      <p className="mt-3 sm:mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        It digs, and you drive it over an ExpressLRS radio link. A Teensy 4.0 runs the wheels, arm, and claw. It watches
        the current each motor draws, and cuts the power when one stalls.
      </p>
      <p className="short-hide tall-only hidden sm:block mt-5 text-base leading-relaxed max-w-prose text-brand-slate dark:text-gray-300">
        The UMass ASME team designed and 3D-printed it for the 2026 IAM3D competition. It had to fit in a 30&nbsp;cm cube.
      </p>
      <p className="mt-2 sm:mt-6">
        <Link href="/projects/excavation-rover/" className="text-link">See how we built it</Link>
      </p>
    </ExplodedView>
  );
}
