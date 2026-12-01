import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import SkipLink from "@/components/SkipLink";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mohammad-raihan-rabbani.vercel.app";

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
        {children}
      </body>
    </html>
  );
}
