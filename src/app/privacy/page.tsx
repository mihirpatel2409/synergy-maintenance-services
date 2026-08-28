import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { StubNotice } from "@/components/layout/stub-notice";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        crumbs={[{ label: "Privacy" }]}
        image="/hero/page-legal.jpg"
        imageAlt="Commercial facilities maintained under Synergy privacy commitments"
      />
      <StubNotice
        heading="Privacy policy"
        outline={[
          "Australian Privacy Principles compliance statement",
          "What personal information is collected and why",
          "Employee and contractor data handling",
          "Cookie and analytics disclosure",
          "Access, correction and complaints process",
        ]}
      />
    </>
  );
}
