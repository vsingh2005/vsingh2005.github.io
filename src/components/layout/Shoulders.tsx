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

/** A route that swings from side to side on its way down. With loops, it flies a circle at every second turn. */
function route(w: number, h: number, swing: number, from: number, loops: boolean) {
  const middle = w / 2;
  const reach = Math.max(8, w / 2 - 62);
  const out: Point[] = [];
  const gates: Point[] = [];
  let turn = 0;
  for (let y = 0; y <= h; y += 6) {
    const a = (y / swing) * Math.PI + from;
    const x = middle + reach * Math.sin(a);
    out.push([x, y]);
    const n = Math.floor(a / Math.PI + 0.5);
    if (Math.floor(a / Math.PI) !== Math.floor((a - (6 / swing) * Math.PI) / Math.PI) && y > 90 && y < h - 90) gates.push([x, y]);
    if (loops && n !== turn && y > 60 && y < h - 120) {
      turn = n;
      if (n % 2 === 0) {
        const side = Math.sin(a) > 0 ? -1 : 1;
        const r = Math.min(46, reach * 0.8);
        for (let k = 1; k <= 30; k++) {
          const t = (k / 30) * 2 * Math.PI;
          out.push([x + side * r * (1 - Math.cos(t)), y + r * Math.sin(t)]);
        }
      }
    }
    if (!loops || turn === 0) turn = n;
  }
  return { points: out, gates };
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

const Page = ({ x, y, late }: { x: number; y: number; late: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="shoulder-page" style={{ animationDelay: `${late}s` }}>
      <path d="M-17 -22H7L17 -12V22H-17Z" className="shoulder-paper" strokeWidth="2.5" strokeLinejoin="round" stroke="currentColor" />
      <path d="M7 -22V-12H17M-9 -3H9M-9 5H9M-9 13H3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </g>
);

const Mill = ({ x, y, size, late }: { x: number; y: number; size: number; late: number }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <path d="M-3 0L-5 150H5L3 0Z" fill="currentColor" opacity="0.5" />
    <g className="shoulder-mill" style={{ animationDelay: `${late}s` }}>
      {[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M-4 -6C-9 -24 -5 -52 0 -70C4 -52 5 -24 4 -6Z" fill="currentColor" opacity="0.85" />)}
    </g>
    <circle r="7" fill="currentColor" />
  </g>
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

function Side({ kind, side }: { kind: Kind; side: "left" | "right" }) {
  const box = useRef<HTMLDivElement>(null);
  const rider = useRef<HTMLDivElement>(null);
  const done = useRef<SVGRectElement>(null);
  const [[w, h], setSize] = useState<[number, number]>([0, 0]);
  const right = side === "right";
  const rides = kind === "flight" || kind === "tracks";
  const path = React.useMemo(
    () => (w > 90 && rides ? route(w, h, kind === "flight" ? 420 : 520, right ? Math.PI : 0, kind === "flight") : null),
    [w, h, kind, right, rides],
  );

  useEffect(() => {
    if (!box.current) return;
    const watcher = new ResizeObserver(([entry]) => setSize([Math.round(entry.contentRect.width), Math.round(entry.contentRect.height)]));
    watcher.observe(box.current);
    return () => watcher.disconnect();
  }, []);

  // The drone and the rover follow the page as it scrolls.
  useEffect(() => {
    if (!path || !box.current) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const long = [0];
    path.points.forEach((p, i) => { if (i) long.push(long[i - 1] + Math.hypot(p[0] - path.points[i - 1][0], p[1] - path.points[i - 1][1])); });
    let shown = NaN;
    let frame = 0;
    let last = 0;
    const step = (now: number) => {
      frame = 0;
      const area = box.current?.getBoundingClientRect();
      if (!area) return;
      const to = Math.min(1, Math.max(0, (window.innerHeight * (right ? 0.5 : 0.62) - area.top) / area.height)) * long[long.length - 1];
      if (area.bottom < -200 || area.top > window.innerHeight + 200) { shown = to; return; }
      const gap = Math.min(now - last, 34);
      last = now;
      if (Number.isNaN(shown) || still.matches) shown = to;
      const moving = Math.abs(to - shown) > 0.5;
      shown = moving ? shown + (to - shown) * (1 - Math.exp(-gap / 160)) : to;
      let low = 0;
      let high = long.length - 1;
      while (high - low > 1) { const mid = (low + high) >> 1; if (long[mid] <= shown) low = mid; else high = mid; }
      const part = (shown - long[low]) / (long[high] - long[low] || 1);
      const [a, b] = [path.points[low], path.points[high]];
      const x = a[0] + (b[0] - a[0]) * part;
      const y = a[1] + (b[1] - a[1]) * part;
      // The drone leans into its turns. The rover points along its tracks.
      const ahead = path.points[Math.min(path.points.length - 1, low + 4)];
      const behind = path.points[Math.max(0, low - 4)];
      const far = Math.hypot(ahead[0] - behind[0], ahead[1] - behind[1]) || 1;
      const turn = kind === "flight" ? ((ahead[0] - behind[0]) / far) * 24 : (-Math.asin((ahead[0] - behind[0]) / far) * 180) / Math.PI;
      if (rider.current) rider.current.style.transform = `translate(${x}px, ${y}px) rotate(${turn}deg)`;
      done.current?.setAttribute("height", String(y));
      if (moving) queue();
    };
    const queue = () => {
      if (frame) return;
      if (performance.now() - last > 100) last = performance.now() - 16;
      frame = requestAnimationFrame(step);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [path, kind, right]);

  const mid = w / 2;
  const clip = `shoulder-${kind}-${side}`;
  let art: React.ReactNode = null;

  if (w > 90 && h > 60) {
    if (kind === "cloud") {
      const s = Math.min(1, (w - 24) / 190);
      const y = h * (right ? 0.2 : 0.3);
      art = (
        <>
          <path d={`M${mid} ${y + 50 * s}V${h}`} className="shoulder-dots" />
          {Array.from({ length: Math.floor((h - y - 130) / 150) }, (_, i) => <Page key={i} x={mid} y={y + 180 + i * 150} late={-i * 1.1} />)}
          <g transform={`translate(${mid} ${y}) scale(${s})`}>
            <path d="M-62 46H60A31 31 0 0 0 66 -15A42 42 0 0 0 -11 -38A33 33 0 0 0 -60 -16A31 31 0 0 0 -62 46Z" className="shoulder-paper" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
            <path d="M0 30V-6M-14 7L0 -8L14 7" fill="none" className="shoulder-hot" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      );
    } else if (kind === "pages") {
      art = (
        <>
          <path d={`M${mid} 0V${h}`} className="shoulder-dots" />
          {Array.from({ length: Math.floor((h - 40) / 150) }, (_, i) => <Page key={i} x={mid} y={80 + i * 150} late={-i * 1.1 - 0.4} />)}
        </>
      );
    } else if (kind === "wind") {
      const rows = Math.floor(h / 92);
      art = (
        <>
          {Array.from({ length: rows }, (_, i) => {
            const n = i + (right ? 50 : 0);
            const y = 50 + i * 92 + dice(n) * 30;
            const long = (0.35 + dice(n + 9) * 0.4) * w;
            const x = 10 + dice(n + 4) * (w - long - 60);
            const curl = 11 + dice(n + 2) * 9;
            const d = dice(n + 6) > 0.4 ? `M${x} ${y}H${x + long}a${curl} ${curl} 0 1 0 ${-curl} ${-curl}` : `M${x} ${y}H${x + long}`;
            return (
              <g key={i} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
                <path d={d} opacity="0.3" />
                <path d={d} pathLength="1" className="shoulder-gust" style={{ animationDelay: `${-dice(n + 1) * 5}s` }} />
              </g>
            );
          })}
          {Array.from({ length: Math.floor((h - 200) / 640) + 1 }, (_, i) => (
            <Mill key={i} x={w * (i % 2 === (right ? 1 : 0) ? 0.34 : 0.66)} y={(right ? 420 : 200) + i * 640} size={0.75 + dice(i + (right ? 5 : 0)) * 0.4} late={-i * 1.7} />
          ))}
        </>
      );
    } else if (kind === "traces") {
      const t = traces(w, h, right ? 31 : 4);
      art = t.list.map(({ d, pads }, i) => (
        <g key={i} fill="none">
          <path d={d} stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
          {pads.map(([x, y]) => <circle key={y} cx={x} cy={y} r="7" className="shoulder-paper" stroke="currentColor" strokeWidth="3.5" />)}
          {i % 2 === 0 && <path d={d} pathLength="100" className="shoulder-pulse" style={{ animationDuration: `${h / 140}s`, animationDelay: `${-i * 1.9}s` }} />}
        </g>
      ));
    } else if (path && kind === "flight") {
      const d = line(path.points);
      art = (
        <>
          <clipPath id={clip}><rect ref={done} width={w} height="0" /></clipPath>
          <path d={d} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 13" opacity="0.6" />
          <path d={d} fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" clipPath={`url(#${clip})`} />
          {path.gates.map(([x, y]) => (
            <g key={y} transform={`translate(${x} ${y})`}>
              <path d="M-44 46V0A44 44 0 0 1 44 0V46" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
              <ellipse cx="-44" cy="50" rx="13" ry="5" fill="#f2d21f" />
              <ellipse cx="44" cy="50" rx="13" ry="5" fill="#f2d21f" />
            </g>
          ))}
        </>
      );
    } else if (path) {
      // Two wheel tracks beside the middle line.
      const offset = (by: number) => line(path.points.map(([x, y], i, all) => {
        const a = all[Math.max(0, i - 1)];
        const b = all[Math.min(all.length - 1, i + 1)];
        const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        return [x + (by * (b[1] - a[1])) / n, y - (by * (b[0] - a[0])) / n] as Point;
      }));
      const both = (
        <g fill="none" stroke="currentColor" strokeWidth="19" strokeDasharray="6 8">
          <path d={offset(-27)} />
          <path d={offset(27)} />
        </g>
      );
      art = (
        <>
          <clipPath id={clip}><rect ref={done} width={w} height="0" /></clipPath>
          <g opacity="0.3">{both}</g>
          <g clipPath={`url(#${clip})`}>{both}</g>
        </>
      );
    }
  }

  return (
    <div ref={box} className={`shoulder is-${side}`}>
      {art && <svg width={w} height={h}>{art}</svg>}
      {path && !(kind === "tracks" && right) && (
        <div ref={rider} className="shoulder-rider">{kind === "flight" ? <TinyDrone rival={right} /> : <TinyRover />}</div>
      )}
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
