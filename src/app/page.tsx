import type { Metadata } from "next";

import { AboutHero } from "@/components/sections/about-hero";
import { AboutHubs } from "@/components/sections/about-hubs";
import { AboutStory } from "@/components/sections/about-story";
import { AboutTimeline } from "@/components/sections/about-timeline";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Equipment } from "@/components/sections/equipment";
import { Faq } from "@/components/sections/faq";
import { Industries } from "@/components/sections/industries";
import { Services } from "@/components/sections/services";
import { TrustedBy } from "@/components/sections/trusted-by";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { siteConfig } from "@/lib/site";

const title = `${siteConfig.name} | ${siteConfig.tagline}`;

export const metadata: Metadata = {
  title: { absolute: title },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
  },
};

/**
 * Company profile homepage. This is the former /about content — the company
 * narrative leads, then what we do, who we do it for, the plant behind it and
 * how to reach us. /about now redirects here (see next.config.ts).
 */
export default function HomePage() {
  return (
    <>
      <AboutHero />
      <TrustedBy />
      <AboutHubs />
      <AboutStory />
      <AboutTimeline />
      <Services />
      <Industries />
      <Equipment />
      <WhyChooseUs />
      <Certifications />
      <Faq />
      <Contact />
    </>
  );
}
