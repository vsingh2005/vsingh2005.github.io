"use client";

import React, { useEffect, useRef, useState } from "react";
import { scrolled } from "@/lib/places";
import { JOURNEYS, type JourneyKind } from "@/components/layout/ShoulderArt";

const journeyOf = (kind: string) => (kind in JOURNEYS ? JOURNEYS[kind as JourneyKind] : null);

type Kind = JourneyKind | "cloud" | "pages" | "flight" | "wind" | "tracks" | "traces";
type Point = [number, number];

// The same "random" numbers on every visit.
const dice = (n: number) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};
const line = (p: Point[]) => p.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

interface Route { swing: number; points: Point[]; gates: Point[]; loops: { y: number; side: 1 | -1 }[]; r: number }

/** A route that swings from side to side on its way down, with one point for every 6 pixels of height. */
function route(w: number, h: number, swing: number, from: number, loops: boolean, most = 9999): Route {
  const reach = Math.min(most, Math.max(8, w / 2 - 62));
  swing = Math.max(swing, reach * 2.9); // no sharper than the rover can turn
  const points: Point[] = [];
  for (let y = 0; y <= h; y += 6) points.push([w / 2 + reach * Math.sin((y / swing) * Math.PI + from), y]);
  // It crosses the middle once per swing. The gates stand there.
  const gates: Point[] = [];
  for (let y = swing; y < h - 90; y += swing) gates.push([w / 2, y]);
  // At every second turn it flies a circle.
  const out: Route["loops"] = [];
  if (loops) for (let y = swing / 2; y < h - 130; y += swing * 2) out.push({ y, side: Math.sin((y / swing) * Math.PI + from) > 0 ? -1 : 1 });
  return { swing, points, gates, loops: out, r: Math.min(46, reach * 0.8) };
}

/** Where a rider is for one scroll position: [scroll position, x, y, turn in degrees]. Always a point of its route. */
type Pose = [number, number, number, number];

const OUT = 72; // how far outside the card a rider starts and ends

function poses(path: Route, kind: Kind, h: number): Pose[] {
  const last = path.points.length - 1;
  const way = kind === "flight" ? "lean" : journeyOf(kind)?.turn ?? "along";
  const on = (y: number) => {
    const n = Math.min(last, Math.max(0, y / 6));
    const [a, b] = [path.points[Math.floor(n)], path.points[Math.ceil(n)]];
    const [c, d] = [path.points[Math.max(0, Math.round(n) - 3)], path.points[Math.min(last, Math.round(n) + 3)]];
    return { x: a[0] + (b[0] - a[0]) * (n % 1), lean: (d[0] - c[0]) / (Math.hypot(d[0] - c[0], d[1] - c[1]) || 1) };
  };
  // It comes from outside the card and leaves it again, so it never waits half cut off at the edge.
  const out: Pose[] = [];
  const add = (s: number, y: number) => {
    const { x, lean } = on(y);
    out.push([s, x, y, way === "lean" ? lean * 24 : way === "none" ? 0 : (-Math.asin(lean) * 180) / Math.PI]);
  };
  const run = 120; // it speeds up for a circle from here before it to here after it
  for (let s = -OUT; s <= h + OUT; s += 12) {
    const l = path.loops.find((c) => s >= c.y - run && s < c.y + run);
    if (!l) { add(s, s); continue; }
    const round = 2 * Math.PI * path.r;
    const total = 2 * run + round;
    const m = (2 * run) / total;
    const x = on(l.y).x;
    for (let k = 0; k < 64; k++) {
      const t = k / 64;
      const gone = total * ((2 * m - 2) * t ** 3 + (3 - 3 * m) * t * t + m * t);
      const at = l.y - run + 2 * run * t;
      if (gone < run) add(at, l.y - run + gone);
      else if (gone > run + round) add(at, l.y - run + gone - round);
      else {
        const a = (gone - run) / path.r;
        out.push([at, x + l.side * path.r * (1 - Math.cos(a)), l.y + path.r * Math.sin(a), l.side * Math.sin(a) * 24]);
      }
    }
    s = Math.ceil((l.y + run) / 12) * 12 - 12;
  }
  return out.map(([s, ...rest]) => [((s + OUT) * h) / (h + 2 * OUT), ...rest]);
}

const CLIMB = 0.5; // how fast the other rovers drive up, against the scrolling

/** Rovers that drive up the page while the first one drives down. One of them passes it in the middle. */
function climbers(path: Route, h: number, tall: number): Pose[][] {
  const gap = tall * 1.15;
  const many = Math.ceil((h * (1 + CLIMB)) / 2 / gap);
  const base = poses(path, "tracks", h);
  return Array.from({ length: 2 * many + 1 }, (_, i) => base.map(([s]): Pose => {
    const y = h / 2 + (i - many) * gap - CLIMB * (s - h / 2);
    const n = Math.min(base.length - 1, Math.max(0, (y + OUT) / 12));
    const [a, b] = [base[Math.floor(n)], base[Math.ceil(n)]];
    return [s, a[1] + (b[1] - a[1]) * (n % 1), y, a[3] + (b[3] - a[3]) * (n % 1) + 180];
  }));
}

/** Copper traces that keep to their lanes, and step over at 45 degrees like on a circuit board. */
function traces(w: number, h: number, seed: number) {
  const gap = 22;
  const lanes = Math.max(3, Math.floor((w - 30) / gap));
  const used = Math.min(lanes - 1, 5);
  const list: { d: string; pads: Point[] }[] = [];
  const chips: Point[] = [];
  const start = Math.round((lanes - used) / 2);
  const shifts: { y: number; by: number }[] = [];
  let at = 0;
  for (let y = 120, k = 0; y < h - 150; y += 130 + dice(seed + k) * 150, k++) {
    let by = (dice(seed + k * 3 + 1) > 0.5 ? 1 : -1) * (1 + Math.floor(dice(seed + k * 5) * 2));
    if (start + at + by < 0 || start + at + by + used > lanes) by = -by;
    if (start + at + by < 0 || start + at + by + used > lanes) continue;
    shifts.push({ y, by });
    at += by;
  }
  if (shifts.length) shifts.push({ y: h - 70, by: -at });
  for (let i = 0; i < used; i++) {
    let lane = start + i;
    const x = (n: number) => 15 + gap / 2 + n * gap;
    const p: Point[] = [[x(lane), 0]];
    for (const s of shifts) {
      // Outer traces turn first, so they never cross.
      const y = s.y + (s.by > 0 ? used - i : i) * 9;
      p.push([x(lane), y]);
      lane += s.by;
      p.push([x(lane), y + Math.abs(s.by) * gap]);
    }
    p.push([x(lane), h]);
    const pads: Point[] = [];
    for (let k = 0; k < p.length - 1; k += 2) {
      const room = p[k + 1][1] - p[k][1];
      if (room > 110 && dice(seed + i * 7 + k) > 0.45) pads.push([p[k][0], p[k][1] + room * (0.3 + 0.4 * dice(seed + i + k))]);
    }
    list.push({ d: line(p), pads });
  }
  return { list, chips };
}

const Page = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-17 -22H7L17 -12V22H-17Z" className="shoulder-paper" strokeWidth="2.5" strokeLinejoin="round" stroke="currentColor" />
    <path d="M7 -22V-12H17M-9 -3H9M-9 5H9M-9 13H3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

const Blades = ({ x, y, size, late }: { x: number; y: number; size: number; late: number }) => (
  <svg className="shoulder-blades" viewBox="-72 -72 144 144" width={144 * size} height={144 * size} style={{ left: x - 72 * size, top: y - 72 * size, animationDelay: `${late}s` }}>
    {[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M-4 -6C-9 -24 -5 -52 0 -70C4 -52 5 -24 4 -6Z" fill="currentColor" opacity="0.85" />)}
    <circle r="7" fill="currentColor" />
  </svg>
);

/** Our drone from the front, like the arches it flies through. It carries the payload cube. */
const TinyDrone = ({ rival }: { rival: boolean }) => (
  <svg viewBox="-60 -34 120 76" width="112" className="overflow-visible">
    <g className={rival ? "tiny-rival" : "tiny-drone"}>
      <path d="M-42 -4L-10 2H10L42 -4" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {[-42, 42].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M0 -3V-15" strokeWidth="7" strokeLinecap="round" />
          <ellipse className="tiny-prop" cy="-19" rx="20" ry="2.6" stroke="none" />
          <path d="M-18 -9H18" fill="none" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      ))}
      <rect x="-14" y="-10" width="28" height="21" rx="7" stroke="none" />
      <circle className="tiny-lens" r="5" cy="1" stroke="none" />
      {!rival && (
        <>
          <path d="M-7 12L-11 22L-8 30M7 12L11 22L8 30" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <rect className="tiny-cube" x="-6.5" y="21" width="13" height="13" rx="2" stroke="none" />
        </>
      )}
    </g>
  </svg>
);

/** The rover from above, like the tracks it leaves. It faces down, the way it drives. */
const TinyRover = () => (
  <svg viewBox="-46 -52 92 128" width="92" className="tiny-rover overflow-visible">
    {[[-37, -36], [18, -36], [-37, 8], [18, 8]].map(([x, y]) => (
      <g key={`${x}${y}`}>
        <rect className="tiny-wheel" x={x} y={y} width="19" height="32" rx="6" />
        <path className="tiny-tread" d={`M${x + 9.5} ${y + 5}V${y + 28}`} fill="none" strokeWidth="13" strokeDasharray="2.5 5" />
      </g>
    ))}
    <rect className="tiny-body" x="-21" y="-40" width="42" height="72" rx="9" />
    <rect className="tiny-bucket" x="-14" y="-33" width="28" height="30" rx="5" />
    <g className="tiny-arm">
      <path className="tiny-boom" d="M0 14V48" strokeWidth="9" strokeLinecap="round" />
      <circle className="tiny-joint" cy="14" r="8" />
      <path className="tiny-claw" d="M-15 46H15L13 62L8 56L4 63L0 56L-4 63L-8 56L-13 62Z" strokeWidth="3" strokeLinejoin="round" />
    </g>
  </svg>
);

const HANG = { flight: { left: 0.62, right: 0.5 }, tracks: { left: 0.5, right: 0.5 } }; // how far down the window they stay

function Side({ kind, side, page }: { kind: Kind; side: "left" | "right"; page: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [[w, h], setSize] = useState<[number, number]>([0, 0]);
  const right = side === "right";
  const journey = journeyOf(kind);
  const rides = kind === "flight" || kind === "tracks" || journey !== null;
  const hang = HANG[kind === "tracks" ? "tracks" : "flight"][side];
  const path = React.useMemo(
    () => (w > 90 && rides ? route(w, h, kind === "flight" ? 420 : journey?.swing ?? 330, right ? Math.PI : 0, kind === "flight", journey ? 150 : 9999) : null),
    [w, h, kind, right, rides, journey],
  );
  const [tall, setTall] = useState(900);
  // On the project pages something stands at every bend, and reacts when the traveler comes by.
  const things = React.useMemo(() => {
    if (!path || !journey) return [];
    const list: { x: number; y: number; n: number }[] = [];
    const bend = path.swing;
    for (let y = bend / 2, n = right ? 2 : 0; y < h - 70; y += bend, n++) {
      const x = path.points[Math.round(y / 6)][0];
      list.push({ x: journey.aside ? w / 2 - (x - w / 2) * 0.35 : x, y, n: n % journey.things.length });
    }
    return list;
  }, [path, journey, right, h, w]);
  const riders = React.useMemo(
    () => (!path ? [] : kind === "tracks" && right ? climbers(path, h, tall) : [poses(path, kind, h)]),
    [path, kind, right, h, tall],
  );

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const size = new ResizeObserver(([entry]) => setSize([Math.round(entry.contentRect.width), Math.round(entry.contentRect.height)]));
    const near = new IntersectionObserver(([entry]) => el.classList.toggle("is-near", entry.isIntersecting), { rootMargin: "100px" });
    size.observe(el);
    near.observe(el);
    return () => { size.disconnect(); near.disconnect(); };
  }, []);

  // The scroll position sets the place on the route, so a rider can never leave it.
  useEffect(() => {
    const el = box.current;
    if (!riders.length || !el) return;
    const all = Array.from(el.querySelectorAll<HTMLElement>(".shoulder-rider"));
    // The cover over the road ahead starts where the rider is.
    const cover = el.querySelector<HTMLElement>(".shoulder-anchor");
    const arms = all.map((r) => r.querySelector<SVGGElement>(".tiny-arm"));
    const look = ([, x, y, turn]: Pose) => `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${turn.toFixed(2)}deg)`;
    // Near the edge of the card it fades, so it never looks sliced.
    const fade = ([, , y]: Pose) => Math.min(1, Math.max(0, (Math.min(y, h - y) - 12) / 45)).toFixed(2);
    const reach = (s: number) => `rotate(${(38 * Math.sin(s / 75)).toFixed(1)}deg)`;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let top = 0;
    const measure = () => { top = el.getBoundingClientRect().top + window.scrollY; };
    measure();
    const page = new ResizeObserver(measure);
    page.observe(document.body);
    const place = () => Math.min(h, Math.max(0, window.innerHeight * hang + scrolled() - top));
    let slides: Animation[] = [];
    let frame = 0;
    let shown = NaN;
    let last = 0;

    // Newer browsers tie it to the scroll position themselves, away from the page's own work.
    const Timeline = (window as unknown as { ViewTimeline?: new (o: object) => AnimationTimeline }).ViewTimeline;
    const link = () => {
      slides.forEach((a) => a.cancel());
      slides = [];
      setTall(window.innerHeight);
      if (!Timeline) return;
      const view = window.innerHeight;
      const timing = { timeline: new Timeline({ subject: el, axis: "block" }), fill: "both", easing: "linear" } as KeyframeAnimationOptions;
      const frames = (pose: Pose[], css: (p: Pose) => object) => [
        { ...css(pose[0]), offset: 0 },
        ...pose.map((p) => ({ ...css(p), offset: (view * (1 - hang) + p[0]) / (view + h) })),
        { ...css(pose[pose.length - 1]), offset: 1 },
      ];
      if (cover) {
        const [from, to] = [`translateY(${-OUT}px)`, `translateY(${h + OUT}px)`];
        const at = (s: number) => (view * (1 - hang) + s) / (view + h);
        slides.push(cover.animate([{ transform: from, offset: 0 }, { transform: from, offset: at(0) }, { transform: to, offset: at(h) }, { transform: to, offset: 1 }], timing));
      }
      riders.forEach((pose, i) => {
        if (!all[i]) return;
        slides.push(all[i].animate(frames(pose, (p) => ({ transform: look(p), opacity: fade(p) })), timing));
        if (arms[i] && !still) slides.push(arms[i]!.animate(frames(pose, (p) => ({ transform: reach(p[0]) })), timing));
      });
    };
    link();

    const marks = Array.from(el.querySelectorAll<HTMLElement>(".shoulder-thing"));
    const meet = (s: number) => {
      const y = (s * (h + 2 * OUT)) / h - OUT;
      marks.forEach((m) => {
        const gone = y - Number(m.dataset.y);
        m.classList.toggle("is-hit", Math.abs(gone) < 75);
        m.classList.toggle("is-past", gone > -20);
      });
    };

    const step = (now: number) => {
      frame = 0;
      if (marks.length) meet(place());
      if (slides.length) return;
      const y = place();
      // Older browsers: glide along the route instead of jumping.
      if (Number.isNaN(shown) || still) shown = y;
      const gap = Math.min(now - last, 34);
      last = now;
      shown += (y - shown) * (1 - Math.exp(-gap / 45));
      if (Math.abs(y - shown) < 0.4) shown = y;
      if (cover) cover.style.transform = `translateY(${((shown * (h + 2 * OUT)) / h - OUT).toFixed(1)}px)`;
      riders.forEach((pose, n) => {
        if (!all[n]) return;
        let [lo, hi] = [0, pose.length - 1];
        while (hi - lo > 1) { const half = (lo + hi) >> 1; if (pose[half][0] <= shown) lo = half; else hi = half; }
        const [a, b] = [pose[lo], pose[hi]];
        const part = Math.min(1, Math.max(0, (shown - a[0]) / (b[0] - a[0] || 1)));
        const now = a.map((v, k) => v + (b[k] - v) * part) as Pose;
        all[n].style.transform = look(now);
        all[n].style.opacity = fade(now);
        if (arms[n] && !still) arms[n]!.style.transform = reach(shown);
      });
      if (shown !== y) frame = requestAnimationFrame(step);
    };
    const queue = () => { if (!frame && el.classList.contains("is-near")) frame = requestAnimationFrame(step); };
    const resize = () => { measure(); link(); queue(); };
    frame = requestAnimationFrame(step);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      slides.forEach((a) => a.cancel());
      page.disconnect();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", resize);
    };
  }, [riders, things, h, hang]);

  // Scrolling is wind: the small turbines turn faster while the page moves.
  useEffect(() => {
    const el = box.current;
    if (kind !== "wind" || !el) return;
    let before = window.scrollY;
    let wind = 0;
    let set = 1;
    let frame = 0;
    const blow = () => {
      frame = 0;
      const y = scrolled();
      wind = Math.max(wind * 0.95, Math.min(7, Math.abs(y - before) / 6));
      before = y;
      const rate = 1 + wind;
      if (Math.abs(rate - set) > 0.25 || wind < 0.05) {
        set = wind < 0.05 ? 1 : rate;
        el.querySelectorAll(".shoulder-blades").forEach((b) => b.getAnimations().forEach((a) => a.updatePlaybackRate(set)));
      }
      if (wind >= 0.05) frame = requestAnimationFrame(blow);
    };
    const queue = () => { if (!frame && el.classList.contains("is-near")) frame = requestAnimationFrame(blow); };
    window.addEventListener("scroll", queue, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", queue); };
  }, [kind]);

  const mid = w / 2;
  const ready = w > 90 && h > 60;
  let still: React.ReactNode = null; // drawn once
  let moving: React.ReactNode = null; // layers above it

  if (ready && (kind === "cloud" || kind === "pages")) {
    const cloud = kind === "cloud";
    const s = Math.min(1, (w - 24) / 190);
    const y = cloud ? h * (right ? 0.2 : 0.3) : 0;
    const first = cloud ? y + 180 : 80;
    still = <path d={`M${mid} ${cloud ? y + 50 * s : 0}V${h}`} className="shoulder-dots" />;
    moving = (
      <>
        <div className="shoulder-layer" style={{ clipPath: cloud ? `inset(${y}px 0 0)` : undefined }}>
          <svg className="shoulder-page block" width={w} height={h + 150}>
            {Array.from({ length: Math.ceil((h + 150 - first) / 150) }, (_, i) => <Page key={i} x={mid} y={first + i * 150} />)}
          </svg>
        </div>
        {cloud && (
          <svg className="shoulder-layer" width={w} height={h}>
            <g transform={`translate(${mid} ${y}) scale(${s})`}>
              <path d="M-62 46H60A31 31 0 0 0 66 -15A42 42 0 0 0 -11 -38A33 33 0 0 0 -60 -16A31 31 0 0 0 -62 46Z" className="shoulder-paper" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
              <path d="M0 30V-6M-14 7L0 -8L14 7" fill="none" className="shoulder-hot" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>
        )}
      </>
    );
  } else if (ready && kind === "wind") {
    const gusts = Array.from({ length: Math.floor(h / 92) }, (_, i) => {
      const n = i + (right ? 50 : 0);
      const long = (0.35 + dice(n + 9) * 0.4) * w;
      const curl = 11 + dice(n + 2) * 9;
      const end = dice(n + 6) > 0.4 ? `a${curl} ${curl} 0 1 0 ${-curl} ${-curl}` : "";
      return { n, x: 10 + dice(n + 4) * (w - long - 60), y: 50 + i * 92 + dice(n) * 30, d: `M4 44h${long}${end}`, long };
    });
    const mills = Array.from({ length: Math.floor((h - 200) / 640) + 1 }, (_, i) => ({
      x: w * (i % 2 === (right ? 1 : 0) ? 0.34 : 0.66), y: (right ? 420 : 200) + i * 640, size: (0.75 + dice(i + (right ? 5 : 0)) * 0.4) * (page ? 1.5 : 1), late: -i * 1.7,
    })).filter((m) => m.y + 160 * m.size < h);
    still = (
      <>
        {gusts.map((g) => <path key={g.n} transform={`translate(${g.x} ${g.y - 44})`} d={g.d} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" opacity="0.35" />)}
        {mills.map((m) => <path key={m.y} transform={`translate(${m.x} ${m.y}) scale(${m.size})`} d="M-3 0L-5 150H5L3 0Z" fill="currentColor" opacity="0.5" />)}
      </>
    );
    moving = (
      <>
        {gusts.filter((_, i) => i % 2 === 0).map((g) => (
          <svg key={g.n} className="shoulder-gust" width={g.long + 30} height="50" style={{ left: g.x, top: g.y - 44, animationDelay: `${-dice(g.n + 1) * 5}s` }}>
            <path d={g.d} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          </svg>
        ))}
        {mills.map((m) => <Blades key={m.y} {...m} />)}
      </>
    );
  } else if (ready && kind === "traces") {
    const { list } = traces(w, h, right ? 31 : 4);
    still = list.map(({ d, pads }, i) => (
      <g key={i} fill="none">
        <path d={d} stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
        {pads.map(([x, y]) => <circle key={y} cx={x} cy={y} r="7" className="shoulder-paper" stroke="currentColor" strokeWidth="3.5" />)}
      </g>
    ));
    moving = list.filter((_, i) => i % 3 === 0).map(({ d }, i) => (
      <i key={i} className="shoulder-pulse" style={{ offsetPath: `path("${d}")`, animationDuration: `${h / 140}s`, animationDelay: `${-i * 2.9 - 1}s` }} />
    ));
  } else if (ready && path) {
    if (journey) {
      const beside = (by: number) => line(path.points.map(([x, y], i, all) => {
        const a = all[Math.max(0, i - 1)];
        const b = all[Math.min(all.length - 1, i + 1)];
        const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        return [x + (by * (b[1] - a[1])) / n, y - (by * (b[0] - a[0])) / n] as Point;
      }));
      const d = line(path.points);
      still = (
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          {journey.line === "dots" && <path d={d} strokeWidth="6" strokeDasharray="0.1 19" />}
          {journey.line === "solid" && <path d={d} strokeWidth="5" />}
          {journey.line === "steps" && <><path d={beside(-10)} strokeWidth="9" strokeDasharray="7 41" /><path d={beside(10)} strokeWidth="9" strokeDasharray="7 41" strokeDashoffset="24" /></>}
          {journey.line === "rails" && <><path d={d} strokeWidth="64" strokeDasharray="9 21" strokeLinecap="butt" opacity="0.55" /><path d={beside(-22)} strokeWidth="6" /><path d={beside(22)} strokeWidth="6" /></>}
        </g>
      );
    } else if (kind === "flight") {
      const circle = (l: Route["loops"][number]) => {
        const x = path.points[Math.round(l.y / 6)][0];
        return <circle key={l.y} cx={x + l.side * path.r} cy={l.y} r={path.r} />;
      };
      still = <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round"><path d={line(path.points)} />{path.loops.map(circle)}</g>;
    } else {
      // Two wheel tracks beside the middle line.
      const offset = (by: number) => line(path.points.map(([x, y], i, all) => {
        const a = all[Math.max(0, i - 1)];
        const b = all[Math.min(all.length - 1, i + 1)];
        const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        return [x + (by * (b[1] - a[1])) / n, y - (by * (b[0] - a[0])) / n] as Point;
      }));
      still = <g fill="none" stroke="currentColor" strokeWidth="19" strokeDasharray="6 8"><path d={offset(-27)} /><path d={offset(27)} /></g>;
    }
    moving = (
      <>
        {!(kind === "tracks" && right) && <div className="shoulder-anchor"><div className={`shoulder-ahead ${journey?.drawn ? "is-blank" : ""}`} /></div>}
        {things.map((t) => <div key={t.y} className="shoulder-thing" data-y={t.y} style={{ left: t.x, top: t.y }}>{journey!.things[t.n]}</div>)}
        {kind === "flight" && (
          <svg className="shoulder-gates" width={w} height={h}>
            {path.gates.map(([x, y]) => (
              <g key={y} transform={`translate(${x} ${y})`}>
                <path d="M-44 46V0A44 44 0 0 1 44 0V46" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                <ellipse cx="-44" cy="50" rx="13" ry="5" fill="#f2d21f" />
                <ellipse cx="44" cy="50" rx="13" ry="5" fill="#f2d21f" />
              </g>
            ))}
          </svg>
        )}
        {riders.map((_, i) => (
          <div key={i} className="shoulder-rider">{journey ? journey.rider : kind === "flight" ? <TinyDrone rival={right} /> : <TinyRover />}</div>
        ))}
      </>
    );
  }

  return (
    <div ref={box} className={`shoulder is-${side}`}>
      {still && <svg width={w} height={h} className="shoulder-base">{still}</svg>}
      {moving}
    </div>
  );
}

/** Drawings beside the page on wide screens. Each section gets its own. The parent must be positioned. */
export function Shoulders({ kind, page = false }: { kind: Kind; page?: boolean }) {
  return (
    <div aria-hidden="true" className={`shoulders for-${kind} ${page ? "on-page" : ""}`}>
      <Side kind={kind} side="left" page={page} />
      <Side kind={kind} side="right" page={page} />
    </div>
  );
}
