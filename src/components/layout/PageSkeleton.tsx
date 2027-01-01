"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const WAIT = 220; // milliseconds; a fast connection never shows it
const GIVE_UP = 12000;

const Bar = (style: React.CSSProperties) => <i style={style} />;

/** Gray shapes in the layout of the next page, while a slow connection fetches it. */
export function PageSkeleton() {
  const path = usePathname();
  const [next, setNext] = useState<string | null>(null);

  useEffect(() => {
    setNext(null);
    let wait = 0;
    let stop = 0;
    const click = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a");
      if (!link || link.target || link.origin !== window.location.origin || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (link.pathname === window.location.pathname || /\.\w+$/.test(link.pathname)) return;
      window.clearTimeout(wait);
      window.clearTimeout(stop);
      const to = link.pathname;
      wait = window.setTimeout(() => setNext(to), WAIT);
      stop = window.setTimeout(() => setNext(null), GIVE_UP);
    };
    document.addEventListener("click", click, true);
    return () => {
      document.removeEventListener("click", click, true);
      window.clearTimeout(wait);
      window.clearTimeout(stop);
    };
  }, [path]);

  if (!next) return null;

  let shapes: React.ReactNode;
  if (/^\/projects\/./.test(next)) {
    shapes = (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {Bar({ width: "8rem", height: "1.2rem" })}
        {Bar({ width: "85%", height: "3.2rem", marginTop: "2.6rem" })}
        {Bar({ width: "55%", height: "3.2rem", marginTop: "0.8rem" })}
        {["100%", "96%", "99%", "62%"].map((width) => <i key={width} style={{ width, height: "1.1rem", marginTop: "1rem" }} />)}
        {Bar({ width: "100%", height: "22rem", marginTop: "2.6rem", borderRadius: "1.5rem" })}
      </div>
    );
  } else if (next.startsWith("/projects")) {
    shapes = (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-28">
        {Bar({ width: "16rem", height: "3rem" })}
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="mt-10 grid grid-cols-[1fr_9rem] sm:grid-cols-[1fr_14rem] gap-8 items-center">
            <div>
              {Bar({ width: `${70 - row * 6}%`, height: "1.9rem" })}
              {Bar({ width: `${88 - row * 4}%`, height: "1.1rem", marginTop: "1rem" })}
            </div>
            {Bar({ height: "7rem", borderRadius: "1.2rem" })}
          </div>
        ))}
      </div>
    );
  } else {
    shapes = (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 grid lg:grid-cols-[5fr_7fr] gap-12 items-center">
        <div>
          {["92%", "78%", "84%"].map((width) => <i key={width} style={{ width, height: "3.2rem", marginTop: "0.8rem" }} />)}
          {["100%", "95%", "60%"].map((width) => <i key={width} style={{ width, height: "1.1rem", marginTop: "1.1rem" }} />)}
          {Bar({ width: "10rem", height: "3rem", marginTop: "2.2rem", borderRadius: "999px" })}
        </div>
        {Bar({ width: "100%", height: "24rem", borderRadius: "2rem" })}
      </div>
    );
  }

  return (
    <div className="page-skeleton" role="status">
      <span className="sr-only">Loading</span>
      {shapes}
    </div>
  );
}
