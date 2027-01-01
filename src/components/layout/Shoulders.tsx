"use client";

import React, { useEffect, useRef, useState } from "react";

type Kind = "cloud" | "pages" | "flight" | "wind" | "tracks" | "traces";
type Point = [number, number];

// The same "random" numbers on every visit.
const dice = (n: number) => {
  const v = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return v - Math.floor(v);
};
const line = (p: Point[]) => p.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

interface Route { points: Point[]; gates: Point[]; loops: { y: number; side: 1 | -1 }[]; r: number }

/** A route that swings from side to side on its way down, with one point for every 6 pixels of height. */
function route(w: number, h: number, swing: number, from: number, loops: boolean): Route {
  const reach = Math.max(8, w / 2 - 62);
  const points: Point[] = [];
  for (let y = 0; y <= h; y += 6) points.push([w / 2 + reach * Math.sin((y / swing) * Math.PI + from), y]);
  // It crosses the middle once per swing. The gates stand there.
  const gates: Point[] = [];
  for (let y = swing; y < h - 90; y += swing) gates.push([w / 2, y]);
  // At every second turn it flies a circle.
  const out: Route["loops"] = [];
  if (loops) for (let y = swing / 2; y < h - 130; y += swing * 2) out.push({ y, side: Math.sin((y / swing) * Math.PI + from) > 0 ? -1 : 1 });
  return { points, gates, loops: out, r: Math.min(46, reach * 0.8) };
}

/** How the rider stands at each height: [height, x, turn in degrees]. */
function poses(path: Route, kind: Kind) {
  const last = path.points.length - 1;
  return path.points.map(([x, y], i): [number, number, number] => {
    const a = path.points[Math.max(0, i - 3)];
    const b = path.points[Math.min(last, i + 3)];
    const lean = (b[0] - a[0]) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1);
    return [y, x, kind === "flight" ? lean * 24 : (-Math.asin(lean) * 180) / Math.PI];
  });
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

const HANG = { left: 0.62, right: 0.5 }; // how far down the window the drone and the rover stay

function Side({ kind, side }: { kind: Kind; side: "left" | "right" }) {
  const box = useRef<HTMLDivElement>(null);
  const rider = useRef<HTMLDivElement>(null);
  const loop = useRef<HTMLDivElement>(null);
  const [[w, h], setSize] = useState<[number, number]>([0, 0]);
  const right = side === "right";
  const rides = kind === "flight" || kind === "tracks";
  const hang = HANG[side];
  const path = React.useMemo(
    () => (w > 90 && rides ? route(w, h, kind === "flight" ? 420 : 520, right ? Math.PI : 0, kind === "flight") : null),
    [w, h, kind, right, rides],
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

  // The browser keeps the rider at one height of the window. Only its sideways place and its lean change here.
  useEffect(() => {
    const el = box.current;
    const me = rider.current;
    if (!path || !el || !me) return;
    const pose = poses(path, kind);
    const look = ([, x, turn]: [number, number, number]) => `translateX(${x.toFixed(1)}px) rotate(${turn.toFixed(2)}deg)`;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const place = () => Math.min(h, Math.max(0, window.innerHeight * hang - el.getBoundingClientRect().top));
    let slide: Animation | null = null;
    let frame = 0;
    let shown = NaN;
    let last = 0;
    let before = place();

    // Newer browsers tie it to the scroll position themselves, away from the page's own work.
    const Timeline = (window as unknown as { ViewTimeline?: new (o: object) => AnimationTimeline }).ViewTimeline;
    const link = () => {
      slide?.cancel();
      slide = null;
      if (!Timeline) return;
      const tall = window.innerHeight;
      const at = (y: number) => (tall * (1 - hang) + y) / (tall + h);
      const steps = pose.filter((_, i) => i % 4 === 0 || i === pose.length - 1);
      slide = me.animate(
        [{ transform: look(steps[0]), offset: 0 }, ...steps.map((p) => ({ transform: look(p), offset: at(p[0]) })), { transform: look(steps[steps.length - 1]), offset: 1 }],
        { timeline: new Timeline({ subject: el, axis: "block" }), fill: "both", easing: "linear" } as KeyframeAnimationOptions,
      );
    };
    link();

    const step = (now: number) => {
      frame = 0;
      const y = place();
      const passed = path.loops.find((l) => (before < l.y) !== (y < l.y) && Math.abs(y - before) < 500);
      const down = y > before;
      before = y;
      if (passed && loop.current && !still && !loop.current.getAnimations().length) {
        const turns = Array.from({ length: 25 }, (_, k) => {
          const t = ((down ? k : 24 - k) / 24) * 2 * Math.PI;
          return { transform: `translate(${(passed.side * path.r * (1 - Math.cos(t))).toFixed(1)}px, ${(path.r * Math.sin(t)).toFixed(1)}px)` };
        });
        loop.current.animate(turns, { duration: 1000, easing: "ease-in-out" });
      }
      if (slide) return;
      // Older browsers: glide to the place instead of jumping there.
      if (Number.isNaN(shown) || still) shown = y;
      const gap = Math.min(now - last, 34);
      last = now;
      shown += (y - shown) * (1 - Math.exp(-gap / 70));
      if (Math.abs(y - shown) < 0.4) shown = y;
      const i = Math.min(pose.length - 1, shown / 6);
      const [a, b] = [pose[Math.floor(i)], pose[Math.ceil(i)]];
      const part = i % 1;
      me.style.transform = look([shown, a[1] + (b[1] - a[1]) * part, a[2] + (b[2] - a[2]) * part]);
      if (shown !== y) frame = requestAnimationFrame(step);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(step); };
    const resize = () => { link(); queue(); };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      slide?.cancel();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", resize);
    };
  }, [path, kind, h, hang]);

  const mid = w / 2;
  const ready = w > 90 && h > 60;
  const lower = { "--hang": `${hang * 100}vh` } as React.CSSProperties;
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
      x: w * (i % 2 === (right ? 1 : 0) ? 0.34 : 0.66), y: (right ? 420 : 200) + i * 640, size: 0.75 + dice(i + (right ? 5 : 0)) * 0.4, late: -i * 1.7,
    }));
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
    moving = list.filter((_, i) => i % 2 === 0).map(({ d }, i) => (
      <i key={i} className="shoulder-pulse" style={{ offsetPath: `path("${d}")`, animationDuration: `${h / 140}s`, animationDelay: `${-i * 2.9 - 1}s` }} />
    ));
  } else if (ready && path) {
    if (kind === "flight") {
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
        <div className="shoulder-anchor" style={lower}><div className="shoulder-ahead" /></div>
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
        {!(kind === "tracks" && right) && (
          <div className="shoulder-anchor is-rider" style={lower}>
            <div ref={loop} className="shoulder-loop">
              <div ref={rider} className="shoulder-rider">{kind === "flight" ? <TinyDrone rival={right} /> : <TinyRover />}</div>
            </div>
          </div>
        )}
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
export function Shoulders({ kind }: { kind: Kind }) {
  return (
    <div aria-hidden="true" className={`shoulders for-${kind}`}>
      <Side kind={kind} side="left" />
      <Side kind={kind} side="right" />
    </div>
  );
}
