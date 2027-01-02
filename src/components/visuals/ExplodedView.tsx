"use client";

import React, { useEffect, useRef, useState } from "react";
import { OUTLINES } from "@/data/outlines";
import { scrolled } from "@/lib/places";
import { Shoulders } from "@/components/layout/Shoulders";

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
  // Slide this far first, to get clear of a neighbour, and then move to the exploded position.
  back?: [number, number];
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

/** What a part does. It shows when someone points at the part, taps it, or picks its label. */
export interface ExplodedNote {
  title: string; // the same text as the label, if the part has one
  ids: string[];
  text: string;
  role?: string; // what Vansh did on it
}

/** A turning rotor, pre-drawn at many angles. Angles run from straight up, towards the viewer. */
export interface ExplodedRotor {
  sheet: string;
  density: number;
  // Where the shaft sits when assembled, and how one unit up or sideways in the rotor's plane looks on the page.
  hub: [number, number];
  up: [number, number];
  side: [number, number];
  // How far the blades and the nose cone move out along the shaft, and the blades away from it.
  bladeMove: [number, number];
  noseMove: [number, number];
  spread: number;
  reach: number;
  // Each picture: place in the sheet in pixels, then size and offset from the shaft in drawing units.
  blades: number[][];
  nose: number[][];
}

/** Flat parts that spin about an upright axis, pre-drawn at many angles. The pictures cover a third of a turn. */
export interface ExplodedSpinners {
  sheet: string;
  density: number;
  // The axis, from the part's top left corner, and how flat a circle on the ground looks.
  hub: [number, number];
  tilt: number;
  // Which parts spin, and which way. The pictures turn counterclockwise (1). A part that turns the other way is
  // drawn mirrored, because a real propeller that turns the other way has mirrored blades.
  turns: Record<string, number>;
  // Each picture: place in the sheet in pixels, then size and offset from the axis in drawing units.
  pictures: number[][];
}

/** A claw, pre-drawn from shut to wide open, and the actuators whose rods move with it. */
export interface ExplodedJaws {
  sheet: string;
  density: number;
  part: string;
  // One picture's size and its offset from the part's own corner, in drawing units; then each picture's place in the sheet.
  size: number[];
  offset: number[];
  pictures: number[][];
  rest: number; // how far open it stands when the labels show, from 0 to 1
  // Each picture: place in the sheet in pixels, then size in drawing units. Steps: turn in degrees about the hinge, and how far the rod is out.
  pushers: Record<string, { body: number[]; rod: number[]; hinge: number[]; along: number[]; steps: number[][] }>;
}

export interface ExplodedDrawing {
  jaws?: ExplodedJaws;
  sheetSize?: [number, number]; // the sheet in pixels, for the small pictures
  notes?: ExplodedNote[];
  spinners?: ExplodedSpinners;
  rotor?: ExplodedRotor;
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
  maxZoom: number;
}

const DENSITY = 4;
const TRAVEL = 0.55;
const SHIFT = { left: "0", right: "-100%", center: "-50%" };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };

const STEPS = 120;
const SPREAD = 16; // how many steps the camera path is averaged over
const FOLLOW = 38; // milliseconds the drawing takes to close most of the gap to the scroll position

const TURNS = 480; // degrees the rotor turns on its way in; a multiple of 120, so it stops with one blade up

const BITES = 3.5; // how often the claw opens and shuts on the way

const SPINS = 1440; // the same for propellers, which are quicker

// The fastest a rotor or propeller may turn, in degrees per second. Any faster and its blades seem to jump.
const TOP_SPEED = { rotor: 420, spinners: 1100 };
const WEIGHT = 130; // milliseconds it takes to speed up or slow down

interface Camera { x: number; y: number; zoom: number }

/** Every part's place at one moment of the move. */
function place(d: ExplodedDrawing, e: number) {
  const g = ease(e);
  const base = d.parts.find((p) => p.id === d.anchor) ?? { dx: 0, dy: 0 };
  return d.parts.map((p) => {
    const along = clamp((e - (d.start[p.id] ?? 0)) / TRAVEL);
    const [bx, by] = p.back ?? [0, 0];
    const slide = p.back ? ease(along / 0.42) : 0;
    const t = p.back ? ease((along - 0.3) / 0.7) : ease(along);
    return {
      p,
      x: p.x + base.dx * (1 - g) + (p.dx - base.dx) * (1 - t) + bx * (slide - t),
      y: p.y + base.dy * (1 - g) + (p.dy - base.dy) * (1 - t) + by * (slide - t),
    };
  });
}

/** Where the rotor's two halves are at one moment of the move. */
function placeRotor(r: ExplodedRotor, e: number) {
  const out = ease((e - 0.08) / TRAVEL);
  const nose = ease(e / TRAVEL);
  return {
    blades: [r.hub[0] + r.bladeMove[0] * out, r.hub[1] + r.bladeMove[1] * out],
    nose: [r.hub[0] + r.noseMove[0] * nose, r.hub[1] + r.noseMove[1] * nose],
    spread: r.spread * out,
  };
}

/** The room the rotor needs at any angle, so the blades never touch the edge while they turn. */
function rotorBox(r: ExplodedRotor, e: number) {
  const at = placeRotor(r, e);
  const size = r.reach + at.spread;
  const w = size * Math.hypot(r.up[0], r.side[0]);
  const h = size * Math.hypot(r.up[1], r.side[1]);
  return { left: at.blades[0] - w, right: at.blades[0] + w, top: at.blades[1] - h, bottom: at.blades[1] + h };
}

function drawRotor(ctx: CanvasRenderingContext2D, r: ExplodedRotor, sheet: Sheet, e: number, angle: number) {
  const at = placeRotor(r, e);
  const m = ctx.getTransform();
  const picture = ([sx, sy, w, h, x, y]: number[]) =>
    ctx.drawImage(sheet.picture, sx * sheet.scale, sy * sheet.scale, w * r.density * sheet.scale, h * r.density * sheet.scale, x, y, w, h);

  const det = r.up[0] * r.side[1] - r.side[0] * r.up[1];
  const blade = (turn: number) => {
    const step = 360 / r.blades.length;
    const deg = ((turn % 360) + 360) % 360;
    const index = Math.round(deg / step);
    const rad = (deg * Math.PI) / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    // The pictures are a few degrees apart. Turn the nearest one the rest of the way within the rotor's plane.
    const rest = ((deg - index * step) * Math.PI) / 180;
    const rc = Math.cos(rest);
    const rs = Math.sin(rest);
    const u = [r.up[0] * rc + r.side[0] * rs, r.up[1] * rc + r.side[1] * rs];
    const v = [r.side[0] * rc - r.up[0] * rs, r.side[1] * rc - r.up[1] * rs];
    ctx.setTransform(m);
    ctx.translate(
      at.blades[0] + at.spread * (r.up[0] * c + r.side[0] * s),
      at.blades[1] + at.spread * (r.up[1] * c + r.side[1] * s),
    );
    ctx.transform(
      (u[0] * r.side[1] - v[0] * r.up[1]) / det,
      (u[1] * r.side[1] - v[1] * r.up[1]) / det,
      (v[0] * r.up[0] - u[0] * r.side[0]) / det,
      (v[1] * r.up[0] - u[1] * r.side[0]) / det,
      0, 0,
    );
    picture(r.blades[index % r.blades.length]);
  };

  // Blades that point away from the viewer go behind the nose cone.
  const turns = [0, 120, 240]
    .map((t) => angle + t)
    .map((t) => ({ t, depth: 0.76 * Math.cos((t * Math.PI) / 180) + Math.sin((t * Math.PI) / 180) }))
    .sort((a, b) => a.depth - b.depth);
  turns.filter((t) => t.depth < 0).forEach((t) => blade(t.t));
  ctx.setTransform(m);
  ctx.translate(at.nose[0], at.nose[1]);
  const third = ((angle % 120) + 120) % 120;
  picture(r.nose[Math.round((third / 120) * r.nose.length) % r.nose.length]);
  turns.filter((t) => t.depth >= 0).forEach((t) => blade(t.t));
  ctx.setTransform(m);
}

/** A sheet, already at the size it is drawn in. Scaling a big picture down on every frame is slow. */
interface Sheet { picture: CanvasImageSource; scale: number }

/** Unpacked and scaled away from the main thread, so the page keeps scrolling meanwhile. */
async function prepare(file: Blob, density: number, wanted: number): Promise<Sheet> {
  const scale = Math.min(1, Math.max(0.25, wanted / density));
  const full = await createImageBitmap(file);
  if (scale > 0.97) return { picture: full, scale: 1 };
  const picture = await createImageBitmap(full, { resizeWidth: Math.round(full.width * scale), resizeHeight: Math.round(full.height * scale), resizeQuality: "high" });
  full.close();
  return { picture, scale };
}

function drawSpinner(ctx: CanvasRenderingContext2D, s: ExplodedSpinners, sheet: Sheet, x: number, y: number, angle: number, way: number) {
  const step = 120 / s.pictures.length;
  const deg = ((angle % 120) + 120) % 120;
  const index = Math.round(deg / step);
  const rest = ((deg - index * step) * Math.PI) / 180;
  const c = Math.cos(rest);
  const n = Math.sin(rest);
  const [sx, sy, w, h, ox, oy] = s.pictures[index % s.pictures.length];
  ctx.save();
  ctx.translate(x + s.hub[0], y + s.hub[1]);
  ctx.scale(way, 1);
  // Turn the nearest picture the rest of the way, flat on the ground.
  ctx.transform(c, -n * s.tilt, n / s.tilt, c, 0, 0);
  ctx.drawImage(sheet.picture, sx * sheet.scale, sy * sheet.scale, w * s.density * sheet.scale, h * s.density * sheet.scale, ox, oy, w, h);
  ctx.restore();
}

/** How far open the claw is. It swings between shut and wide open, and ends at rest. */
const bite = (rest: number, turn: number) => 0.5 - 0.5 * Math.cos(2 * Math.PI * BITES * turn + Math.acos(1 - 2 * rest));

/** Draws the claw or one of its actuators. False if the part is neither. */
function drawJaw(ctx: CanvasRenderingContext2D, j: ExplodedJaws, sheet: Sheet, id: string, x: number, y: number, open: number) {
  const at = clamp(open) * (j.pictures.length - 1);
  const k = j.density * sheet.scale;
  if (id === j.part) {
    const [sx, sy] = j.pictures[Math.round(at)];
    const [w, h] = j.size;
    ctx.drawImage(sheet.picture, sx * sheet.scale, sy * sheet.scale, w * k, h * k, x + j.offset[0], y + j.offset[1], w, h);
    return true;
  }
  const pusher = j.pushers[id];
  if (!pusher) return false;
  const [a, b] = [pusher.steps[Math.floor(at)], pusher.steps[Math.ceil(at)]];
  const [turn, out] = a.map((v, i) => v + (b[i] - v) * (at % 1));
  const [hx, hy] = pusher.hinge;
  ctx.save();
  ctx.translate(x + hx, y + hy);
  ctx.rotate((turn * Math.PI) / 180);
  // The rod first: the tube hides its other end.
  for (const [[sx, sy, w, h], by] of [[pusher.rod, out], [pusher.body, 0]] as [number[], number][])
    ctx.drawImage(sheet.picture, sx * sheet.scale, sy * sheet.scale, w * k, h * k, by * pusher.along[0] - hx, by * pusher.along[1] - hy, w, h);
  ctx.restore();
  return true;
}

/**
 * Plan the camera once for the whole move. Following the parts frame by frame makes it jerk each time a different
 * part becomes the outermost one, so the path is averaged. It narrows to nothing at both ends, which keeps the
 * last frame exactly where the labels expect it.
 */
function planCamera(d: ExplodedDrawing): Camera[] {
  const { frame } = d;
  const around = <T,>(list: T[], i: number) => {
    const r = Math.min(SPREAD, i, STEPS - i);
    return list.slice(i - r, i + r + 1);
  };
  // Averaged twice, so the speed changes gently too.
  const smooth = (list: number[]) => {
    const once = list.map((_, i) => { const w = around(list, i); return w.reduce((a, b) => a + b, 0) / w.length; });
    return once.map((_, i) => { const w = around(once, i); return w.reduce((a, b) => a + b, 0) / w.length; });
  };

  const end = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };
  for (const p of d.parts) {
    end.left = Math.min(end.left, p.x);
    end.top = Math.min(end.top, p.y);
    end.right = Math.max(end.right, p.x + p.w);
    end.bottom = Math.max(end.bottom, p.y + p.h);
  }
  if (d.rotor) {
    const b = rotorBox(d.rotor, 1);
    end.left = Math.min(end.left, b.left);
    end.top = Math.min(end.top, b.top);
    end.right = Math.max(end.right, b.right);
    end.bottom = Math.max(end.bottom, b.bottom);
  }
  const boxes = Array.from({ length: STEPS + 1 }, (_, i) => {
    const e = i / STEPS;
    const g = ease(e);
    const box = { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity };
    for (const { p, x, y } of place(d, e)) {
      box.left = Math.min(box.left, x);
      box.top = Math.min(box.top, y);
      box.right = Math.max(box.right, x + p.w);
      box.bottom = Math.max(box.bottom, y + p.h);
    }
    if (d.rotor) {
      const b = rotorBox(d.rotor, e);
      box.left = Math.min(box.left, b.left);
      box.top = Math.min(box.top, b.top);
      box.right = Math.max(box.right, b.right);
      box.bottom = Math.max(box.bottom, b.bottom);
    }
    // Ease in the drawing's own margins.
    box.left -= (end.left - frame.left) * g;
    box.top -= (end.top - frame.top) * g;
    box.right += (frame.left + frame.width - end.right) * g;
    box.bottom += (frame.top + frame.height - end.bottom) * g;
    return box;
  });
  const xs = smooth(boxes.map((b) => (b.left + b.right) / 2));
  const ys = smooth(boxes.map((b) => (b.top + b.bottom) / 2));
  // The zoom that still fits everything around the averaged centre.
  const fits = boxes.map((b, i) => Math.min(
    d.maxZoom,
    frame.width / 2 / Math.max(b.right - xs[i], xs[i] - b.left),
    frame.height / 2 / Math.max(b.bottom - ys[i], ys[i] - b.top),
  ));
  const zooms = smooth(fits.map((_, i) => Math.min(...around(fits, i))));
  return zooms.map((zoom, i) => ({ x: xs[i], y: ys[i], zoom }));
}

function draw(ctx: CanvasRenderingContext2D, d: ExplodedDrawing, path: Camera[], sheet: Sheet, e: number, turnSheet: Sheet | null, turn: number, lit: string[], dim: number) {
  const { frame } = d;
  const scale = ctx.canvas.width / frame.width;
  const i = Math.min(STEPS - 1, Math.floor(e * STEPS));
  const f = e * STEPS - i;
  const mix = (k: keyof Camera) => path[i][k] + (path[i + 1][k] - path[i][k]) * f;
  const zoom = scale * mix("zoom");

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.imageSmoothingQuality = "low"; // the sheet already has the right size
  ctx.setTransform(
    zoom, 0, 0, zoom,
    (scale * frame.width) / 2 - zoom * mix("x"),
    (scale * frame.height) / 2 - zoom * mix("y"),
  );

  for (const { p, x, y } of place(d, e)) {
    ctx.globalAlpha = lit.includes(p.id) ? 1 : 1 - 0.8 * dim;
    const way = d.spinners?.turns[p.id];
    if (way && d.spinners && turnSheet) {
      drawSpinner(ctx, d.spinners, turnSheet, x, y, -SPINS * turn, way);
      continue;
    }
    if (d.jaws && turnSheet && drawJaw(ctx, d.jaws, turnSheet, p.id, x, y, bite(d.jaws.rest, turn))) continue;
    ctx.drawImage(sheet.picture, p.sx * sheet.scale, p.sy * sheet.scale, p.w * DENSITY * sheet.scale, p.h * DENSITY * sheet.scale, x, y, p.w, p.h);
  }
  ctx.globalAlpha = 1;
  if (d.rotor && turnSheet) drawRotor(ctx, d.rotor, turnSheet, e, -TURNS * turn);
}

/** Every part, small, so they can be picked before the drawing comes apart. */
function PartTray({ drawing, note, pick }: { drawing: ExplodedDrawing; note: ExplodedNote | null; pick: (n: ExplodedNote | null) => void }) {
  const notes = drawing.notes ?? [];
  const [sheetWidth, sheetHeight] = drawing.sheetSize ?? [0, 0];
  return (
    <div className="part-tray" style={{ "--columns": Math.ceil(notes.length / 2) } as React.CSSProperties} onPointerLeave={() => pick(null)}>
      {notes.map((n) => {
        const part = drawing.parts.find((p) => p.id === n.ids[0]);
        if (!part) return null;
        const s = Math.min(50 / part.w, 42 / part.h);
        return (
          <button
            key={n.title}
            type="button"
            aria-label={n.title}
            aria-pressed={note === n}
            title={n.title}
            onPointerEnter={() => pick(n)}
            onFocus={() => pick(n)}
            onBlur={() => pick(null)}
            onClick={() => pick(n)}
          >
            <span
              style={{
                width: part.w * s,
                height: part.h * s,
                backgroundImage: `url(${drawing.sheet})`,
                backgroundSize: `${(sheetWidth * s) / DENSITY}px ${(sheetHeight * s) / DENSITY}px`,
                backgroundPosition: `${(-part.sx * s) / DENSITY}px ${(-part.sy * s) / DENSITY}px`,
              }}
            />
          </button>
        );
      })}
    </div>
  );
}

function PartNote({ note, className }: { note: ExplodedNote | null; className: string }) {
  return (
    <div className={className}>
      {note ? (
        <div className="rounded-2xl bg-white/90 dark:bg-surface-darkCard/95 px-5 py-4 shadow-sm">
          <p className="text-lg font-semibold text-brand-navy dark:text-white">{note.title}</p>
          <p className="mt-1 text-base text-brand-slate dark:text-gray-300">{note.text}</p>
          {note.role && <p className="mt-1.5 text-base font-semibold text-accent">{note.role}</p>}
        </div>
      ) : (
        <p className="text-base text-brand-slate dark:text-gray-400">
          Point at a part to see what it does.
        </p>
      )}
    </div>
  );
}

export function ExplodedView({ id, drawing, flip = false, media, children }: {
  id?: string;
  drawing: ExplodedDrawing;
  /** On large screens, put the drawing on the left and the text on the right. */
  flip?: boolean;
  /** Photos or a clip of the real thing, at the foot of the same card. */
  media?: React.ReactNode;
  children: React.ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  const pinned = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { frame, labels, notes } = drawing;
  const [note, setNote] = useState<ExplodedNote | null>(null);
  const lit = useRef<string[]>([]); // the parts that stay bright; kept while the others fade back in
  const [loaded, setLoaded] = useState(false);
  const picked = useRef(false);
  const fromTray = useRef(false);
  const redraw = useRef(() => {});

  const pick = (next: ExplodedNote | null, tray = false) => {
    fromTray.current = tray;
    picked.current = next !== null;
    if (next) lit.current = next.ids;
    setNote(next);
    redraw.current();
  };

  /** The part under the pointer once the drawing is fully apart. Small parts win over the ring around them. */
  const noteAt = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!notes || Number(pinned.current?.style.getPropertyValue("--labels") || 0) < 0.9) return null;
    const box = event.currentTarget.getBoundingClientRect();
    const x = frame.left + ((event.clientX - box.left) / box.width) * frame.width;
    const y = frame.top + ((event.clientY - box.top) / box.height) * frame.height;
    const hit = drawing.parts
      .filter((p) => x >= p.x - 6 && x <= p.x + p.w + 6 && y >= p.y - 6 && y <= p.y + p.h + 6)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    return notes.find((n) => hit && n.ids.includes(hit.id)) ?? null;
  };

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !track.current || !pinned.current || !stage.current) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let source: Blob | null = null;
    let sheet: Sheet | null = null;
    let queued = 0;
    let ready = false;
    const turning = drawing.rotor ?? drawing.spinners ?? drawing.jaws;
    let turnSource: Blob | null = null;
    let turnSheet: Sheet | null = null;
    let prepared = 0; // pixels per drawing unit that the sheets are ready for
    let shown = NaN; // the progress on screen, which trails the scroll position a little
    let last = 0;
    let spun = NaN; // the turning on screen. It has weight: it speeds up and slows down by itself
    let pace = 0;
    const fastest = drawing.rotor ? TOP_SPEED.rotor / TURNS : drawing.spinners ? TOP_SPEED.spinners / SPINS : Infinity;
    let dim = 0; // how far the parts that are not picked have faded
    const path = planCamera(drawing);
    const closest = Math.max(...path.map((c) => c.zoom));
    // Where things are on the page. Measured when the layout changes, not while scrolling.
    let top = 0;
    let height = 0;
    let room = 1;
    let pin = 0;
    let labels = "";

    const measure = () => {
      if (!track.current || !pinned.current) return;
      top = track.current.getBoundingClientRect().top + window.scrollY;
      height = track.current.offsetHeight;
      room = height - pinned.current.offsetHeight;
      pin = parseFloat(getComputedStyle(pinned.current).top) || 0;
    };

    const scale = async () => {
      if (!source) return;
      const wanted = (ctx.canvas.width / frame.width) * closest;
      if (prepared && Math.abs(wanted / prepared - 1) < 0.08) return;
      prepared = wanted;
      const next = await Promise.all([prepare(source, DENSITY, wanted), turnSource && turning ? prepare(turnSource, turning.density, wanted) : null]);
      if (prepared !== wanted) return; // the window changed again in the meantime
      [sheet, turnSheet] = next;
      ready = true;
      queue();
      setLoaded(true);
      // Draw once while it is still off the screen, so the graphics card has the pictures before they are needed.
      if (Number.isNaN(shown)) { shown = -window.innerHeight / Math.max(1, room); spun = NaN; paint(); shown = NaN; }
    };

    const turnAt = () => {
      const from = -window.innerHeight / Math.max(1, room);
      const left = 1 - clamp((shown - from) / (0.74 - from));
      return still.matches ? 0 : left * left;
    };

    const paint = () => {
      // Blades turn from the moment the drawing scrolls into view, and slow to a stop before the labels appear.
      if (!sheet) return;
      draw(ctx, drawing, path, sheet, clamp((shown - 0.06) / 0.72), turnSheet, Number.isNaN(spun) ? turnAt() : spun, lit.current, dim);
    };

    const render = (now: number) => {
      queued = 0;
      if (!ready || !pinned.current) return;
      const from = top - scrolled();
      const p = still.matches || room <= 0 ? 1 : Math.min(1, (pin - from) / room);
      // Off screen, keep up without drawing, so only the drawing in view uses the graphics card.
      if (from + height < -200 || from > window.innerHeight + 200) { shown = p; spun = NaN; return; }
      // A mouse wheel moves the page in jumps. Glide to the new position instead of jumping with it.
      const gap = Math.min(now - last, 34);
      last = now;
      shown = Number.isNaN(shown) || still.matches ? p : shown + (p - shown) * (1 - Math.exp(-gap / FOLLOW));
      if (Math.abs(p - shown) < 0.0005) shown = p;
      const wish = turnAt();
      if (Number.isNaN(spun) || still.matches || fastest === Infinity) { spun = wish; pace = 0; }
      else {
        const t = gap / 1000;
        const want = Math.max(-fastest, Math.min(fastest, (wish - spun) * 7));
        pace += (want - pace) * (1 - Math.exp(-gap / WEIGHT));
        spun += pace * t;
        if (Math.abs(wish - spun) < 0.0006 && Math.abs(pace) < 0.02) { spun = wish; pace = 0; }
      }
      const settled = ease((shown - 0.74) / 0.12);
      if (settled < 0.5 && picked.current && !fromTray.current) { picked.current = false; setNote(null); }
      const goal = picked.current ? 1 : 0;
      dim = still.matches ? goal : dim + (goal - dim) * (1 - Math.exp(-gap / 70));
      if (Math.abs(goal - dim) < 0.01) dim = goal;
      paint();
      const next = settled.toFixed(2);
      if (next !== labels) pinned.current.style.setProperty("--labels", labels = next);
      if (shown !== p || dim !== goal || spun !== wish) queue();
    };
    const queue = () => {
      if (queued) return;
      const from = top - scrolled();
      if (height && (from + height < -600 || from > window.innerHeight + 600) && !Number.isNaN(shown)) { shown = NaN; return; }
      // After a rest, count time from now, not from the last move.
      if (performance.now() - last > 100) last = performance.now() - 16;
      queued = requestAnimationFrame(render);
    };
    redraw.current = queue;
    const resize = () => {
      // A borderless window can reach behind the taskbar. Keep that strip free, so it does not hide the drawing.
      const hidden = window.screenY + window.outerHeight - ((window.screen as Screen & { availTop?: number }).availTop ?? 0) - window.screen.availHeight;
      document.documentElement.style.setProperty("--covered", `${Math.min(80, Math.max(0, hidden || 0))}px`);
      // The observer can still fire once after the page has been left.
      if (!stage.current) return;
      measure();
      const width = Math.min(2000, Math.round(stage.current.clientWidth * Math.min(window.devicePixelRatio || 1, 2)));
      if (ctx.canvas.width !== width) {
        ctx.canvas.width = width;
        ctx.canvas.height = Math.round((width * frame.height) / frame.width);
        // Setting the size clears the canvas, so draw again at once to avoid a blank flash.
        if (ready && !Number.isNaN(shown)) paint();
        scale();
      }
      queue();
    };

    // The sheets are large, so fetch them only once the drawing is about a screen away.
    const loader = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      loader.disconnect();
      const get = (url: string) => fetch(url).then((answer) => answer.blob());
      Promise.all([get(drawing.sheet), turning ? get(turning.sheet) : null])
        .then((files) => { [source, turnSource] = files; return scale(); })
        .catch(() => {});
    }, { rootMargin: "150% 0px" });
    loader.observe(track.current);

    const watcher = new ResizeObserver(resize);
    watcher.observe(stage.current);
    // Anything above that grows or shrinks moves this drawing too.
    const page = new ResizeObserver(() => { measure(); queue(); });
    page.observe(document.body);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", queue, { passive: true });
    still.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(queued);
      watcher.disconnect();
      page.disconnect();
      loader.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", queue);
      still.removeEventListener("change", queue);
    };
  }, [drawing, frame]);

  return (
    <div id={id} className="exploded-band relative">
      <Shoulders kind={id === "turbine" ? "wind" : id === "rover" ? "tracks" : "flight"} />
    <div ref={track} className="exploded-track">
      <div
        ref={pinned}
        className="exploded-pinned max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:grid lg:grid-cols-12 lg:items-center gap-4 lg:gap-8 pt-6 lg:pt-0"
      >
        <div className={`exploded-text lg:col-span-4 ${flip ? "lg:order-last" : ""}`}>{children}
          {notes && (
            <>
              <PartTray drawing={drawing} note={note} pick={(n) => pick(n, true)} />
              <div aria-live="polite" className="part-note hidden lg:block" style={{ "--shown": "var(--labels, 0)" } as React.CSSProperties}>
                <PartNote note={note} className="" />
              </div>
            </>
          )}
          {notes && <p className="lg:hidden mt-1 text-base text-brand-slate dark:text-gray-400">Tap a part to see what it does.</p>}
        </div>

        <div className={`lg:col-span-8 flex-1 min-h-0 flex items-center justify-center ${flip ? "exploded-reach-left" : "exploded-reach-right"}`}>
          <div
            ref={stage}
            className="exploded-stage exploded-glow relative"
            style={{ aspectRatio: `${frame.width} / ${frame.height}`, "--shape": frame.width / frame.height } as React.CSSProperties}
            onPointerMove={(event) => { if (event.pointerType === "mouse") { const n = noteAt(event); if (n !== note) pick(n); } }}
            onPointerLeave={(event) => { if (event.pointerType === "mouse") pick(null); }}
            onClick={(event) => { if (notes) pick(noteAt(event as unknown as React.PointerEvent<HTMLDivElement>)); }}
          >
            {!loaded && OUTLINES[id ?? ""] && (
              <div aria-hidden="true" className="skeleton-outline" style={{ "--outline": `url(${OUTLINES[id ?? ""]})` } as React.CSSProperties} />
            )}
            <canvas ref={canvas} role="img" aria-label={drawing.alt} className="absolute inset-0 w-full h-full" />
            <div className="absolute inset-0 pointer-events-none" style={{ opacity: "var(--labels, 0)" }}>
              <svg
                aria-hidden="true"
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
              {labels.map((l) => {
                const about = notes?.find((n) => n.title === l.text);
                const Tag = about ? "button" : "span";
                return (
                <Tag
                  key={l.text}
                  {...(about ? {
                    type: "button" as const,
                    onFocus: () => pick(about),
                    onBlur: () => pick(null),
                    onPointerMove: (event: React.PointerEvent) => { event.stopPropagation(); if (note !== about) pick(about); },
                    onClick: (event: React.MouseEvent) => { event.stopPropagation(); pick(about); },
                  } : {})}
                  className={`${about ? "pointer-events-auto cursor-pointer rounded-md hover:text-accent" : ""} ${note && note === about ? "!text-accent" : ""} absolute whitespace-nowrap text-sm font-semibold ${l.small ? "" : "hidden sm:block"} ${l.mine ? "text-accent" : "text-brand-navy dark:text-white"}`}
                  style={{
                    left: `${((l.x - frame.left) / frame.width) * 100}%`,
                    top: `${((l.y - frame.top) / frame.height) * 100}%`,
                    transform: `translate(${SHIFT[l.align]}, -50%)`,
                  }}
                >
                  {l.text}
                </Tag>
                );
              })}
            </div>
          </div>
        </div>
        {note && (
          <div aria-live="polite" className="exploded-note lg:hidden absolute inset-x-3 top-3 pointer-events-none">
            <PartNote note={note} className="" />
          </div>
        )}
      </div>
    </div>
      {media}
    </div>
  );
}
