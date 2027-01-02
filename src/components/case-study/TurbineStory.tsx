"use client";

import React, { useState } from "react";
import { body, Film, heading, Sheets, small, Versions, Wires } from "@/components/case-study/StoryParts";
import { LoopingVideo } from "@/components/ui/LoopingVideo";

const SHEETS: [string, string][] = [
  ["turbine/sheet-sizes", "The whole turbine"],
  ["turbine/sheet-circuit", "Circuit"],
  ["turbine/sheet-states", "The six states"],
  ["turbine/sheet-loads", "Load calculations"],
  ["turbine/sheet-airfoil", "Blade profile, five charts"],
  ["turbine/sheet-first-airfoil", "An earlier profile"],
  ["turbine/sheet-blade-shape", "Blade width and twist"],
  ["turbine/sheet-blade-load", "Forces along the blade"],
];

const STATES = [
  { name: "Startup", when: "Below 5 m/s", text: "The load sits at its highest resistance, so almost nothing holds the rotor back. Once the generator makes 5 V, the electronics run on the turbine's own power." },
  { name: "Power curve", when: "5 to 10 m/s", text: "The Arduino reads the speed of the rotor and picks the resistance that gets the most power out of this wind." },
  { name: "Rated power", when: "11 to 13 m/s", text: "Enough wind. Now the job is a steady speed: less resistance brakes the rotor, more lets it run." },
  { name: "Durability", when: "Above 13 m/s", text: "Forget power, just survive. The load goes to a safe value, and if the voltage nears 48 V, a relay brings in a converter that holds it around 45 V." },
  { name: "Stop", when: "Any time", text: "Someone hit the button, or the load came off. The turbine brakes, whatever it was doing." },
  { name: "Restart", when: "After a stop", text: "The load is back. The turbine goes to startup again by itself." },
];

/** Pick a wind speed, and see what the controller does. */
function States() {
  const [wind, setWind] = useState(8);
  const [stop, setStop] = useState<"no" | "stopped" | "back">("no");
  const state = stop === "stopped" ? 4 : stop === "back" ? 5 : wind < 5 ? 0 : wind < 11 ? 1 : wind <= 13 ? 2 : 3;

  return (
    <div className="story-wide story-states">
      <ol>
        {STATES.map((s, i) => <li key={s.name} className={i === state ? "is-on" : ""} aria-current={i === state ? "step" : undefined}>{s.name}<small>{s.when}</small></li>)}
      </ol>
      <p aria-live="polite">{STATES[state].text}</p>
      <div className="mt-4 grid sm:grid-cols-[1fr_auto] gap-x-8 gap-y-4 items-end">
        <label>
          <b>Wind: {wind} m/s</b>
          <input type="range" min={0} max={18} value={wind} onChange={(e) => { setWind(Number(e.target.value)); setStop("no"); }} aria-label="Wind speed" />
        </label>
        <button type="button" onClick={() => setStop(stop === "stopped" ? "back" : "stopped")}>
          {stop === "stopped" ? "Plug the load back in" : "Unplug the load"}
        </button>
      </div>
    </div>
  );
}

// From the first wind tunnel test, in the team's report.
const VOLTS = [
  { wind: 9, low: 0, high: 1, text: "under 1 V" },
  { wind: 11, low: 2, high: 3, text: "2 to 3 V" },
  { wind: 12, low: 4, high: 6, text: "4 to 6 V" },
  { wind: 13, low: 6, high: 7.5, text: "6 to 7.5 V" },
];

function Volts() {
  const x = (v: number) => 90 + v * 52;
  return (
    <svg viewBox="0 0 620 250" className="story-volts mt-8 w-full h-auto" role="img" aria-label="Voltage in the first wind tunnel test. Under 1 volt at 9 meters per second, 2 to 3 at 11, 4 to 6 at 12, and 6 to 7.5 at 13.">
      <line x1={x(0)} y1="10" x2={x(0)} y2="212" />
      {VOLTS.map((v, i) => (
        <g key={v.wind}>
          <text x="78" y={38 + i * 52} textAnchor="end">{v.wind} m/s</text>
          <rect x={x(v.low)} y={20 + i * 52} width={(v.high - v.low) * 52} height="28" rx="6" />
          <text x={x(v.high) + 12} y={39 + i * 52} className="volt-value">{v.text}</text>
        </g>
      ))}
      <text x={x(0)} y="238">0 V</text>
      <text x={x(4)} y="238" textAnchor="middle">4 V</text>
      <text x={x(8)} y="238" textAnchor="middle">8 V</text>
    </svg>
  );
}

export function TurbineStory() {
  return (
    <div className="story is-turbine">
      <Film file="cad-turbine" label="The wind turbine's CAD model comes apart and goes back together" />

      <div className="mt-16 space-y-20">
        <section>
          <h2 className={heading}>What it had to do</h2>
          <p className={body}>
            The Collegiate Wind Competition puts every team&apos;s turbine in the same wind tunnel. It has to start by itself,
            make as much power as it can in light wind, hold steady in stronger wind, and get through the worst of it in one
            piece. At any moment, someone can pull the plug or press the stop button, and it has to stop.
          </p>
          <p className={body}>
            UMass hadn&apos;t entered since 2017. This team started from zero, with three groups: aerodynamics, mechanical, and
            electrical. I joined to machine parts. A month before the competition, the electrical lead stepped back, and I took
            over with the report still to write. I rebuilt all of the electronics in the time that was left.
          </p>
        </section>

        <section>
          <h2 className={heading}>From wind to power</h2>
          <p className={body}>
            The generator is a brushless motor run backwards. It makes three-phase AC, and both the voltage and the frequency
            go up and down with the wind. We straighten it into DC and send it to a bank of resistors, which stands in for
            whatever you&apos;d want to power.
          </p>

          <Wires
            chain={[
              { name: "Generator", text: "BL23E48-02 motor. It also reports its own speed" },
              { name: "Rectifier", text: "Vishay VS-26MT20. Three-phase AC in, DC out" },
            ]}
            ends={[
              { name: "Load bank", text: "Resistors from 10 ohms up, switched by relays" },
              { name: "45 V converter", text: "Steps in when the voltage gets too high" },
              { name: "5 V converter", text: "Always on. It runs the Arduino and the relays" },
            ]}
          >
            <b>An Arduino Uno is in charge.</b> It reads the voltages and the rotor speed, and it switches relays to change the load. More resistance lets the rotor spin up. Less resistance drags it down, so the load is also the brake.
          </Wires>

          <h3 className={`mt-14 ${small}`}>Six states</h3>
          <p className="mt-2 text-lg sm:text-[1.3rem] sm:leading-[1.65] text-brand-slate dark:text-gray-300">
            The controller is always in one of six states. Move the wind and see which one it picks.
          </p>
          <States />

          <h3 className={`mt-14 ${small}`}>A stop button that fails safe</h3>
          <p className="mt-2 text-lg sm:text-[1.3rem] sm:leading-[1.65] text-brand-slate dark:text-gray-300">
            The button is normally closed, so current runs through it the whole time everything is fine. Press it, cut the
            wire, or pull out the connector, and the turbine sees the same thing: stop.
          </p>
        </section>

        <section>
          <h2 className={heading}>In the wind tunnel</h2>
          <p className={body}>
            UMass has its own tunnel, so we could test, fix, and test again. This is the first prototype.
          </p>
          <Volts />
          <p className={body}>
            It only started at about 9 meters per second, and most of the points are between 5 and 10. The blades didn&apos;t
            have enough grip on slow wind, and the rotor and the load didn&apos;t match. That&apos;s what the second version
            went after. The team calculated 39.81 watts for its rotor.
          </p>
          <figure className="story-wide story-photos !block">
            <LoopingVideo src="/images/projects/turbine-tunnel.mp4" poster="/images/projects/turbine-tunnel.webp" label="The turbine spins inside the competition's wind tunnel, seen through the glass" className="!h-auto aspect-video" />
            <figcaption>The final version at the competition, in Penn State&apos;s tunnel.</figcaption>
          </figure>
        </section>

        <section>
          <h2 className={heading}>How the design changed</h2>
          <p className={body}>
            The first version had a weak spot. The joint between the blades and the rod broke under load. In the second
            version, both are a single printed piece.
          </p>
          <div className="story-wide">
            <Versions
              title="The parts"
              intro="Most of it is recycled PLA. The mount is carbon-fiber filament, because it carries everything else."
              steps={[
                { files: ["turbine/blade"], alt: "One blade, wide at the root and thin at the tip", name: "Blade.", text: "A thin profile made for small blades. It twists about 31 degrees from root to tip, so every part meets the wind at a good angle." },
                { files: ["turbine/bearing"], alt: "Flat ring with rollers and screw holes", name: "Turning bearing.", text: "New in the second version. With the tail fin, it turns the turbine into the wind without a motor." },
              ]}
            />
          </div>
          <div className="story-wide story-photos" style={{ "--shape": "1fr 1fr 1fr" } as React.CSSProperties}>
            <figure>
              <img src="/images/projects/turbine/nacelle.webp" alt="Cutaway of the nacelle with the generator inside" loading="lazy" className="aspect-[4/3]" />
              <figcaption>The housing is drawn around the generator.</figcaption>
            </figure>
            <figure>
              <img src="/images/projects/turbine/hub.webp" alt="The hub and its pitch gears, taken apart" loading="lazy" className="aspect-[4/3]" />
              <figcaption>The hub, with the small gears that turn the blades.</figcaption>
            </figure>
            <figure>
              <img src="/images/projects/turbine/mount.webp" alt="Round mount with four feet" loading="lazy" className="aspect-[4/3]" />
              <figcaption>The mount. Two hole patterns, for our tunnel and the competition&apos;s.</figcaption>
            </figure>
          </div>
        </section>

        <section>
          <h2 className={heading}>Will it hold?</h2>
          <p className={body}>
            The last winning team lost its blades when they tore off the hub, so everyone took this seriously. At 13 meters per
            second, and with a safety factor of three, the wind pushes on the rotor with 31 newtons. The aluminum tower sees
            about 38 MPa. It can take 92.
          </p>
        </section>

        <section>
          <h2 className={heading}>The real one</h2>
          <p className={body}>We took 2nd place in presentation at the 2026 competition.</p>
          <div className="story-wide story-photos" style={{ "--shape": "1.667fr 1fr 1fr" } as React.CSSProperties}>
            <figure className="md:col-span-2">
              <img src="/images/projects/turbine-control.webp" alt="Control box, red emergency stop button and laptop on a bench beside the wind tunnel" loading="lazy" className="aspect-video" />
              <figcaption>The control box, the stop button, and the code, next to the tunnel.</figcaption>
            </figure>
            <figure>
              <img src="/images/projects/turbine-close.webp" alt="Close view of the turbine's white blades and grey nose cone" loading="lazy" />
              <figcaption>The rotor on competition day.</figcaption>
            </figure>
            <figure>
              <LoopingVideo src="/images/projects/turbine-pitch.mp4" poster="/images/projects/turbine-pitch.webp" label="The turbine's three blades change pitch during a bench test, in slow motion" className="aspect-[4/3]" />
              <figcaption>Turning the blades on the bench.</figcaption>
            </figure>
            <figure>
              <img src="/images/projects/turbine-bench.webp" alt="The turbine standing on a test table by a window" loading="lazy" className="aspect-[4/5]" />
              <figcaption>Ready for a test.</figcaption>
            </figure>
            <figure>
              <img src="/images/projects/wind-turbine.webp" alt="White three-blade model wind turbine standing on a workshop bench" loading="lazy" className="aspect-[4/5]" />
              <figcaption>In the workshop.</figcaption>
            </figure>
          </div>
        </section>

        <section>
          <h2 className={heading}>Drawings and charts</h2>
          <p className={body}>From the team&apos;s design report. Open one to read it.</p>
          <Sheets sheets={SHEETS} label="Drawings and charts" />
        </section>

        <section>
          <h2 className={heading}>Built with</h2>
          <p className={body}>
            Arduino Uno, C++, a three-phase rectifier, two buck converters, relays, SolidWorks, MATLAB, QBlade, PLA and
            carbon-fiber filament, and an aluminum tower.
          </p>
          <p className="mt-5 text-base text-brand-slate dark:text-gray-400">
            CAD, calculations, and test data by the UMass Amherst Collegiate Wind Competition team, from its 2026 design report.
          </p>
        </section>
      </div>
    </div>
  );
}
