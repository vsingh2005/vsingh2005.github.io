import type { Metadata } from "next";
import localFont from "next/font/local";
import { SoftJump } from "@/components/layout/SoftJump";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { PERSONAL_INFO, PROJECTS } from "@/data/portfolioData";

// Two round typefaces. Fredoka for titles, buttons, and the menu; Nunito for reading. Kept in the repo, so the build needs no network.
const display = localFont({
  src: [
    { path: "../fonts/fredoka-latin-500-normal.woff2", weight: "400 600" },
    { path: "../fonts/fredoka-latin-600-normal.woff2", weight: "700 900" },
  ],
  variable: "--font-title",
  display: "swap",
});

const reading = localFont({
  src: [
    { path: "../fonts/nunito-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/nunito-latin-600-normal.woff2", weight: "500" },
    { path: "../fonts/nunito-latin-700-normal.woff2", weight: "600 700" },
    { path: "../fonts/nunito-latin-800-normal.woff2", weight: "800 900" },
  ],
  variable: "--font-reading",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://vsingh2005.github.io"),
  title: "Vansh | Computer Engineer",
  description: "Vansh (ringularity0) is a computer engineer at UMass Amherst who works on cloud automation, robots, and power electronics.",
  keywords: [
    "Vansh",
    "ringularity0",
    "UMass Amherst",
    "Computer Engineering",
    "Cloud Architect",
    "Terraform",
    "AWS",
    "ASME IAM3D",
    "Quantum Machine Learning",
    "PennyLane"
  ],
  authors: [{ name: "Vansh", url: PERSONAL_INFO.github }],
  creator: "Vansh",
  icons: {
    icon: "/mii-96.png",
    shortcut: "/mii-96.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vsingh2005.github.io",
    title: "Vansh | Computer Engineer",
    description: PERSONAL_INFO.tagline,
    siteName: "Vansh Portfolio",
    images: [{ url: "/mii.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vansh | Computer Engineer",
    description: PERSONAL_INFO.tagline,
    images: ["/mii.png"],
  },
};

// Marks each picture when it has arrived, so the gray stand-in behind it can go. Runs before React does.
const PICTURES = `(function(d){var s=function(e){var t=e.target;if(t&&(t.tagName==="IMG"||t.tagName==="VIDEO"))t.setAttribute("data-in","")};["load","loadeddata","error"].forEach(function(n){d.addEventListener(n,s,true)});d.documentElement.setAttribute("data-wait","");var c=function(){d.querySelectorAll("img").forEach(function(i){if(i.complete)i.setAttribute("data-in","")})};c();d.addEventListener("DOMContentLoaded",c)})(document)`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark scroll-smooth ${display.variable} ${reading.variable}`}
    >
      <body className="antialiased selection:bg-brand-ember selection:text-brand-charcoal relative font-sans transition-colors duration-200">
        <ThemeProvider>
          <script dangerouslySetInnerHTML={{ __html: PICTURES }} />
          <div className="min-h-screen flex flex-col">
            {/* Top Navigation */}
            <Navbar projects={PROJECTS.map(({ slug, title, subtitle }) => ({ slug, title, subtitle }))} />

            <SoftJump />

            {/* Main Content */}
            <PageSkeleton />
            <main className="relative z-10 flex-1">
              {children}
            </main>

            {/* Footer */}
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

