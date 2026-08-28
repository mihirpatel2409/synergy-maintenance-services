import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Download, FileText } from "lucide-react";

import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Case studies, downloadable capability statements and articles on facility management practice.",
};

const RESOURCES = [
  {
    title: "Blog",
    href: "/resources/blog",
    icon: BookOpen,
    body: "Practical writing on mobilisation, auditing and facility management procurement.",
  },
  {
    title: "Case Studies",
    href: "/resources/case-studies",
    icon: FileText,
    body: "Detailed accounts of transitions, restorations and long-running contracts.",
  },
  {
    title: "Downloads",
    href: "/resources/downloads",
    icon: Download,
    body: "Capability statements, insurance certificates and safe work method statements.",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Documentation, case studies and practical writing"
        description="Everything a procurement team asks for during a tender, in one place."
        crumbs={[{ label: "Resources" }]}
        image="/hero/page-resources.jpg"
        imageAlt="Commercial interior reflecting Synergy presentation standards"
      />

      <Section>
        <div className="container-page grid gap-5 md:grid-cols-3">
          {RESOURCES.map((resource, index) => (
            <Reveal key={resource.href} delay={index * 80}>
              <Link
                href={resource.href}
                className="group flex h-full flex-col rounded-card-lg border border-navy-900/8 bg-white p-9 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-blue/25 hover:shadow-card"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-13 w-13 place-items-center rounded-xl bg-blue-50 text-brand-blue transition-colors duration-500 group-hover:bg-brand-blue group-hover:text-white">
                    <resource.icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-brand-blue opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                </div>
                <h2 className="mt-7 font-display text-xl font-bold text-navy-900">
                  {resource.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-navy-500">
                  {resource.body}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
