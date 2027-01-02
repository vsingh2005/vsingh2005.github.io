import React from "react";
import { LoopingVideo } from "@/components/ui/LoopingVideo";

const picture = "block w-full rounded-2xl object-cover";
const caption = "mt-2.5 text-base text-brand-slate dark:text-gray-200";

const frame = "max-w-6xl mx-auto px-4 sm:px-6 pb-8 sm:pb-14";

// Column widths follow the picture shapes, so every picture in a row has the same height.

/** The real thing, at the foot of the same card as its drawing. */
export function DroneMedia() {
  return (
    <div className={frame}>
      <h4 className="text-3xl sm:text-4xl font-display font-extrabold leading-tight text-brand-navy dark:text-white">A crash in the final round</h4>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-brand-slate dark:text-gray-200">
        Our drone and the eventual winner&apos;s flew right into each other. Both were wrecked, and we still came in second.
      </p>
      <div className="mt-7 grid gap-6 lg:grid-cols-[1.778fr_1.2fr]">
        <figure>
          <LoopingVideo
            src="/images/projects/drone-crash-slow.mp4"
            poster="/images/projects/drone-crash-slow.webp"
            label="Our black drone and a white drone fly into each other over a grass course and fall, in slow motion"
            className={`${picture} aspect-video`}
          />
          <figcaption className={caption}>The midair collision at half speed. Ours is the black one.</figcaption>
        </figure>
        <figure className="relative">
          <div className="hidden lg:flex absolute right-8 bottom-full items-start gap-3">
            <p className="crash-says">Still got 2nd!</p>
            <img src="/images/mii-arms-open.webp" alt="" width={100} height={165} className="h-[8.5rem] w-auto" />
          </div>
          <img
            src="/images/projects/drone-grabber.webp"
            alt="The drone seen from above with its striped grabber fingers"
            loading="lazy"
            decoding="async"
            className={`${picture} aspect-[6/5]`}
          />
          <figcaption className={caption}>The servo-driven grabber, seen from above.</figcaption>
        </figure>
      </div>
    </div>
  );
}

export function TurbineMedia() {
  return (
    <div className={`${frame} grid grid-cols-2 gap-x-5 gap-y-6 lg:gap-6 lg:grid-cols-[1.778fr_0.8fr_1.333fr]`}>
      <figure className="col-span-2 lg:col-span-1">
        <LoopingVideo
          src="/images/projects/turbine-tunnel.mp4"
          poster="/images/projects/turbine-tunnel.webp"
          label="The turbine spins inside the competition's wind tunnel, seen through the glass"
          className={`${picture} aspect-video`}
        />
        <figcaption className={caption}>In the wind tunnel at the 2026 competition.</figcaption>
      </figure>
      <figure>
        <img src="/images/projects/turbine-close.webp" alt="Close view of the turbine's white blades and grey nose cone" loading="lazy" decoding="async" className={`${picture} aspect-[4/5]`} />
        <figcaption className={caption}>The rotor on competition day.</figcaption>
      </figure>
      <figure>
        <LoopingVideo
          src="/images/projects/turbine-pitch.mp4"
          poster="/images/projects/turbine-pitch.webp"
          label="The turbine's three blades change pitch during a bench test, in slow motion"
          className={`${picture} aspect-[4/5] lg:aspect-[4/3]`}
        />
        <figcaption className={caption}>Gears in the hub turn all three blades at once.</figcaption>
      </figure>
    </div>
  );
}

export function RoverMedia() {
  return (
    <div className={`${frame} grid grid-cols-2 gap-x-5 gap-y-6 lg:gap-6 lg:grid-cols-[1.778fr_1.25fr_1fr]`}>
      <figure className="col-span-2 lg:col-span-1">
        <img src="/images/projects/rover/real-side.webp" alt="The real rover from the side, with a bronze claw on a long arm, a coral bucket, and blue wheels" loading="lazy" decoding="async" className={`${picture} aspect-video`} />
        <figcaption className={caption}>The real one, with its arm all the way out.</figcaption>
      </figure>
      <figure>
        <img src="/images/projects/rover/real-front.webp" alt="The rover on a tiled floor with its claw open" loading="lazy" decoding="async" className={`${picture} aspect-[5/4]`} />
        <figcaption className={caption}>Claw open, wires everywhere.</figcaption>
      </figure>
      <figure>
        <LoopingVideo
          src="/images/projects/rover/dump-side.mp4"
          poster="/images/projects/rover/dump-side.webp"
          label="The coral bucket lifts and tips over on the workbench, again and again"
          className={`${picture} aspect-[5/4] lg:aspect-square`}
        />
        <figcaption className={caption}>The bucket, dumping nothing yet.</figcaption>
      </figure>
    </div>
  );
}
