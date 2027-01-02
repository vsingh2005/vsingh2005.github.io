import type { Metadata } from "next";
import { Shoulders } from "@/components/layout/Shoulders";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = { title: "Contact | Vansh" };

export default function ContactPage() {
  return (
    <div className="relative">
      <ContactSection asPage />
      <Shoulders kind="traces" />
    </div>
  );
}
