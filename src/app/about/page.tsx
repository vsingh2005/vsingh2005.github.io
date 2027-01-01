import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";

export const metadata: Metadata = { title: "About | Vansh" };

export default function AboutPage() {
  return (
    <>
      <AboutSection asPage />
      <SkillsSection />
    </>
  );
}
