import type { Metadata } from "next";
import { SkillsSection } from "@/components/sections/SkillsSection";

export const metadata: Metadata = { title: "Skills | Vansh" };

export default function SkillsPage() {
  return <SkillsSection asPage />;
}
