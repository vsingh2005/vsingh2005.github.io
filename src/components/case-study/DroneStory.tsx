import React from "react";
import { body, Film, heading, Sheets, small, Versions, Wires } from "@/components/case-study/StoryParts";
import { LoopingVideo } from "@/components/ui/LoopingVideo";

const SHEETS: [string, string][] = [
  ["drone/sheet-sizes", "Outside sizes"],
  ["drone/sheet-assembly", "The whole drone"],
  ["drone/sheet-exploded", "Every part"],
  ["drone/sheet-exploded-chassis", "Chassis, taken apart"],
  ["drone/sheet-exploded-box", "Electronics box, taken apart"],
  ["drone/sheet-motor", "Motor and propeller"],
  ["drone/sheet-grabber", "Grabber, taken apart"],
  ["drone/sheet-upper-chassis", "Upper chassis"],
  ["drone/sheet-lower-chassis", "Lower chassis"],
  ["drone/sheet-guard", "Blade guard"],
  ["drone/sheet-box-lower", "Electronics box, bottom"],
  ["drone/sheet-box-upper", "Electronics box, lid"],
  ["drone/sheet-last-year", "The year before"],
];

const CUTS = [
  { file: "cut-1", text: "Mark what has to stay, in gray, and add the forces." },
  { file: "cut-2", text: "The software eats away everything the forces don't need." },
  { file: "cut-3", text: "Wrap what's left into one solid arm." },
  { file: "cut-4", text: "Keep one good corner, then mirror it four ways." },
];

export function DroneStory() {
  return (
    <div className="story is-drone">
      <Film file="cad-drone" label="The drone's CAD model comes apart and goes back together" />

      <div className="mt-16 space-y-20">
        <section>
          <h2 className={heading}>What it had to do</h2>
          <p className={body}>
            IAM3D asks student teams to design a machine and 3D-print it. For 2025 it was a racing drone. You fly it through
            a 100 by 50 foot course, looking only through its camera, and on the way it has to pick up a one-inch cube and
            carry it. The motors can&apos;t be more than 33 cm apart.
          </p>
          <p className={body}>
            The team had built a drone the year before. It weighed almost a kilogram, and it picked things up with a magnet
            that was heavy, messed with the voltage, and had to be within millimeters of the cube. So we started over. I
            led the electronics.
          </p>
        </section>

        <section>
          <h2 className={heading}>How it flies</h2>
          <p className={body}>
            The brain is a SpeedyBee F405 flight controller. It listens to the radio, reads its own motion sensor, and sets
            the speed of each motor to keep the drone where the pilot wants it. We picked a popular one on purpose, because
            most of us were new to this and there was plenty to read about it.
          </p>

          <Wires
            chain={[
              { name: "Radio", text: "RadioMaster Pocket controller, and a small receiver on the drone" },
              { name: "Flight controller", text: "SpeedyBee F405 V4, stacked on a 60 A motor controller" },
            ]}
            ends={[
              { name: "Four motors", text: "iFlight XING2 2207, with 5-inch propellers" },
              { name: "Camera", text: "Walksnail Avatar HD, live to the pilot's goggles" },
              { name: "Grabber", text: "One servo" },
            ]}
          >
            <b>The battery is the biggest one the rules allow:</b> four cells, 14.8 V, 1500 mAh. We worked out a top speed of about 15 meters per second, and 19 minutes of battery with the motors idling.
          </Wires>

          <h3 className={`mt-14 ${small}`}>One box for everything</h3>
          <p className="mt-2 text-lg sm:text-[1.3rem] sm:leading-[1.65] text-brand-slate dark:text-gray-300">
            All of it sits in one small box that slides into the frame and is held by four screws. Frames break. When one
            did, we moved the box to a new frame and didn&apos;t touch a single wire. The camera mount tilts too, since a
            drone leans forward more the faster you fly.
          </p>
        </section>

        <section>
          <h2 className={heading}>How the design changed</h2>
          <p className={body}>Everything here was printed, flown or bent, and drawn again.</p>

          <div className="story-wide">
            <Versions
              title="The grabber"
              intro="Flexible fingers instead of a magnet. It can catch the cube anywhere in a 136 mm gap, so the pilot doesn't have to be perfect."
              steps={[
                { files: ["drone/grab-1"], alt: "Small blue printed gripper", name: "First.", text: "A model from the internet, to see if bendy printed fingers work at all." },
                { files: ["drone/grab-2"], alt: "Larger red gripper with two long fingers", name: "Second.", text: "Our own, scaled up to fit the cube." },
                { files: ["drone/grab-3"], alt: "Red gripper with a servo and a gear", name: "Third.", text: "A servo and a gear close it. It ran over 400 times in 10 minutes and showed no wear." },
                { files: ["drone/grab-4"], alt: "Red gripper with a servo in a gray mount", name: "Final.", text: "The servo sits in a mount on top, ready to bolt under the drone." },
              ]}
            />
            <Versions
              title="The electronics box"
              intro="Everything has to fit, stay cool, and still leave room for the wires."
              steps={[
                { files: ["drone/box-1"], alt: "Large plain box with four arm mounts", name: "The year before.", text: "A deep box with the arms bolted to its corners. Big and heavy." },
                { files: ["drone/box-2"], alt: "Small open box on four posts with a camera mount", name: "Ours.", text: "Open sides let the air through. Each part has its own screw holes, and the camera mount is built in." },
              ]}
            />
            <Versions
              title="The upper chassis"
              intro="It closes over the electronics box and holds the blade guards."
              steps={[
                { files: ["drone/upper-1"], alt: "Solid top plate with four rings attached", name: "First.", text: "One piece with the guards. It was too big for the printer." },
                { files: ["drone/upper-2"], alt: "Solid top plate with slots at the corners", name: "Second.", text: "Guards off, slots on. Left thick, so there was something to cut away." },
                { files: ["drone/upper-3"], alt: "Thin curved frame with four corner blocks", name: "Third.", text: "After the software cut out the weight." },
                { files: ["drone/upper-4"], alt: "Thin curved frame with extra straight bars", name: "Final.", text: "Extra bars to stop it from shaking, and deeper holes for the screws we had." },
              ]}
            />
            <Versions
              title="The lower chassis"
              intro="The arms and the body are one piece. The year before they were separate, and every joint was a place to shake."
              steps={[
                { files: ["drone/lower-1"], alt: "Solid body with four plain arms", name: "First.", text: "Thick on purpose, like the top." },
                { files: ["drone/lower-2"], alt: "The same body with a hole in its floor", name: "Second.", text: "A hole in the floor for the video transmitter." },
                { files: ["drone/lower-3"], alt: "Open lattice body with slim arms", name: "Third.", text: "Much lighter. But the drone landed on its own transmitter." },
                { files: ["drone/lower-4"], alt: "Open lattice body with four short legs", name: "Final.", text: "Short legs fix that, and the grabber bolts onto them." },
              ]}
            />
            <Versions
              title="The blade guards"
              intro="The rules ask for them, and they're always the first thing to break."
              steps={[
                { files: ["drone/guard-2"], alt: "Ring with a snap-in connector", name: "Snap-in.", text: "Quick to swap. Then the slots stretched, the guards rattled, and you could feel it in flight." },
                { files: ["drone/guard-3"], alt: "Ring with a screwed connector", name: "Screwed.", text: "Two screws each. Slower to change, and quiet." },
              ]}
            />
          </div>
        </section>

        <section>
          <h2 className={heading}>Losing the weight</h2>
          <p className={body}>
            A lighter drone is faster, so most of the frame had to go. We drew it thick, told Altair Inspire which forces it
            has to survive, and let it remove the rest.
          </p>
          <ol className="story-wide story-photos" style={{ "--shape": "1fr 1fr" } as React.CSSProperties}>
            {CUTS.map((c, i) => (
              <li key={c.file}>
                <figure>
                  <img src={`/images/projects/drone/${c.file}.webp`} alt={`Lower chassis in Altair Inspire, step ${i + 1}`} loading="lazy" />
                  <figcaption><b className="text-brand-navy dark:text-white">{i + 1}.</b> {c.text}</figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2 className={heading}>Will it hold?</h2>
          <p className={body}>
            The team put 2 newtons on the end of each arm in a simulation, almost six times what a motor and propeller
            weigh. The tips moved 0.18 mm.
          </p>
          <div className="story-loads !block"><img src="/images/projects/drone/sim-arms.webp" alt="Lower chassis colored from blue in the middle to red at the tips of the arms" loading="lazy" className="!h-auto max-w-xl mx-auto" /></div>
          <p className={body}>
            Then came the air. With the drone at 8 meters per second, which is about race speed, we looked for anything
            swirling that would slow it down or push it around. There wasn&apos;t anything worth redesigning for.
          </p>
          <div className="story-wide story-photos">
            <figure>
              <LoopingVideo src="/images/projects/drone/air-51.mp4" poster="/images/projects/drone/air-51.webp" label="Simulated air flowing past the drone, seen from the side" />
              <figcaption>From the side. The propellers pull the air down and under.</figcaption>
            </figure>
            <figure>
              <LoopingVideo src="/images/projects/drone/air-52.mp4" poster="/images/projects/drone/air-52.webp" label="Simulated air flowing past the drone, seen from above at an angle" />
              <figcaption>From above. Blue is slow air, red is fast.</figcaption>
            </figure>
          </div>
        </section>

        <section>
          <h2 className={heading}>What went wrong</h2>
          <p className={body}>
            A capacitor kept burning out and left scorch marks on the wires. It came down to one bad solder joint. We
            didn&apos;t trust any of the others after that, so we took the whole stack apart and soldered every connection
            again. It never came back.
          </p>
          <p className={body}>
            For a while, arming the motors sent them straight to full power, and the drone just launched. That one was
            software. After we fixed the throttle settings, takeoffs got boring, which is how you want them.
          </p>
        </section>

        <section>
          <h2 className={heading}>Race day</h2>
          <p className={body}>
            We flew at Saint Louis University. In the final round, our drone and the eventual winner&apos;s hit each other in
            the air. Both were wrecked. We came in 2nd in the world, out of more than 40 universities.
          </p>
          <div className="story-wide story-photos">
            <figure>
              <LoopingVideo src="/images/projects/drone-crash-slow.mp4" poster="/images/projects/drone-crash-slow.webp" label="Two drones fly into each other and fall, in slow motion" className="aspect-video" />
              <figcaption>The crash at half speed. Ours is the black one.</figcaption>
            </figure>
            <figure>
              <LoopingVideo src="/images/projects/drone-lap.mp4" poster="/images/projects/drone-lap.webp" label="Our drone takes off and flies through a white gate" className="aspect-video" />
              <figcaption>A practice lap, through the first gate.</figcaption>
            </figure>
            <figure>
              <LoopingVideo src="/images/projects/drone-hover.mp4" poster="/images/projects/drone-hover.webp" label="The drone hovers over a box in the workshop with its grabber open" className="aspect-video" />
              <figcaption>Testing the grabber in the workshop.</figcaption>
            </figure>
            <figure>
              <img src="/images/projects/drone-grabber.webp" alt="The drone seen from above with its striped grabber fingers" loading="lazy" className="aspect-video" />
              <figcaption>The finished drone, seen from above.</figcaption>
            </figure>
          </div>
        </section>

        <section>
          <h2 className={heading}>The drawings</h2>
          <p className={body}>The sheets from the team&apos;s design report. Open one to read the sizes.</p>
          <Sheets sheets={SHEETS} label="Drawing sheets" />
        </section>

        <section>
          <h2 className={heading}>Built with</h2>
          <p className={body}>
            SpeedyBee F405 V4, RadioMaster radio, iFlight motors, Walksnail video, a 4S LiPo, an Arduino for the first grabber
            tests, SolidWorks, Altair Inspire, and Bambu printers running PLA.
          </p>
          <p className="mt-5 text-base text-brand-slate dark:text-gray-400">
            CAD, drawings, and simulations by the UMass ASME IAM3D team, from its 2025 design report.
          </p>
        </section>
      </div>
    </div>
  );
}
