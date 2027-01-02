"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { forgetPlaces, pageEnd, placeOf, scrolled } from "@/lib/places";
import { usePathname } from "next/navigation";

interface Stop {
  id: string; // the section on the home page
  name: string;
  at: number; // place on the shelf, from 0 to 1
  page?: string; // the project page that lights this toy up
  toy?: React.ReactNode; // only the big builds stand on the shelf; the runner also passes the other stops
}

const picture = (file: string, height: string) => <img src={`/images/shelf/${file}.webp?v=2`} alt="" className={`${height} w-auto max-w-none`} />;

const STOPS: Stop[] = [
  { id: "docs", name: "Docs pipeline", at: 0.06, page: "umass-cloud-iac" },
  { id: "drone", name: "Drone", at: 0.28, page: "asme-mechatronics", toy: picture("drone", "h-[2.25rem]") },
  { id: "turbine", name: "Turbine", at: 0.57, page: "doe-wind-turbine", toy: picture("turbine", "h-[2.65rem]") },
  { id: "rover", name: "Rover", at: 0.86, page: "excavation-rover", toy: picture("rover", "h-[2.45rem]") },
  { id: "contact", name: "Contact", at: 1 },
];

const RUN = 300;

/** The projects stand on the shelf. The character runs past them as the page scrolls, and stops where you stop. */
export function Shelf() {
  const path = usePathname();
  const rail = useRef<HTMLDivElement>(null);
  const me = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState<string | null>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const home = path === "/";
    const parked = STOPS.find((s) => s.page && path.includes(s.page));
    let frame = 0;
    let shown = NaN;
    let last = 0;
    let speed = 0; // in pixels per second
    let width = rail.current?.clientWidth || 1;
    forgetPlaces();

    const goal = () => {
      const end = pageEnd();
      if (!home) return end > 0 ? scrolled() / end : 0;
      if (end - scrolled() < 4) return STOPS[STOPS.length - 1].at;
      // Spread the page over the shelf, so each section lines up with its own toy.
      const eye = scrolled() + window.innerHeight * 0.3;
      let before = { y: window.innerHeight * 0.3, at: 0 };
      for (const stop of STOPS) {
        const place = placeOf(stop.id);
        if (!place) continue;
        const y = place.top + 40;
        if (eye < y) return before.at + ((stop.at - before.at) * Math.max(0, eye - before.y)) / (y - before.y);
        // Wait beside the toy for as long as its section is on the screen.
        const leave = Math.max(y, place.bottom - window.innerHeight * 0.25);
        if (eye < leave) return stop.at;
        before = { y: leave, at: stop.at };
      }
      return before.at;
    };

    const step = (now: number) => {
      frame = 0;
      if (!rail.current || !me.current) return;
      const to = goal();
      const gap = Math.min(now - last, 34);
      last = now;
      if (Number.isNaN(shown) || still.matches) { shown = to; speed = 0; }
      // Pick up speed and slow down gently, and never run faster than legs can go.
      const wish = Math.max(-RUN, Math.min(RUN, (to - shown) * width * 4.5));
      speed += (wish - speed) * (1 - Math.exp(-gap / 110));
      const move = (speed * gap) / 1000 / width;
      const running = Math.abs(to - shown) * width > 1.5 || Math.abs(speed) > 12;
      shown = running ? shown + move : to;
      if (!running) speed = 0;
      me.current.style.transform = `translateX(${shown * width}px)`;
      me.current.classList.toggle("is-running", running);
      if (running) me.current.classList.toggle("is-back", move < 0);
      const close = home ? STOPS.find((s) => Math.abs(s.at - shown) < 0.045) : parked;
      setNear(close ? close.id : null);
      if (running) queue();
    };
    const queue = () => {
      if (frame) return;
      if (performance.now() - last > 100) last = performance.now() - 16;
      frame = requestAnimationFrame(step);
    };

    queue();
    window.addEventListener("scroll", queue, { passive: true });
    const resize = () => { width = rail.current?.clientWidth || 1; queue(); };
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", resize);
    };
  }, [path]);

  return (
    <div ref={rail} className="shelf-rail">
      {STOPS.filter((s) => s.toy).map((s) => (
        <Link
          key={s.id}
          href={`/#${s.id}`}
          className={`shelf-toy ${near === s.id ? "is-near" : ""}`}
          style={{ left: `${s.at * 100}%` }}
        >
          {s.toy}
          <span>{s.name}</span>
        </Link>
      ))}
      <div ref={me} className="shelf-me" aria-hidden="true">
        <img src="/images/shelf/me-stand.webp" alt="" />
        <img src="/images/shelf/me-run.webp" alt="" />
      </div>
    </div>
  );
}
