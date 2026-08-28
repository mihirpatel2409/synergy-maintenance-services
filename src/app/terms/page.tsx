import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { StubNotice } from "@/components/layout/stub-notice";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        crumbs={[{ label: "Terms" }]}
        image="/hero/page-legal.jpg"
        imageAlt="Commercial facilities maintained under Synergy service terms"
      />
      <StubNotice
        heading="Terms of service"
        outline={[
          "Website terms of use",
          "Standard terms of engagement for service contracts",
          "Quotation validity and variation handling",
          "Liability, insurance and indemnity provisions",
          "Governing law and jurisdiction",
        ]}
      />
    </>
  );
}
