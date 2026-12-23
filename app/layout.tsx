import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Nav from "@/components/Nav";
import ScrollToTop from "@/components/ScrollToTop";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import MotionProvider from "@/components/MotionProvider";
import { organizationSchema } from "@/lib/schema/organization";
import { websiteSchema } from "@/lib/schema/website";
import { personSchema } from "@/lib/schema/person";
import { SITE_INDEXABLE } from "@/lib/seo-config";
import CookieConsent from "@/components/CookieConsent";
import ConversionTracking from "@/components/ConversionTracking";

/* Selbst gehostet (app/fonts), damit der Build nicht von Google Fonts abhängt. */
const lato = localFont({
  src: [
    { path: "./fonts/lato-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/lato-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lato-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-lato",
});

const siteUrl = "https://www.meister-signage.ch";
const ogImage = `${siteUrl}/og/meister-signage-og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Meister Signage | Digital Signage aus der Zentralschweiz",
    template: "%s | Meister Signage",
  },
  description:
    "Digital-Signage-Lösungen für Gastronomie, Retail und Events. Persönlich geplant, schlüsselfertig umgesetzt und lokal betreut.",
  keywords: [
    "digital signage",
    "digital signage luzern",
    "digital signage zentralschweiz",
    "digital signage mieten schweiz",
  ],

  // ── Favicons ────────────────────────────────────────────────────────────────
  // Next.js App Router picks up app/favicon.ico, app/icon.svg and app/apple-icon.png
  // automatically. We list the additional PNG sizes here so Android Chrome
  // (192/512) and the PWA manifest can pick them up cleanly.
  icons: {
    icon: [
      { url: "/favicon.ico",        sizes: "any" },
      { url: "/favicon-16x16.png",  type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png",  type: "image/png", sizes: "32x32" },
      { url: "/icon.svg",           type: "image/svg+xml" },
      { url: "/icon-192.png",       type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png",       type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple:    [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",

  // ── Open Graph ──────────────────────────────────────────────────────────────
  openGraph: {
    type:        "website",
    locale:      "de_CH",
    url:         siteUrl,
    siteName:    "Meister Signage",
    title:       "Meister Signage | Digital Signage aus der Zentralschweiz",
    description: "Digital-Signage-Lösungen für Gastronomie, Retail und Events. Persönlich geplant, schlüsselfertig umgesetzt und lokal betreut.",
    images: [
      {
        url:    ogImage,
        width:  1200,
        height: 630,
        alt:    "Meister Signage – Digital Signage aus der Zentralschweiz",
      },
    ],
  },

  // ── Twitter / X Card ────────────────────────────────────────────────────────
  twitter: {
    card:        "summary_large_image",
    title:       "Meister Signage | Digital Signage aus der Zentralschweiz",
    description: "Digital-Signage-Lösungen für Gastronomie, Retail und Events. Persönlich geplant, schlüsselfertig umgesetzt und lokal betreut.",
    images:      [ogImage],
  },

  robots: SITE_INDEXABLE
    ? { index: true, follow: true }
    : {
        index: false,
        follow: false,
        nocache: true,
        googleBot: { index: false, follow: false, noimageindex: true },
      },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)",  color: "#0d1628" },
  ],
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de-CH" className={lato.variable}>
      <head>
        {/* Ohne JavaScript bleiben Einblend-Animationen sonst unsichtbar */}
        <noscript><style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style></noscript>
        {/* Global structured data — one canonical business entity, WebSite, Person */}
        <JsonLd schema={organizationSchema as Record<string, unknown>} />
        <JsonLd schema={websiteSchema as Record<string, unknown>} />
        <JsonLd schema={personSchema as Record<string, unknown>} />
      </head>
      <body>
        <MotionProvider>
          <a href="#inhalt" className="skip-link">Zum Inhalt springen</a>
          <Nav />
          <ScrollToTop />
          <main id="inhalt" tabIndex={-1} className="mt-[69px] focus:outline-none">{children}</main>
          <Footer />
          <CookieConsent />
          <ConversionTracking />
        </MotionProvider>
      </body>
    </html>
  );
}
