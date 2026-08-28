import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { StubNotice } from "@/components/layout/stub-notice";

export const metadata: Metadata = { title: "Case Studies" };

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="How specific contracts were won, mobilised and run"
        crumbs={[
          { label: "Resources", href: "/resources" },
          { label: "Case Studies" },
        ]}
        image="/industries/transport.jpg"
        imageAlt="Transport assets cleaned under overnight possession programmes"
      />
      <StubNotice
        heading="Case study library"
        outline={[
          "Long-form case study template with challenge, approach and outcome",
          "Measured results and audit score trends",
          "Client quotes and sign-off status",
          "Filter by industry and service type",
          "Downloadable PDF version of each study",
        ]}
      />
    </>
  );
}
