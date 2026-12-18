import type { Metadata } from "next";

import { HomeCanvas } from "@/components/layout/home-canvas";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { TrustedBy } from "@/components/sections/trusted-by";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { siteConfig } from "@/lib/site";

const title = "About Synergy Maintenance Services";
const description =
  "Who Synergy Maintenance Services is, the cleaning disciplines we run in-house, and the standards our crews work to across Australia and New Zealand.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: `${siteConfig.url}/about`,
    siteName: siteConfig.name,
    title,
    description,
  },
};

/**
 * Carries the original collage hero. The full company profile lives on the
 * homepage, so this page stays deliberately short rather than restating it.
 */
export default function AboutPage() {
  return (
    <div className="home-page">
      <HomeCanvas />
      <Hero />
      <TrustedBy />
      <WhyChooseUs />
      <Certifications />
      <Contact />
    </div>
  );
}
