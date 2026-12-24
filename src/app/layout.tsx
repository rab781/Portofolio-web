import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import SkipLink from "@/components/SkipLink";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

// Self-hosted, so building and running the site never contacts Google Fonts (see
// src/app/fonts/README.md). Each file is the variable "latin" subset exactly as Google serves it.
// Google declares one @font-face per weight, all pointing at the same file; this does the same, so
// the browser picks the same weight for every text style as before.
const bricolage = localFont({
  variable: "--font-heading",
  display: "swap",
  src: [
    { path: "./fonts/bricolage-grotesque-latin-wght.woff2", weight: "600" },
    { path: "./fonts/bricolage-grotesque-latin-wght.woff2", weight: "700" },
    { path: "./fonts/bricolage-grotesque-latin-wght.woff2", weight: "800" },
  ],
});

const inter = localFont({
  variable: "--font-body",
  display: "swap",
  src: [
    { path: "./fonts/inter-latin-wght.woff2", weight: "400" },
    { path: "./fonts/inter-latin-wght.woff2", weight: "500" },
    { path: "./fonts/inter-latin-wght.woff2", weight: "600" },
    { path: "./fonts/inter-latin-wght.woff2", weight: "700" },
  ],
});

const jetbrainsMono = localFont({
  variable: "--font-mono",
  display: "swap",
  src: [
    { path: "./fonts/jetbrains-mono-latin-wght.woff2", weight: "400" },
    { path: "./fonts/jetbrains-mono-latin-wght.woff2", weight: "500" },
    { path: "./fonts/jetbrains-mono-latin-wght.woff2", weight: "700" },
  ],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rab.my.id";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mohammad Raihan Rabbani — AI Engineer | Computer Vision & Data",
    template: "%s | Mohammad Raihan Rabbani",
  },
  description:
    "Portfolio of Mohammad Raihan Rabbani, Information Systems undergraduate at Universitas Jember and AI Engineer specializing in Computer Vision (YOLOv8, CNN), Data Pipelines, and ML Systems.",
  keywords: [
    "Mohammad Raihan Rabbani",
    "AI Engineer",
    "Computer Vision",
    "YOLOv8",
    "Deep Learning",
    "Data Science",
    "Universitas Jember",
    "Portfolio",
  ],
  authors: [{ name: "Mohammad Raihan Rabbani", url: siteUrl }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Mohammad Raihan Rabbani — Portfolio",
    title: "Mohammad Raihan Rabbani — AI Engineer | Computer Vision & Data",
    description:
      "AI Engineer & Information Systems student (Universitas Jember) building Computer Vision systems, data pipelines, and applied ML tools.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohammad Raihan Rabbani — AI Engineer",
    description:
      "Computer Vision (YOLOv8, CNN), Data Engineering, and Applied AI Systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mohammad Raihan Rabbani",
  url: siteUrl,
  email: "mailto:raihanrabbani199@gmail.com",
  jobTitle: "AI Engineer",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Universitas Jember",
  },
  sameAs: [
    "https://github.com/rab781",
    "https://www.linkedin.com/in/mohammadraihanrabbani/",
    "https://www.instagram.com/rrab.1/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bricolage.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SkipLink />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
