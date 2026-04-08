import type { Metadata } from "next";
import { Inter, Archivo_Black, Great_Vibes } from "next/font/google";
import "./globals.css";
import FloatingNav from "@/components/FloatingNav";
import SmoothScroll from "@/components/SmoothScroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

const greatVibes = Great_Vibes({
  variable: "--font-script",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Rblock 21 — Streetwear | Madona, Latvija",
  description:
    "Rblock 21 — streetwear no Madonas, Latvija. Radīts no basketbola un ielu kultūras. No rajona — visai pasaulei.",
  keywords: "Rblock 21, streetwear, Madona, Latvija, hoodie, basketball, rajons",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "48x48", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Rblock 21 — No Rajona Visai Pasaulei",
    description: "Streetwear no Madonas. Nav jēgas skaidrot — vienkārši uzvelc.",
    locale: "lv_LV",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Rblock 21" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rblock 21 — No Rajona Visai Pasaulei",
    description: "Streetwear no Madonas. Nav jēgas skaidrot — vienkārši uzvelc.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="lv" className={`${inter.variable} ${archivoBlack.variable} ${greatVibes.variable} antialiased`}>
      <body className="min-h-screen bg-void text-cream font-sans">
        {/* Noise overlay */}
        <svg className="noise-overlay" width="100%" height="100%">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>

        {/* Scroll progress bar */}
        <div className="scroll-progress" id="scrollProgress" />

        {/* Floating nav on ALL pages */}
        <FloatingNav />

        {/* Lenis smooth scroll on ALL pages */}
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
