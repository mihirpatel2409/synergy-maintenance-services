import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { StubNotice } from "@/components/layout/stub-notice";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Writing on facility management practice"
        crumbs={[{ label: "Resources", href: "/resources" }, { label: "Blog" }]}
        image="/hero/page-resources.jpg"
        imageAlt="Commercial interior reflecting Synergy cleaning standards"
      />
      <StubNotice
        heading="Blog index"
        outline={[
          "Article listing with category and tag filtering",
          "MDX-backed post template with author and reading time",
          "Related-articles module",
          "RSS feed and newsletter capture",
        ]}
      />
    </>
  );
}
