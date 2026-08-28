import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { StubNotice } from "@/components/layout/stub-notice";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Directly employed, properly paid and properly inducted. Cleaning and facility roles across every mainland capital.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Directly employed, properly trained, properly paid"
        description="We do not layer subcontractors. Everyone on site is on our payroll, inducted and backed by a supervisor who answers the phone."
        crumbs={[{ label: "Careers" }]}
        image="/hero/page-careers.jpg"
        imageAlt="Uniformed cleaning professional — directly employed Synergy crew"
      >
        <Button href={`mailto:${siteConfig.contact.careersEmail}`} variant="emerald" withArrow>
          Send us your résumé
        </Button>
      </PageHero>

      <StubNotice
        heading="Careers and current vacancies"
        outline={[
          "Current vacancies by state and role type",
          "Pay rates, award coverage and shift structures",
          "Training pathways and ticket sponsorship",
          "Application form with document upload",
          "Employee stories and site profiles",
        ]}
      />
    </>
  );
}
