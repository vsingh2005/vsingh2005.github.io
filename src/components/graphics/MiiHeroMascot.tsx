"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Cloud, Cpu, Box, Code2, Layers } from "lucide-react";

export function MiiHeroMascot({ className = "" }: { className?: string }) {
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const isPausedRef = useRef(false);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);

  const floatingSkills = [
    {
      name: "Terraform & AWS",
      icon: Cloud,
      color: "border-brand-cobalt text-brand-cobalt bg-brand-cobalt/15 dark:bg-brand-cobalt/25",
    },
    {
      name: "Python & PyTorch",
      icon: Code2,
      color: "border-brand-amber text-brand-navy dark:text-brand-amber bg-brand-amber/20 dark:bg-brand-amber/30",
    },
    {
      name: "C / C++ Systems",
      icon: Cpu,
      color: "border-brand-ember text-brand-ember bg-brand-ember/15 dark:bg-brand-ember/25",
    },
    {
      name: "Docker & CI/CD",
      icon: Box,
      color: "border-cyan-500 text-cyan-600 dark:text-cyan-400 bg-cyan-500/15 dark:bg-cyan-500/25",
    },
    {
      name: "TypeScript & Next.js",
      icon: Layers,
      color: "border-brand-blue text-brand-blue bg-brand-blue/15 dark:bg-brand-blue/25",
    },
  ];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isMobile = window.innerWidth < 640;
    let isVisible = true;
    let animationFrameId = 0;
    let angle = 0;

    const place = () => {
      // As wide as the column allows, so neighbouring badges don't overlap.
      const column = stage.parentElement?.clientWidth ?? 0;
      const radiusX = isMobile ? Math.min(112, column / 2 - 78) : Math.min(190, Math.max(132, column / 2 - 55));
      const radiusY = isMobile ? 98 : 92;
      const centerYOffset = isMobile ? 8 : 12;

      badgeRefs.current.forEach((badge, index) => {
        if (!badge) return;

        const currentAngle = angle + (index * (2 * Math.PI)) / badgeRefs.current.length;
        const x = Math.cos(currentAngle) * radiusX;
        const y = Math.sin(currentAngle) * radiusY + centerYOffset;

        // Depth: badges in the bottom half pass in front of the Mii, top half behind it.
        const sinVal = Math.sin(currentAngle);
        const depth = (sinVal + 1) / 2;
        const scale = 0.84 + depth * 0.22;
        const opacity = 0.72 + depth * 0.28;

        // Keep -50%, -50% so badges orbit from their exact center.
        badge.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        badge.style.zIndex = sinVal > 0 ? "25" : "5";
        badge.style.opacity = `${opacity}`;
      });
    };

    const tick = () => {
      if (!isPausedRef.current) {
        angle += 0.007; // ~18s per full orbit
        place();
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    const sync = () => {
      cancelAnimationFrame(animationFrameId);
      place();
      if (isVisible && !reduceMotion.matches) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      isMobile = window.innerWidth < 640;
      place();
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      sync();
    });
    observer.observe(stage);
    reduceMotion.addEventListener("change", sync);
    window.addEventListener("resize", onResize);
    sync();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      reduceMotion.removeEventListener("change", sync);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none py-4 ${className}`}
      onMouseEnter={() => {
        setHovered(true);
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        setHovered(false);
        isPausedRef.current = false;
      }}
      onClick={() => {
        setClicked(true);
        setTimeout(() => setClicked(false), 2000);
      }}
    >

      {/* Speech Bubble on Hover/Click */}
      <div
        className={`absolute -top-4 sm:-top-6 z-30 transition-all duration-300 transform ${
          hovered || clicked
            ? "opacity-100 scale-100 -translate-y-1"
            : "opacity-95 scale-95"
        }`}
      >
        <div className="relative px-4 py-1.5 rounded-lg bg-white dark:bg-surface-darkCard border-2 border-brand-navy dark:border-brand-amber shadow-solid-sm text-base font-bold text-brand-navy dark:text-white flex items-center gap-2 cursor-pointer">
          <span>{clicked ? "Free for work from Spring 2027" : "Hi, I'm Vansh"}</span>
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white dark:bg-surface-darkCard border-r-2 border-b-2 border-brand-navy dark:border-brand-amber rotate-45" />
        </div>
      </div>

      {/* Main Orbit Stage */}
      <div ref={stageRef} className="relative w-full max-w-[360px] h-[310px] sm:h-[340px] flex items-center justify-center overflow-visible">
        {/* Orbiting Skill Badges (Centered at 50%, 50%) */}
        {floatingSkills.map((skill, idx) => {
          const Icon = skill.icon;
          return (
            <div
              key={idx}
              ref={(el) => {
                badgeRefs.current[idx] = el;
              }}
              className="absolute left-1/2 top-1/2 will-change-transform pointer-events-none"
              style={{ transform: "translate(-50%, -50%)" }}
            >
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/95 dark:bg-surface-darkCard border-2 border-brand-navy dark:border-surface-darkBorder shadow-solid-sm text-sm font-semibold text-brand-navy dark:text-gray-200 whitespace-nowrap`}
              >
                <div className={`p-1 rounded border ${skill.color}`}>
                  <Icon className="w-3 h-3" />
                </div>
                <span>{skill.name}</span>
              </div>
            </div>
          );
        })}

        {/* Center Mii Character (Layered at z-10 so badges orbit in front (z-25) and behind (z-5)) */}
        <div className="relative z-10 w-52 h-[17rem] sm:w-60 sm:h-[19rem] flex items-center justify-center transition-transform duration-300 hover:scale-105 cursor-pointer">
          <Image
            src="/images/mii-waving.png"
            alt="Vansh Mii Avatar Waving"
            width={320}
            height={380}
            priority
            className="w-full h-full object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.22)] dark:drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
          />
        </div>
      </div>
    </div>
  );
}
