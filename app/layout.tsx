import type { Metadata } from "next";
import { Bebas_Neue, Cormorant_Garamond, DM_Mono } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";
import MobileBar from "@/components/MobileBar";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdullah Ghaffar — Serial Entrepreneur",
  description:
    "Abdullah Ghaffar (@ihustlebro) is a Chicago-based serial entrepreneur with $10M+ in real estate, 500+ wholesale deals, 60+ rental properties, and multiple 7-figure businesses.",
  keywords: [
    "Abdullah Ghaffar",
    "ihustlebro",
    "real estate investor",
    "wholesaling",
    "AK Callers",
    "Chicago entrepreneur",
    "serial entrepreneur",
  ],
  authors: [{ name: "Abdullah Ghaffar", url: "https://ihustlebro.com" }],
  openGraph: {
    title: "Abdullah Ghaffar — Serial Entrepreneur",
    description:
      "$10M+ in real estate. 500+ wholesale deals. Multiple 7-figure businesses. This is @ihustlebro.",
    url: "https://ihustlebro.com",
    siteName: "Abdullah Ghaffar",
    images: [
      {
        url: "https://ihustlebro.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Abdullah Ghaffar — Serial Entrepreneur",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdullah Ghaffar — Serial Entrepreneur",
    description:
      "$10M+ in real estate. 500+ wholesale deals. Multiple 7-figure businesses.",
    creator: "@ihustlebro",
    images: ["https://ihustlebro.com/og-image.jpg"],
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${bebasNeue.variable} ${cormorant.variable} ${dmMono.variable} antialiased bg-[#080808] text-white overflow-x-hidden`}
      >
        <Cursor />
        {children}
        <MobileBar />
      </body>
    </html>
  );
}
