import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Book a site walkthrough and receive a measured, itemised cleaning and facility maintenance scope within five business days.",
};

export default function RequestQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Request a Quote"
        title="A measured scope, not a rate card"
        description="We walk the site, measure the actual areas and document the condition we would be inheriting. The proposal that follows is something you can genuinely compare against your incumbent."
        crumbs={[{ label: "Request a Quote" }]}
        image="/hero/page-quote.jpg"
        imageAlt="Professional carpet and floor cleaning during a measured site programme"
      />
      <Contact />
      <Certifications />
    </>
  );
}
