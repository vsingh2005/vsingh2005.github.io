import type { Metadata } from "next";
import { Shoulders } from "@/components/layout/Shoulders";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

export const metadata: Metadata = { title: "About | Vansh" };

export default function AboutPage() {
  return (
    <div className="relative">
      <AboutSection asPage />
      <SkillsSection />
      <Shoulders kind="traces" />
    </div>
  );
}
