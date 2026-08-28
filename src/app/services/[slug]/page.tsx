import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";

import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { services } from "@/lib/content/services";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};

  return { title: service.title, description: service.summary };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const related = services.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.summary}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
        art={service.art}
        image={service.photo}
        imageAlt={service.photoAlt}
      >
        <Button href="/contact" variant="emerald" withArrow>
          Contact us
        </Button>
      </PageHero>

      <Section>
        <div className="container-page grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <Reveal>
              <h2 className="text-display-sm text-navy-900">
                What the scope covers
              </h2>
              <p className="mt-5 text-lead text-navy-500">
                Every {service.title.toLowerCase()} contract is built from a
                physical walkthrough. The inclusions below are the baseline —
                frequencies and staffing are set against your actual site
                conditions, not a standard rate card.
              </p>
            </Reveal>

            <ul className="mt-10 flex flex-col gap-4">
              {service.highlights.map((highlight, index) => (
                <Reveal as="li" key={highlight} delay={index * 80}>
                  <div className="flex items-start gap-4 rounded-card border border-navy-900/8 bg-white p-6">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                    <span className="text-[0.9375rem] text-navy-700">
                      {highlight}
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={120} className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-card-lg bg-navy-900 p-8 text-white">
              <span className="grid h-13 w-13 place-items-center rounded-xl bg-white/10 text-brand-emerald">
                <service.icon className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <h3 className="mt-7 font-display text-xl font-bold">
                Related services
              </h3>
              <p className="mt-2 text-sm text-white/55">
                Commonly bundled into the same contract.
              </p>

              <ul className="mt-7 flex flex-col gap-1">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/services/${item.slug}`}
                      className="group flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-sm transition-colors duration-300 hover:bg-white/6"
                    >
                      <span className="text-white/78 group-hover:text-white">
                        {item.title}
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-emerald opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>

              <Button
                href="/contact"
                variant="ghost"
                className="mt-8 w-full"
                withArrow
              >
                Talk to an account manager
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
