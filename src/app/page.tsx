import React from "react";
import { Shoulders } from "@/components/layout/Shoulders";
import { HeroSection } from "@/components/sections/HeroSection";
import { MoreProjects, ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      {/* One set of circuit traces runs beside all of these. */}
      <div className="relative">
        <MoreProjects />
        <AboutSection />
        <SkillsSection />
        <ContactSection />
        <Shoulders kind="traces" />
      </div>
    </>
  );
}
