"use client";

import { useEffect, useRef } from "react";

const DIM = 240; // milliseconds to hide the page, the same as in the style sheet

/** A long jump would rush past every bold section. So the page dims, moves while it is hidden, and comes back. */
export function SoftJump() {
  const veil = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timer = 0;
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a");
      if (!link || link.target === "_blank" || !link.hash) return;
      const to = new URL(link.href);
      if (to.origin !== location.origin || to.pathname !== location.pathname) return;
      const place = document.getElementById(decodeURIComponent(to.hash.slice(1)));
      if (!place) return;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!still && Math.abs(place.getBoundingClientRect().top) < window.innerHeight * 1.3) return; // close by: scroll as usual
      e.preventDefault();
      window.clearTimeout(timer);
      veil.current?.classList.add("is-down");
      timer = window.setTimeout(() => {
        history.pushState(history.state, "", to.hash);
        place.scrollIntoView({ behavior: "instant", block: "start" });
        if (!place.hasAttribute("tabindex")) place.setAttribute("tabindex", "-1");
        place.focus({ preventScroll: true });
        // Give the new place a moment to draw itself.
        timer = window.setTimeout(() => veil.current?.classList.remove("is-down"), 140);
      }, still ? 0 : DIM);
    };
    document.addEventListener("click", click, true);
    return () => { window.clearTimeout(timer); document.removeEventListener("click", click, true); };
  }, []);

  return <div ref={veil} aria-hidden="true" className="soft-jump" />;
}
