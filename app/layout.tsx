import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { AskWidget } from "@/components/AskWidget";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { site } from "@/data/site";

// Order matters: later files may refine earlier ones.
import "@/styles/base.css";
import "@/styles/hero.css";
import "@/styles/projects-page.css";
import "@/styles/work.css";
import "@/styles/skills.css";
import "@/styles/faq.css";
import "@/styles/services.css";
import "@/styles/tools.css";
import "@/styles/experience.css";
import "@/styles/process.css";
import "@/styles/contact.css";
import "@/styles/ask.css";

const geist = localFont({
  src: "./fonts/geist.woff2",
  variable: "--font-geist",
  weight: "100 900",
  adjustFontFallback: false,
});
const inter = localFont({
  src: "./fonts/inter.woff2",
  variable: "--font-inter",
  weight: "100 900",
  adjustFontFallback: false,
});
const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--font-mono",
  weight: "100 800",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { title: site.title, description: site.description, type: "website" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${inter.variable} ${mono.variable}`}
    >
      <body>
        {children}
        <Contact />
        <AskWidget />
        <Footer />
      </body>
    </html>
  );
}
