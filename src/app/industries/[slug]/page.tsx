import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";

import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { getIndustry, industries } from "@/lib/content/industries";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  return {
    title: `${industry.name} Cleaning & Facility Services`,
    description: industry.detail.overview,
    openGraph: {
      title: `${industry.name} — Synergy Maintenance Services`,
      description: industry.blurb,
      images: [{ url: industry.photo }],
    },
  };
}

export default async function IndustryDetailPage({ params }: Params) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const others = industries.filter((item) => item.slug !== slug).slice(0, 4);

  return (
    <>
      <PageHero
        eyebrow="Industry"
        title={industry.name}
        description={industry.detail.headline}
        crumbs={[
          { label: "Industries", href: "/industries" },
          { label: industry.name },
        ]}
        image={industry.photo}
        imageAlt={industry.photoAlt}
        editorial
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact" variant="emerald" withArrow>
            Contact us
          </Button>
          <Button href="/contact" variant="ghost">
            Talk to operations
          </Button>
        </div>
      </PageHero>

      {/* Outcomes strip */}
      <section className="border-b border-navy-900/8 bg-navy-950 text-white">
        <div className="container-page grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {industry.detail.outcomes.map((item) => (
            <div key={item.label} className="px-2 py-8 sm:px-8 sm:py-10">
              <p className="font-editorial text-4xl tracking-tight text-brand-emerald sm:text-5xl">
                {item.value}
              </p>
              <p className="mt-2 text-xs tracking-[0.16em] text-white/45 uppercase">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Overview + photo */}
      <Section>
        <div className="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <p className="font-mono text-[0.65rem] tracking-[0.22em] text-brand-blue uppercase">
              Sector brief
            </p>
            <h2 className="mt-3 font-editorial text-[clamp(2rem,1.2rem+2.2vw,3.25rem)] leading-[1.05] tracking-[-0.02em] text-navy-900">
              Built for how {industry.name.toLowerCase()} actually operates
            </h2>
            <p className="mt-6 text-lead text-navy-500">{industry.detail.overview}</p>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src={industry.photo}
                alt={industry.photoAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/80 to-transparent p-6">
                <p className="font-editorial text-2xl text-white">{industry.name}</p>
                {industry.stat && (
                  <p className="mt-1 text-sm text-white/65">
                    {industry.stat.value} {industry.stat.label}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Challenges */}
      <Section tone="muted">
        <div className="container-page">
          <Reveal>
            <p className="font-mono text-[0.65rem] tracking-[0.22em] text-brand-blue uppercase">
              Why it is different
            </p>
            <h2 className="mt-3 max-w-2xl font-editorial text-[clamp(1.85rem,1.1rem+1.8vw,2.75rem)] leading-[1.08] text-navy-900">
              The pressures only this sector creates
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {industry.detail.challenges.map((item, index) => (
              <Reveal key={item} delay={index * 60}>
                <div className="flex h-full gap-4 rounded-2xl border border-navy-900/8 bg-white p-6">
                  <span className="font-mono text-sm text-brand-blue">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[0.95rem] leading-relaxed text-navy-700">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Scope + compliance */}
      <Section>
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <h2 className="font-editorial text-[clamp(1.75rem,1.1rem+1.5vw,2.5rem)] text-navy-900">
                Typical scope
              </h2>
              <p className="mt-3 text-navy-500">
                Baseline inclusions — frequencies and staffing are set from a
                walkthrough of your sites.
              </p>
            </Reveal>
            <ul className="mt-8 flex flex-col gap-3">
              {industry.detail.scope.map((item, index) => (
                <Reveal as="li" key={item} delay={index * 40}>
                  <div className="flex items-start gap-3 rounded-xl border border-navy-900/8 bg-white px-4 py-3.5">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                      strokeWidth={2.8}
                    />
                    <span className="text-sm text-navy-700">{item}</span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <div>
            <Reveal>
              <h2 className="font-editorial text-[clamp(1.75rem,1.1rem+1.5vw,2.5rem)] text-navy-900">
                Compliance & assurance
              </h2>
              <p className="mt-3 text-navy-500">
                Documentation your auditors, IPC leads and procurement teams
                expect to see.
              </p>
            </Reveal>
            <ul className="mt-8 flex flex-col gap-3">
              {industry.detail.compliance.map((item, index) => (
                <Reveal as="li" key={item} delay={index * 40}>
                  <div className="rounded-xl bg-navy-900 px-5 py-4 text-sm text-white/80">
                    {item}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* CTA band */}
      <section className="relative overflow-hidden bg-navy-950 py-section text-white">
        <Image
          src={industry.photo}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-navy-950/75" />
        <div className="container-page relative text-center">
          <p className="font-mono text-[0.65rem] tracking-[0.22em] text-brand-emerald uppercase">
            Next step
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-editorial text-[clamp(2rem,1.2rem+2.5vw,3.5rem)] leading-[1.05]">
            Ready for a {industry.name.toLowerCase()} walkthrough?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/60">
            We will measure the areas, document the condition and return a
            scope you can put next to your incumbent.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/contact" variant="emerald" withArrow>
              Book a site walkthrough
            </Button>
            <Button href="/contact" variant="ghost">
              Contact us
            </Button>
          </div>
        </div>
      </section>

      {/* Other sectors */}
      <Section tone="muted" size="sm">
        <div className="container-page">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-editorial text-2xl text-navy-900 sm:text-3xl">
              Other sectors
            </h2>
            <Link
              href="/industries"
              className="text-sm font-semibold text-brand-blue hover:text-navy-900"
            >
              View all
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/industries/${item.slug}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
              >
                <Image
                  src={item.photo}
                  alt={item.photoAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                  <span className="font-editorial text-xl text-white">
                    {item.name}
                  </span>
                  <ArrowUpRight className="mb-1 h-4 w-4 text-brand-emerald opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
