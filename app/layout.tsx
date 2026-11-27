import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { person } from "@/content/resume";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const SITE = SITE_URL;
const description =
  "Hitesh Padhara is a senior backend and full stack engineer building OTT APIs, server-side ad insertion (HLS, SCTE-35, VAST), ad platforms and MCP-based AI tooling. 9+ years with Laravel, Spring Boot, Go, Python, AWS and Kubernetes.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${person.name}: ${person.role}`, template: `%s · ${person.name}` },
  description,
  authors: [{ name: person.name, url: person.github }],
  openGraph: { type: "profile", title: `${person.name}: ${person.role}`, description, url: "/", siteName: person.name },
  twitter: { card: "summary_large_image", title: person.name, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f1ec" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1016" },
  ],
};

// Runs before paint: apply the saved theme, else the system theme, so there is no flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  email: `mailto:${person.email}`,
  url: SITE,
  sameAs: [person.github, person.linkedin],
  knowsAbout: ["Backend engineering", "Server-side ad insertion", "HLS", "SCTE-35", "VAST", "OTT", "Laravel", "Spring Boot", "Go", "Kubernetes", "Model Context Protocol"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before React loads;
          this ignores attribute differences on <body> only. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
