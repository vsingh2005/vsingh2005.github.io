// Where the sections of the page are. Measured when the layout changes, so scrolling never has to ask the browser.
const found = new Map<string, { top: number; bottom: number } | null>();
let tall = 0;
let watching = false;

// The scroll position, read once per frame when nothing has changed yet. Asking later makes the browser lay out the page again.
let y = 0;
if (typeof window !== "undefined") {
  const read = () => { y = window.scrollY; };
  read();
  window.addEventListener("scroll", read, { passive: true, capture: true });
  window.addEventListener("load", read);
}
export const scrolled = () => y;

const forget = () => { found.clear(); tall = 0; };

function watch() {
  if (watching) return;
  watching = true;
  new ResizeObserver(forget).observe(document.body);
  window.addEventListener("resize", forget);
}

export function placeOf(id: string) {
  watch();
  const known = found.get(id);
  if (known !== undefined) return known;
  const box = document.getElementById(id)?.getBoundingClientRect();
  const place = box ? { top: box.top + window.scrollY, bottom: box.bottom + window.scrollY } : null;
  if (place) found.set(id, place);
  return place;
}

/** How far the page can scroll. */
export function pageEnd() {
  watch();
  tall = tall || document.documentElement.scrollHeight;
  return tall - window.innerHeight;
}

export const forgetPlaces = forget;
