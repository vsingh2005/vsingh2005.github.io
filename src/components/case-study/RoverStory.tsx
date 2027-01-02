"use client";

import React, { useState } from "react";
import { body, Film, heading, Sheets, small, Versions, Wires } from "@/components/case-study/StoryParts";
import { LoopingVideo } from "@/components/ui/LoopingVideo";
import { CompareSlider } from "@/components/visuals/CompareSlider";

const at = (file: string) => `/images/projects/rover/${file}.webp`;

/** Stick against power. The curve is the cube of the stick, as in the rover's code. */
function StickCurve() {
  const [stick, setStick] = useState(50);
  const x = (v: number) => 46 + v * 3.4;
  const y = (v: number) => 236 - v * 2.1;
  const power = (v: number) => (v / 100) ** 3 * 100;
  const curve = Array.from({ length: 51 }, (_, i) => `${x(i * 2)} ${y(power(i * 2)).toFixed(1)}`).join("L");
  const now = power(stick);

  return (
    <div className="story-curve">
      <svg viewBox="0 0 420 284" role="img" aria-label="Chart of stick position against motor power. Our curve stays low for small movements and still reaches full power.">
        <path d={`M${x(0)} ${y(100)}V${y(0)}H${x(100)}`} className="curve-axis" />
        <path d={`M${x(0)} ${y(0)}L${x(100)} ${y(100)}`} className="curve-plain" />
        <path d={`M${curve}`} className="curve-ours" />
        <path d={`M${x(stick)} ${y(0)}V${y(now)}H${x(0)}`} className="curve-now" />
        <circle cx={x(stick)} cy={y(now)} r="8" className="curve-dot" />
        <text x={x(44)} y={y(62)} className="curve-label">No smoothing</text>
        <text x={x(0)} y="266">0</text>
        <text x={x(50)} y="266" textAnchor="middle">Stick</text>
        <text x={x(100)} y="266" textAnchor="end">100%</text>
        <text x="38" y={y(100) + 5} textAnchor="end">100%</text>
        <text x="38" y={y(0)} textAnchor="end">0</text>
      </svg>
      <label className="block mt-4">
        <span className="block text-base font-semibold text-brand-navy dark:text-white">
          Stick at {stick}%, motors at {now < 1 ? now.toFixed(1) : Math.round(now)}%
        </span>
        <input type="range" min={0} max={100} value={stick} onChange={(e) => setStick(Number(e.target.value))} aria-label="Stick position" className="mt-3 w-full" />
      </label>
    </div>
  );
}

const SHEETS: [string, string][] = [
  ["rover/sheet-rover-sizes", "Outside sizes"],
  ["rover/sheet-assembly", "The whole rover"],
  ["rover/sheet-exploded", "Every part"],
  ["rover/sheet-exploded-arm", "Arm, taken apart"],
  ["rover/sheet-exploded-bucket", "Bucket, taken apart"],
  ["rover/sheet-rotating-chassis", "Upper body"],
  ["rover/sheet-rover-body", "Lower body"],
  ["rover/sheet-wheel", "Wheel"],
  ["rover/sheet-lower-arm", "Lower arm"],
  ["rover/sheet-upper-arm", "Upper arm"],
  ["rover/sheet-top-claw", "Claw, top half"],
  ["rover/sheet-bucket", "Bucket"],
  ["rover/sheet-bucket-rack", "Bucket track"],
  ["rover/sheet-bucket-arm", "Bucket link"],
  ["rover/sheet-cover", "Electronics cover"],
];

export function RoverStory() {
  return (
    <div className="story">
      <Film file="cad-rover" label="The rover's CAD model comes apart and goes back together" />

      <figure className="story-wide story-photos !mt-6 !block">
        <img src={at("real-side")} alt="The real rover from the side, with a bronze claw on a long arm, a coral bucket, and blue wheels" className="!h-auto" />
        <figcaption>And the real one. The colors in the drawing are the plastic we printed it in.</figcaption>
      </figure>

      <div className="mt-16 space-y-20">
        <section>
          <h2 className={heading}>What it had to do</h2>
          <p className={body}>
            IAM3D asks student teams to design a machine and 3D-print it. For 2026 the job was an excavator: drive through
            sand, dig things out of it, carry them, and drop them in a collection zone about 20 cm off the ground. Only one
            vehicle is allowed, so the digger has to be its own dump truck. And all of it has to fit inside a 30.48 cm cube.
          </p>
          <p className={body}>
            Three subteams split the work. Chassis built the body and the wheels. Excavation built the arm, the claw, and the
            bucket. I led Controls, three of us, and we had everything with a wire in it: power, sensors, radio, and code.
          </p>
        </section>

        <section>
          <h2 className={heading}>How we drive it</h2>
          <p className={body}>
            You steer with a radio controller. Two controllers can share the job over a cable, so two people can
            run it at once. A small receiver on the rover hands the stick positions to a Teensy 4.0, and the Teensy runs
            the wheels and the arm at the same time.
          </p>

          <Wires
            chain={[
              { name: "Radio", text: "ExpressLRS link, over the CRSF protocol" },
              { name: "Teensy 4.0", text: "Reads the sticks and decides what moves" },
            ]}
            ends={[
              { name: "Four wheels", text: "Through BTS7960 motor drivers that also measure current" },
              { name: "Shoulder", text: "Hiwonder HTD-85H servo, on one serial wire" },
              { name: "Arm and claw", text: "Three linear actuators" },
            ]}
          >
            <b>One 14.8 V battery feeds all of it.</b> Converters on our own circuit board bring it down to 12, 7.4, and 5 V. The Teensy gets its own clean supply, so a motor kicking back can&apos;t take the brain down with it.
          </Wires>

          <h3 className={`mt-14 ${small}`}>Our own circuit board</h3>
          <p className="mt-2 text-lg sm:text-[1.3rem] sm:leading-[1.65] text-brand-slate dark:text-gray-300">
            All those wires needed a home, so we had a board made. The Teensy plugs into the middle, and the three converters
            sit beside it. Every connector has its job printed next to it: claw open, claw close, bucket dump, arm rotation.
            There&apos;s still a small jungle on top, but at least now it has labels.
          </p>
          <div className="story-wide story-photos" style={{ "--shape": "1.128fr 0.869fr" } as React.CSSProperties}>
            <figure>
              <img src={at("board")} alt="Green circuit board held in one hand, with labels for three converters, the Teensy, and every connector" loading="lazy" className="aspect-[1010/895]" />
              <figcaption>Fresh out of the package.</figcaption>
            </figure>
            <figure>
              <img src={at("real-live")} alt="The rover from the front with its claw folded back and red lights on the board" loading="lazy" className="aspect-[1043/1200]" />
              <figcaption>In the rover, with the power on.</figcaption>
            </figure>
          </div>

          <h3 className={`mt-14 ${small}`}>Slow when you need it</h3>
          <div className="mt-2 grid md:grid-cols-2 gap-8 items-center">
            <p className="text-lg sm:text-[1.3rem] sm:leading-[1.65] text-brand-slate dark:text-gray-300">
              Digging needs tiny movements. Crossing the field needs full speed. So we cube the stick position before it gets
              to the motors. Halfway on the stick is only an eighth of the power, and all the way is still all the way. Drag
              the slider to feel it.
            </p>
            <StickCurve />
          </div>

          <h3 className={`mt-14 ${small}`}>It knows when it&apos;s stuck</h3>
          <p className="mt-2 text-lg sm:text-[1.3rem] sm:leading-[1.65] text-brand-slate dark:text-gray-300">
            A motor that can&apos;t turn pulls a lot of current, and it burns out if you let it. The motor drivers report how
            much each one is pulling. When the number jumps, the Teensy cuts the power.
          </p>
        </section>

        <section>
          <h2 className={heading}>How the design changed</h2>
          <p className={body}>
            Almost nothing on the rover is the first version. The team printed in PLA, tried it, and drew it again.
          </p>

          <div className="story-wide">
            <Versions
              title="The claw"
              intro="It has to push into sand, close on something, and leave the sand behind."
              steps={[
                { files: ["rover/claw-1"], alt: "First claw: a plain gray scoop with slots", name: "First.", text: "A rough shape, just to check how far the arm could reach and swing." },
                { files: ["rover/claw-2"], alt: "Second claw: a scoop with larger slots and spikes on one edge", name: "Second.", text: "Bigger holes so the sand falls out, and spikes on the edge to break into it." },
                { files: ["rover/claw-3"], alt: "Final claw: a gold excavator scoop with thick teeth", name: "Final.", text: "Curved like a real excavator's, so it curls under the load. It's sized to the actuators that close it." },
              ]}
            />
            <Versions
              title="The arm"
              intro="It bends all the way back, past the top, so it can drop its load into the bucket behind it."
              steps={[
                { files: ["rover/arm-1"], alt: "First arm: thin gray links with a simple claw", name: "First.", text: "Stick-figure links. They told us how long the actuators had to be before anyone ordered them." },
                { files: ["rover/arm-2", "rover/arm-2b"], alt: "Final arm with its servo, actuators, and gold claw, closed and open", name: "Final.", text: "Drawn around the real servo and actuators, with brackets that match their bolt holes." },
              ]}
            />
            <Versions
              title="The bucket"
              intro="One servo and a two-piece link lift it and tip it over the edge of the collection zone."
              steps={[
                { files: ["rover/bucket-1", "rover/bucket-1b"], alt: "First bucket, seen from the side, flat and tipped", name: "First.", text: "The lift worked. But it didn't fit on the rover, and it sat wrong for catching what the claw dropped." },
                { files: ["rover/bucket-2b", "rover/bucket-2"], alt: "Final bucket between two curved guide plates, down and lifted", name: "Final.", text: "Same servo, new path. Pins follow the curved slots, so it clears the body on the way up." },
              ]}
            />
            <Versions
              title="The chassis"
              intro="This is where the rover turned into an excavator."
              steps={[
                { files: ["rover/chassis-1"], alt: "First chassis: a flat plate full of hexagon holes", name: "First.", text: "The hexagons save plastic on a test print. The motor holders came out too narrow and had to be sanded." },
                { files: ["rover/chassis-2"], alt: "Final chassis: two plates with a turning ring between them", name: "Final.", text: "Two halves with a big ring between them. The whole top turns, so the arm can dig on any side while the wheels stay put." },
              ]}
            />
            <Versions
              title="The ring it turns on"
              intro="The team printed this bearing instead of buying one. It took a few tries."
              steps={[
                { files: ["rover/bearing-1"], alt: "Small bright green printed bearing", name: "First.", text: "A model from the internet, to see if printed plastic could spin at all." },
                { files: ["rover/bearing-2"], alt: "Small gray ball bearing", name: "Second.", text: "Our own, with full balls. It rolled much better." },
                { files: ["rover/bearing-3"], alt: "Large thin ring with 35 balls", name: "Third.", text: "Three times as wide, with 35 balls." },
                { files: ["rover/bearing-4"], alt: "Large flat ring with cylinders and screw holes", name: "Final.", text: "Rollers instead of balls, because they print better, and screw holes all the way around." },
              ]}
            />
          </div>
        </section>

        <section>
          <h2 className={heading}>On the workbench</h2>
          <p className={body}>
            Every mechanism ran by itself before it went on the rover. You can see the older white claw and the red arm here,
            and an early gray chassis under the bucket.
          </p>
          <div className="story-wide story-photos" style={{ "--shape": "1.22fr 0.813fr 0.689fr" } as React.CSSProperties}>
            <figure>
              <img src={at("build")} alt="Hands screwing the red upper arm to an actuator, next to the white claw" loading="lazy" className="aspect-[940/770]" />
              <figcaption>Putting the arm together.</figcaption>
            </figure>
            <figure>
              <LoopingVideo src="/images/projects/rover/claw-close.mp4" poster={at("claw-close")} label="The white claw opens and closes, moved by a silver actuator" className="aspect-[520/640]" />
              <figcaption>The actuator works the claw.</figcaption>
            </figure>
            <figure>
              <LoopingVideo src="/images/projects/rover/claw-weights.mp4" poster={at("claw-weights")} label="The arm moves its claw while three metal weights hold the base down" className="aspect-[620/900]" />
              <figcaption>Three weights, so it doesn&apos;t tip over.</figcaption>
            </figure>
          </div>
          <div className="story-wide story-photos !mt-8" style={{ "--shape": "1fr 1fr 1.258fr" } as React.CSSProperties}>
            <figure>
              <LoopingVideo src="/images/projects/rover/dump-side.mp4" poster={at("dump-side")} label="The coral bucket lifts and tips over, seen from the side" className="aspect-[720/720]" />
              <figcaption>The bucket follows its curved slots.</figcaption>
            </figure>
            <figure>
              <LoopingVideo src="/images/projects/rover/dump-front.mp4" poster={at("dump-front")} label="The coral bucket lifts and tips over, seen from the front" className="aspect-[720/720]" />
              <figcaption>The same move from the front.</figcaption>
            </figure>
            <figure>
              <img src={at("real-front")} alt="The rover on a tiled floor with its claw open" loading="lazy" className="aspect-[1400/1113]" />
              <figcaption>All of it on one rover.</figcaption>
            </figure>
          </div>
        </section>

        <section>
          <h2 className={heading}>Will it hold?</h2>
          <p className={body}>
            The heaviest thing we expected to lift is a 10 cm iron cube, about 40 newtons. The team simulated 100 newtons, two
            and a half times that, on the parts that carry it. The chassis sagged by about 0.04 mm in the middle. Drag the
            handle to see where.
          </p>
          <div className="mt-8">
            <CompareSlider
              before={{ src: "/images/projects/chassis-plain.webp", label: "Chassis" }}
              after={{ src: "/images/projects/chassis-load.webp", label: "Under load" }}
              alt="Rover chassis under simulated load. It bends most at the center, shown in red, and hardly at all at the wheels, shown in blue."
              width={1200}
              height={732}
            />
          </div>
          <ul className="story-wide story-loads">
            <li>
              <img src={at("sim-arm")} alt="Upper arm colored from blue at the joint to red at the tip" loading="lazy" />
              <p><b>Arm, 0.87 mm</b> The tip moves the most, and it still tilts only 0.29 degrees.</p>
            </li>
            <li>
              <img src={at("sim-stress")} alt="Chassis with its bending exaggerated, mostly blue with green bands" loading="lazy" />
              <p><b>Chassis stress, 1.15 MPa</b> PLA gives way at about 47. The bending here is exaggerated so you can see it.</p>
            </li>
            <li>
              <img src={at("sim-body")} alt="Upper body, blue except for the two arm mounts" loading="lazy" />
              <p><b>Upper body, 0.0006 mm</b> Only the two arm mounts notice.</p>
            </li>
          </ul>
        </section>

        <section>
          <h2 className={heading}>What went wrong</h2>
          <p className={body}>
            Three Teensy boards started acting up at random, one after another. We never found out why in the time we had. We
            swapped them for new ones and kept testing, which isn&apos;t a satisfying answer, but it got the rover moving.
          </p>
          <p className={body}>
            One motor drive came broken from the factory. We opened it, fixed it, and put it back. And the claw broke because
            its two halves closed crooked, so it got a new shape and another print.
          </p>
          <p className={body}>
            Then we put the maximum load on the whole thing and watched the current. Nothing overheated, and the voltage
            held. Next on the list was printing the tire treads in a soft, rubbery plastic to grip the sand better.
          </p>
        </section>

        <section>
          <h2 className={heading}>The drawings</h2>
          <p className={body}>The sheets from the team&apos;s design report. Open one to read the sizes.</p>
          <Sheets sheets={SHEETS} label="Drawing sheets" />
        </section>

        <section className="grid sm:grid-cols-[1fr_16rem] gap-8 items-center">
          <div>
            <h2 className={heading}>Built with</h2>
            <p className={body}>
              Teensy 4.0, ExpressLRS radio, BTS7960 motor drivers, a serial bus servo, linear actuators, a 14.8 V LiPo,
              SolidWorks, and a Creality K2 Pro printing PLA.
            </p>
            <p className="mt-5 text-base text-brand-slate dark:text-gray-400">
              CAD, drawings, and simulations by the UMass ASME IAM3D team, from its 2026 design report.
            </p>
          </div>
          <img src={at("rover-dump")} alt="The finished rover with its arm bent back over the bucket" loading="lazy" className="w-full h-auto max-w-[16rem] mx-auto" />
        </section>
      </div>
    </div>
  );
}
