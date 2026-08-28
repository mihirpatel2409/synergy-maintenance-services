import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { StubNotice } from "@/components/layout/stub-notice";

export const metadata: Metadata = { title: "Downloads" };

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        eyebrow="Downloads"
        title="Tender documentation, ready to go"
        crumbs={[
          { label: "Resources", href: "/resources" },
          { label: "Downloads" },
        ]}
        image="/industries/industrial.jpg"
        imageAlt="Industrial facility cleaned to audit-ready standards"
      />
      <StubNotice
        heading="Download centre"
        outline={[
          "Capability statement (PDF)",
          "Certificates of currency — public liability and workers compensation",
          "CM3 pre-qualification certificate",
          "Sample safe work method statements",
          "Environmental product register",
          "Brand asset pack for co-marketing",
        ]}
      />
    </>
  );
}
