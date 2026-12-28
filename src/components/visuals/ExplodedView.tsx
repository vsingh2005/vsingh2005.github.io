"use client";

import React, { useEffect, useRef } from "react";

export interface ExplodedPart {
  id: string;
  // Place in the sprite sheet, in its pixels (the sheet holds 4 pixels per drawing unit).
  sx: number;
  sy: number;
  // Size and exploded position in drawing units, then the offset back to the assembled position.
  w: number;
  h: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
}

export interface ExplodedLabel {
  text: string;
  x: number;
  y: number;
  align: "left" | "right" | "center";
  line: [number, number, number, number];
  mine?: boolean;
  small?: boolean; // also shown on phones
}

export interface ExplodedDrawing {
  parts: ExplodedPart[];
  sheet: string;
  // Edges of the finished drawing, with room for the labels.
  frame: { left: number; top: number; width: number; height: number };
  // When each part starts to leave, from 0 to 1. Outer parts go first.
  start: Record<string, number>;
  labels: ExplodedLabel[];
  alt: string;
  // The part everything else moves away from. It stays centred.
  anchor?: string;
  // A single render of the finished machine, shown until the parts start to move.
  whole?: { src: string; x: number; y: number; w: number; h: number };
  maxZoom: number;
}

const DENSITY = 4;
const TRAVEL = 0.55;
const SHIFT = { left: "0", right: "-100%", center: "-50%" };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };

function draw(ctx: CanvasRenderingContext2D, d: ExplodedDrawing, sheet: HTMLImageElement, whole: HTMLImageElement | null, e: number) {
  const { frame } = d;
  const scale = ctx.canvas.width / frame.width;
  const g = ease(e);
  const base = d.parts.find((p) => p.id === d.anchor) ?? { dx: 0, dy: 0 };

  // Place every part, then frame them all, so nothing leaves the stage on the way out.
  let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
  let endLeft = Infinity, endTop = Infinity, endRight = -Infinity, endBottom = -Infinity;
  const placed = d.parts.map((p) => {
    const t = ease((e - (d.start[p.id] ?? 0)) / TRAVEL);
    const x = p.x + base.dx * (1 - g) + (p.dx - base.dx) * (1 - t);
    const y = p.y + base.dy * (1 - g) + (p.dy - base.dy) * (1 - t);
    left = Math.min(left, x);
    top = Math.min(top, y);
    right = Math.max(right, x + p.w);
    bottom = Math.max(bottom, y + p.h);
    endLeft = Math.min(endLeft, p.x);
    endTop = Math.min(endTop, p.y);
    endRight = Math.max(endRight, p.x + p.w);
    endBottom = Math.max(endBottom, p.y + p.h);
    return { p, x, y };
  });
  // Ease in the drawing's own margins, so the last frame matches the label positions exactly.
  left -= (endLeft - frame.left) * g;
  top -= (endTop - frame.top) * g;
  right += (frame.left + frame.width - endRight) * g;
  bottom += (frame.top + frame.height - endBottom) * g;
  const zoom = scale * Math.min(d.maxZoom, frame.width / (right - left), frame.height / (bottom - top));

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.imageSmoothingQuality = "high";
  ctx.setTransform(
    zoom, 0, 0, zoom,
    (scale * frame.width - zoom * (left + right)) / 2,
    (scale * frame.height - zoom * (top + bottom)) / 2,
  );

  if (e > 0 || !whole) {
    for (const { p, x, y } of placed) {
      ctx.drawImage(sheet, p.sx, p.sy, p.w * DENSITY, p.h * DENSITY, x, y, p.w, p.h);
    }
  }
  const cover = 1 - clamp(e / 0.05);
  if (whole && d.whole && cover > 0) {
    ctx.globalAlpha = cover;
    ctx.drawImage(whole, d.whole.x - base.dx * g, d.whole.y - base.dy * g, d.whole.w, d.whole.h);
    ctx.globalAlpha = 1;
  }
}

export function ExplodedView({ drawing, flip = false, children }: {
  drawing: ExplodedDrawing;
  /** On large screens, put the drawing on the left and the text on the right. */
  flip?: boolean;
  children: React.ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const pinned = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { frame, labels } = drawing;

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !track.current || !pinned.current || !stage.current) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sheet = new Image();
    const whole = drawing.whole ? new Image() : null;
    let queued = 0;
    let ready = false;

    const render = () => {
      queued = 0;
      if (!ready || !track.current || !pinned.current || !stage.current) return;
      const room = track.current.offsetHeight - pinned.current.offsetHeight;
      const top = parseFloat(getComputedStyle(pinned.current).top) || 0;
      const p = still.matches || room <= 0 ? 1 : clamp((top - track.current.getBoundingClientRect().top) / room);
      draw(ctx, drawing, sheet, whole, clamp((p - 0.06) / 0.72));
      stage.current.style.setProperty("--labels", String(ease((p - 0.74) / 0.12)));
    };
    const queue = () => { if (!queued) queued = requestAnimationFrame(render); };
    const resize = () => {
      // The observer can still fire once after the page has been left.
      if (!stage.current) return;
      const width = Math.round(stage.current.clientWidth * Math.min(window.devicePixelRatio || 1, 3));
      if (ctx.canvas.width !== width) {
        ctx.canvas.width = width;
        ctx.canvas.height = Math.round((width * frame.height) / frame.width);
      }
      queue();
    };

    // The sheets are large, so fetch them only once the drawing is about a screen away.
    const loader = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      loader.disconnect();
      sheet.src = drawing.sheet;
      if (whole && drawing.whole) whole.src = drawing.whole.src;
      Promise.all([sheet.decode(), whole?.decode()]).then(() => { ready = true; queue(); }).catch(() => {});
    }, { rootMargin: "150% 0px" });
    loader.observe(track.current);

    const watcher = new ResizeObserver(resize);
    watcher.observe(stage.current);
    window.addEventListener("scroll", queue, { passive: true });
    still.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(queued);
      watcher.disconnect();
      loader.disconnect();
      window.removeEventListener("scroll", queue);
      still.removeEventListener("change", queue);
    };
  }, [drawing, frame]);

  return (
    <div ref={track} className="exploded-track">
      <div
        ref={pinned}
        className="exploded-pinned flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-4 lg:gap-8 pt-6 lg:pt-0"
      >
        <div className={`lg:col-span-4 ${flip ? "lg:order-last" : ""}`}>{children}</div>

        <div className="lg:col-span-8 flex-1 min-h-0 flex items-center justify-center">
          <div
            ref={stage}
            className="exploded-stage relative"
            style={{ aspectRatio: `${frame.width} / ${frame.height}`, "--shape": frame.width / frame.height } as React.CSSProperties}
          >
            <canvas ref={canvas} role="img" aria-label={drawing.alt} className="absolute inset-0 w-full h-full" />
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ opacity: "var(--labels, 0)" }}>
              <svg
                viewBox={`${frame.left} ${frame.top} ${frame.width} ${frame.height}`}
                className="absolute inset-0 w-full h-full"
              >
                {labels.map((l) => (
                  <line
                    key={l.text}
                    x1={l.line[0]} y1={l.line[1]} x2={l.line[2]} y2={l.line[3]}
                    stroke="currentColor"
                    strokeWidth="1.25"
                    vectorEffect="non-scaling-stroke"
                    className={`${l.small ? "" : "hidden sm:block"} ${l.mine ? "text-accent" : "text-brand-slate dark:text-gray-400"}`}
                  />
                ))}
              </svg>
              {labels.map((l) => (
                <span
                  key={l.text}
                  className={`absolute whitespace-nowrap text-sm font-semibold ${l.small ? "" : "hidden sm:block"} ${l.mine ? "text-accent" : "text-brand-navy dark:text-white"}`}
                  style={{
                    left: `${((l.x - frame.left) / frame.width) * 100}%`,
                    top: `${((l.y - frame.top) / frame.height) * 100}%`,
                    transform: `translate(${SHIFT[l.align]}, -50%)`,
                  }}
                >
                  {l.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
