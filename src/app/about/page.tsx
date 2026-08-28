import type { Metadata } from "next";

import { AboutHero } from "@/components/sections/about-hero";
import { AboutHubs } from "@/components/sections/about-hubs";
import { AboutStory } from "@/components/sections/about-story";
import { AboutTimeline } from "@/components/sections/about-timeline";
import { Certifications } from "@/components/sections/certifications";

export const metadata: Metadata = {
  title: "About",
  description:
    "Synergy Maintenance Services — commercial cleaning and facility maintenance across Australia and New Zealand. Head office Adelaide, Auckland NZ hub. Fifteen years of documented, auditable delivery.",
};

export default function AboutPage() {
  return (
    <div className="about-page">
      <AboutHero />
      <AboutHubs />
      <AboutStory />
      <AboutTimeline />
      <Certifications />
    </div>
  );
}
