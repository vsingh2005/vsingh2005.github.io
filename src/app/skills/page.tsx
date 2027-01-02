import type { Metadata } from "next";
import { Shoulders } from "@/components/layout/Shoulders";
import { SkillsSection } from "@/components/sections/SkillsSection";

export const metadata: Metadata = { title: "Skills | Vansh" };

export default function SkillsPage() {
  return (
    <div className="relative">
      <SkillsSection asPage />
      <Shoulders kind="traces" />
    </div>
  );
}
