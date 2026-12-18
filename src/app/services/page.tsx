import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { services } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Commercial cleaning, industrial cleaning, facility management and specialist maintenance services delivered under one national contract.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Every soft service your portfolio needs, under one contract"
        description="Commercial cleaning through to hot pressure washing, industrial sweeping and scrubbing and 24/7 emergency response — scoped from a physical walkthrough, never from a template."
        crumbs={[{ label: "Services" }]}
        image="/hero/page-services.jpg"
        imageAlt="Commercial floor cleaning and disinfection in progress"
      />

      <Section>
        <div className="container-page">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 5) * 55}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group/card flex h-full flex-col overflow-hidden rounded-card border border-navy-900/8 bg-white shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-brand-blue/20 hover:shadow-card"
                >
                  {/* Clean product thumbnail */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-navy-950">
                    <Image
                      src={
                        service.photo ?? `/art/${service.art}.svg`
                      }
                      alt={service.photoAlt ?? ""}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-navy-950/15 to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 grid h-9 w-9 place-items-center rounded-xl bg-white/95 text-brand-blue shadow-soft backdrop-blur-sm transition-colors duration-400 group-hover/card:bg-brand-blue group-hover/card:text-white">
                      <service.icon className="h-4 w-4" strokeWidth={2} />
                    </span>
                    <ArrowUpRight className="absolute top-3 right-3 h-4 w-4 text-white/80 opacity-0 transition-opacity duration-400 group-hover/card:opacity-100" />
                  </div>

                  <div className="flex flex-1 flex-col px-4 pt-3.5 pb-4 sm:px-5">
                    <h2 className="font-display text-[0.9375rem] leading-snug font-bold text-navy-900 xl:text-base">
                      {service.title}
                    </h2>
                    <p className="mt-1.5 line-clamp-3 text-[0.75rem] leading-relaxed text-navy-500">
                      {service.summary}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
