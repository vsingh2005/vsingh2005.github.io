"use client";

import React from "react";
import { MiiFlexMascot } from "@/components/graphics/MiiFlexMascot";

export function MetricsBar() {
  const stats = [
    {
      value: "2nd Global",
      label: "ASME IAM3D Mechatronics",
      subtext: "Among 40+ international university teams",
      accent: "border-t-brand-ember dark:border-t-brand-ember",
    },
    {
      value: "40% Faster",
      label: "AWS IaC Provisioning",
      subtext: "Modular Terraform for multi-tenant AWS",
      accent: "border-t-brand-cobalt dark:border-t-brand-cobalt",
    },
    {
      value: "6 Engineers",
      label: "Drivetrain Subteam Led",
      subtext: "U.S. Department of Energy Collegiate Wind",
      accent: "border-t-brand-amber dark:border-t-brand-amber",
    },
    {
      value: "150+ Taught",
      label: "Embedded & Robotics",
      subtext: "Engineering mentor & lab instructor",
      accent: "border-t-brand-slate dark:border-t-brand-slate",
    },
  ];

  return (
    <section className="py-10 border-y border-surface-lightBorder dark:border-surface-darkBorder bg-white/70 dark:bg-surface-darkCard/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-brand-navy dark:text-white tracking-tight text-center sm:text-left">
            Highlights from robotics, cloud, and teaching
          </h2>
          <div className="shrink-0 flex justify-center sm:justify-end">
            <MiiFlexMascot />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`neo-card p-5 sm:p-6 rounded-xl bg-white dark:bg-surface-darkCard border-2 border-brand-navy dark:border-surface-darkBorder border-t-4 ${stat.accent} shadow-solid-sm dark:shadow-none flex flex-col justify-between`}
            >
              <div>
                <span className="block text-3xl sm:text-4xl font-display font-black text-brand-navy dark:text-white tracking-tight mb-3">
                  {stat.value}
                </span>
                <h3 className="text-sm font-bold text-brand-navy dark:text-white leading-snug">
                  {stat.label}
                </h3>
              </div>
              <p className="text-xs text-brand-slate dark:text-gray-400 mt-2">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
