import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { StubNotice } from "@/components/layout/stub-notice";

export const metadata: Metadata = {
  title: "Sustainability",
  description:
    "Lower-impact chemistry, measured water use and separated waste streams — reported per site rather than claimed in general terms.",
};

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Sustainability"
        title="Environmental performance you can put a number against"
        description="Third-party certified chemistry, dilution control, water reclamation on pressure washing and waste streams that are genuinely separated."
        crumbs={[{ label: "Sustainability" }]}
        image="/hero/page-sustainability.jpg"
        imageAlt="Modern workplace maintained with lower-impact commercial cleaning practices"
      />
      <StubNotice
        heading="Sustainability programme"
        outline={[
          "Certified product register and dilution control methodology",
          "Water reclamation on pressure washing and façade work",
          "Waste separation and diversion reporting per site",
          "Fleet emissions and route optimisation data",
          "Annual environmental performance report",
        ]}
      />
    </>
  );
}
