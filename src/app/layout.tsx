import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";

import "./globals.css";
import React from "react";
import { RESUME_DATA } from "@/data/resume-data";

const title = `${RESUME_DATA.name} | ${RESUME_DATA.about}`;
const description =
  "Sergej Barkar leads the data and AI platforms at Bank Vontobel in Zürich. Turning enterprise AI into measurable business value in regulated banking.";

export const metadata: Metadata = {
  metadataBase: new URL("https://barkar.ch"),
  title: {
    default: title,
    template: "%s | Sergej Barkar",
  },
  description,
  keywords: [
    "Sergej Barkar",
    "Enterprise AI",
    "Generative AI",
    "AI Platforms",
    "AI Governance",
    "Data Platforms",
    "Solution Architecture",
    "Regulated Banking",
    "Zürich",
    "Switzerland",
  ],
  authors: [{ name: "Sergej Barkar" }],
  creator: "Sergej Barkar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://barkar.ch",
    title,
    description,
    siteName: "Sergej Barkar CV",
    images: [
      {
        url: "/preview.png",
        width: 1200,
        height: 630,
        alt: "Sergej Barkar CV Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@sbarkar_",
    images: ["/preview.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// If loading a variable font, you don't need to specify the font weight
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        {children}
        <Script
          defer
          data-domain="barkar.ch"
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
