"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail } from "lucide-react";

export interface Channel {
  name: string;
  project: string; // shown under the clip
  href: string; // where Start goes
  file: string; // in /images/projects, as an .mp4 clip and a .webp picture
  label: string;
  says: string; // what the character says while it plays
}

const DRONE = "/projects/asme-mechatronics/";

const ROVER = "/projects/excavation-rover/";

const TURBINE = "/projects/doe-wind-turbine/";

/** A triangle with soft corners: the thick round outline makes them. */
const Arrow = ({ back = false }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6.5 17 12 8 17.5Z" transform={back ? "matrix(-1 0 0 1 24 0)" : undefined} fill="currentColor" stroke="currentColor" strokeWidth="5.5" strokeLinejoin="round" /></svg>
);

export const CHANNELS: Channel[] = [
  { name: "Drone Crash", project: "Payload Drone", href: DRONE, file: "drone-crash-slow", label: "Two drones fly into each other and fall, in slow motion", says: "Ouch. Still got 2nd" },
  { name: "Wind Tunnel", project: "Wind Turbine", href: TURBINE, file: "turbine-tunnel-tv", label: "The turbine spins inside the competition's wind tunnel, seen through the glass", says: "Competition day" },
  { name: "Roof Flight", project: "FPV flight", href: "/projects/", file: "fpv-roof", label: "View from an FPV drone as it banks over a long roof", says: "Hold on" },
  { name: "Bucket Dump", project: "Excavation Rover", href: ROVER, file: "rover-dump-tv", label: "The rover's coral bucket lifts and tips over on a workbench", says: "And it dumps" },
  { name: "Grabber Test", project: "Payload Drone", href: DRONE, file: "drone-hover", label: "The drone hovers over a box in the workshop with its grabber open", says: "Look at the grabber" },
  { name: "Blade Pitch", project: "Wind Turbine", href: TURBINE, file: "turbine-pitch", label: "The turbine's three blades change pitch on the bench", says: "The blades turn too" },
  { name: "Claw Test", project: "Excavation Rover", href: ROVER, file: "rover-claw-tv", label: "The rover's white test claw opens and closes, moved by a silver actuator", says: "This one digs" },
  { name: "Practice Lap", project: "Payload Drone", href: DRONE, file: "drone-lap", label: "Our drone takes off and flies through a white gate", says: "Ours is the black one" },
  { name: "Campus Flight", project: "FPV flight", href: "/projects/", file: "campus-flight-long", label: "Slow view over the UMass campus, filmed from a drone", says: "UMass, from above" },
];

const MENU_TIME = 3000; // how long the menu stays before the next clip starts by itself
const ZOOM = 420; // milliseconds, the same as in the style sheet

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A tube TV with a menu of channels. Left alone, it plays every channel in turn. */
export function ChannelTv({ onChannel }: { onChannel: (channel: Channel | null) => void }) {
  const router = useRouter();
  const [open, setOpen] = useState<number | null>(null);
  const [phase, setPhase] = useState<"menu" | "in" | "on" | "out" | "start">("menu");
  const [pointed, setPointed] = useState<number | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  const [visible, setVisible] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const next = useRef(0);
  const timers = useRef<number[]>([]);

  const later = (run: () => void, wait: number) => { timers.current.push(window.setTimeout(run, still() ? 0 : wait)); };

  /** Point the zoom at one tile, so the screen flies into it or back out of it. */
  const aim = (index: number) => {
    const el = screen.current;
    const tile = el?.querySelectorAll<HTMLElement>(".tv-tile")[index];
    if (!el || !tile) return;
    const scale = tile.offsetWidth / el.clientWidth;
    const middle = [tile.offsetLeft + tile.offsetWidth / 2, tile.offsetTop + tile.offsetHeight / 2];
    const from = [middle[0] - el.clientWidth / 2, middle[1] - el.clientHeight / 2];
    el.style.setProperty("--small", String(scale));
    el.style.setProperty("--big", String(1 / scale));
    el.style.setProperty("--x", `${from[0]}px`);
    el.style.setProperty("--y", `${from[1]}px`);
    el.style.setProperty("--menu-x", `${-from[0] / scale}px`);
    el.style.setProperty("--menu-y", `${-from[1] / scale}px`);
  };

  const play = useCallback((index: number) => {
    aim(index);
    next.current = (index + 1) % CHANNELS.length;
    setOpen(index);
    setPhase("in");
    onChannel(CHANNELS[index]);
    later(() => setPhase("on"), ZOOM);
  }, [onChannel]);

  const menu = useCallback(() => {
    setPhase("out");
    onChannel(null);
    later(() => { setPhase("menu"); setOpen(null); }, ZOOM);
  }, [onChannel]);

  const change = (step: number) => {
    if (open === null) return;
    const index = (open + step + CHANNELS.length) % CHANNELS.length;
    aim(index);
    setOpen(index);
    onChannel(CHANNELS[index]);
  };

  // The dial on the case
  useEffect(() => {
    const turn = () => {
      if (phase === "menu") play(next.current);
      else if (phase === "on") change(1);
    };
    window.addEventListener("tv-next", turn);
    return () => window.removeEventListener("tv-next", turn);
  });

  const start = (event: React.MouseEvent, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return; // leave "open in a new tab" alone
    event.preventDefault();
    setPhase("start");
    later(() => router.push(href), 380);
  };

  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.3 });
    if (screen.current) watcher.observe(screen.current);
    const waiting = timers.current;
    return () => { window.clearInterval(timer); watcher.disconnect(); waiting.forEach((t) => window.clearTimeout(t)); };
  }, []);

  useEffect(() => {
    if (!visible || phase !== "menu" || pointed !== null || still()) return;
    const timer = window.setTimeout(() => play(next.current), MENU_TIME);
    return () => window.clearTimeout(timer);
  }, [visible, phase, pointed, play]);

  useEffect(() => {
    const v = video.current;
    if (!v || open === null) return;
    if (visible) v.play().catch(() => {});
    else v.pause();
  }, [visible, open]);

  const channel = open === null ? null : CHANNELS[open];
  const clock = now?.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) ?? "";
  const [time, half] = clock.split(/\s/);

  return (
    <div ref={screen} className={`tv-screen is-${phase}`}>
      <div className="tv-menu">
        <div className="tv-tiles">
          {CHANNELS.map((c, i) => (
              <button
                key={c.file}
                type="button"
                className="tv-tile"
                aria-label={`Open the channel ${c.name}`}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") setPointed(i); }}
                onPointerLeave={() => setPointed(null)}
                onFocus={() => setPointed(i)}
                onBlur={() => setPointed(null)}
                onClick={() => { setPointed(null); play(i); }}
              >
                <img src={`/images/projects/${c.file}.webp?v=5`} alt="" />
              </button>
          ))}
        </div>
        <div className="tv-bar">
          <a href="#about" className="tv-round" aria-label="About me"><img src="/mii-96.png" alt="" /></a>
          <p className="tv-clock">
            {pointed === null
              ? <><strong>{time}<small>{half}</small></strong><span>{now?.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}</span></>
              : <strong className="tv-name">{CHANNELS[pointed].name}</strong>}
          </p>
          <a href="#contact" className="tv-round" aria-label="Send me a message"><Mail aria-hidden="true" /></a>
        </div>
      </div>

      {channel && (
        <div className="tv-channel">
          <div className="tv-clip">
            <video
              ref={video}
              key={channel.file}
              src={`/images/projects/${channel.file}.mp4?v=5`}
              poster={`/images/projects/${channel.file}.webp?v=5`}
              aria-label={channel.label}
              muted
              playsInline
              autoPlay
              onEnded={menu}
            />
            <button type="button" className="tv-arrow left-[2cqw]" aria-label="Previous channel" onClick={() => change(-1)}><Arrow back /></button>
            <button type="button" className="tv-arrow right-[4cqw]" aria-label="Next channel" onClick={() => change(1)}><Arrow /></button>
            <button type="button" className="tv-back" onClick={menu}>Menu</button>
          </div>
          <div className="tv-actions">
            <p className="tv-pill">{channel.project}</p>
            <Link href={channel.href} className="tv-pill tv-go" onClick={(event) => start(event, channel.href)}>Start</Link>
          </div>
        </div>
      )}
    </div>
  );
}
