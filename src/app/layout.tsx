import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, Plus_Jakarta_Sans } from "next/font/google";

import { IntroSplash } from "@/components/brand/intro-splash";
import { CursorGlow } from "@/components/layout/cursor-glow";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { headOfficeAddress, siteConfig, socialLinks } from "@/lib/site";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/* Stands in for Satoshi / General Sans until the Fontshare webfont below
   loads. Both are geometric grotesks, so the fallback shifts weight rather
   than proportion. */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

/* Editorial display face for industry storytelling — distinct from Satoshi. */
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  keywords: [
    "commercial cleaning",
    "industrial cleaning",
    "facility management",
    "healthcare cleaning",
    "transport cleaning",
    "hot pressure washing",
    "industrial sweeping and scrubbing",
    "Adelaide",
    "Australia",
  ],
  icons: {
    icon: [
      { url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/logo-mark.png`, type: "image/png" },
      { url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/favicon.svg`, type: "image/svg+xml" },
    ],
    apple: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/app-icon.png`, type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/brand/logo-lockup.png`, width: 384, height: 409, alt: siteConfig.name }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#081C34" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-AU"
      className={`${inter.variable} ${jakarta.variable} ${instrument.variable}`}
    >
      <head>
        {/* Satoshi is the specified display face and is not on Google Fonts.
            If Fontshare is unreachable the stack falls back to Plus Jakarta
            Sans, so nothing breaks offline. */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@700,500,900&f[]=general-sans@600,700&display=swap"
        />
        {/* Avoid browser restoring mid-page scroll before React/Lenis boot. */}
        {/* Avoid browser restoring mid-page scroll before React/Lenis boot. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('scrollRestoration'in history)history.scrollRestoration='manual';if(!location.hash){scrollTo(0,0)}",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: siteConfig.name,
              description: siteConfig.description,
              url: siteConfig.url,
              email: siteConfig.contact.email,
              telephone: "+61489055055",
              address: {
                "@type": "PostalAddress",
                streetAddress: headOfficeAddress.street,
                addressLocality: headOfficeAddress.suburb,
                addressRegion: headOfficeAddress.state,
                postalCode: headOfficeAddress.postcode,
                addressCountry: headOfficeAddress.countryCode,
              },
              areaServed: ["AU", "NZ"],
              sameAs: socialLinks.map((social) => social.href),
            }),
          }}
        />
      </head>
      <body className="surface-canvas antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-navy-900 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <IntroSplash />
        <SmoothScroll>
          <ScrollProgress />
          <CursorGlow />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
