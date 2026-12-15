import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Unbounded } from "next/font/google";
import "./globals.css";
import { SEO, SITE } from "./lib/siteContent";
import { THEME_INIT_SCRIPT } from "./lib/theme";
import SmoothScroll from "./components/providers/SmoothScroll";
import AmbientBackground from "./components/layout/AmbientBackground";

const body = Geist({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const display = Unbounded({ variable: "--font-display-face", subsets: ["latin"], weight: ["500", "700", "800"], display: "swap" });
const code = Geist_Mono({ variable: "--font-code", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SEO.title, template: `%s | ${SITE.name}` },
  description: SEO.description,
  applicationName: SITE.name,
  keywords: SEO.keywords,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Digital Marketing",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE.name,
    title: SEO.title,
    description: SEO.description,
    locale: "en_IN",
    // Image comes from app/opengraph-image.tsx
  },
  twitter: { card: "summary_large_image", title: SEO.title, description: SEO.description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Paste the verification codes from Google Search Console / Bing Webmaster Tools into these env vars.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0a1d" },
    { media: "(prefers-color-scheme: light)", color: "#f7f5ff" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      data-theme="dark"
      suppressHydrationWarning
      className={`${body.variable} ${display.variable} ${code.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <AmbientBackground />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
