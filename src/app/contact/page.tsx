import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = { title: "Contact | Vansh" };

export default function ContactPage() {
  return <ContactSection asPage />;
}
