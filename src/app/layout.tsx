import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tech-cosmos.psyverse.fun"),
  title: "Tech Cosmos — The Universe of Emerging Technology | 科技宇宙 · 新兴技术的宇宙全图",
  description:
    "A unified map of every emerging technology, organised by the five pillars of reality it bends — Energy, Information, Spacetime, Matter, Biology. Maturity ladders, cosmic-plane matrix, civilisations compared, five elements, three flows. Bilingual EN / 中文.",
  keywords: [
    "emerging technology", "tech cosmos", "科技宇宙", "新兴技术",
    "five pillars technology", "Kardashev scale", "Dyson sphere",
    "AGI", "quantum computing", "fusion", "brain-computer interface",
    "longevity", "warp drive", "nanotechnology", "blockchain",
    "Web3", "metaverse", "Psyverse", "Gewenbo",
    "Matter Information Energy", "civilisations comparison", "五行", "三大流",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Tech Cosmos · 科技宇宙 — The Universe of Emerging Technology" }],
    title: "Tech Cosmos — The Universe of Emerging Technology",
    description:
      "Five pillars (Energy · Information · Spacetime · Matter · Biology), 16 emerging technologies across cosmic planes, intelligence stack, civilisations compared. A bilingual unified map.",
    url: "https://tech-cosmos.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Tech Cosmos — The Universe of Emerging Technology",
    description: "Every emerging technology bends one of five aspects of reality. Mapped. Bilingual.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#050405" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
        <Script id="ld-json" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Tech Cosmos",
            alternateName: "科技宇宙",
            description:
              "A unified bilingual map of every emerging technology, organised by five pillars of reality.",
            url: "https://tech-cosmos.psyverse.fun/",
            inLanguage: ["en", "zh-CN"],
            author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
            publisher: {
              "@type": "Organization",
              name: "Psyverse",
              url: "https://psyverse.fun/",
            },
          })}
        </Script>
      </body>
    </html>
  );
}
