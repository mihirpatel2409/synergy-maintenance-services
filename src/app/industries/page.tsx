import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Industries } from "@/components/sections/industries";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { industries } from "@/lib/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Healthcare, transport, industrial, retail, education, manufacturing and public infrastructure cleaning and facility maintenance across Australia.",
};

export default function IndustriesPage() {
  return (
    <>
      {/* Full-viewport portfolio (accounts for fixed header) */}
      <Industries offsetHeader />

      <Section size="sm">
        <div className="container-page">
          <Reveal>
            <p className="font-mono text-[0.65rem] tracking-[0.22em] text-brand-blue uppercase">
              Sector directory
            </p>
            <h2 className="mt-2.5 max-w-xl font-editorial text-[clamp(1.6rem,1.05rem+1.5vw,2.35rem)] leading-[1.15] text-navy-900">
              Explore every environment we service
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={(index % 5) * 40}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl sm:aspect-[3/4]"
                >
                  <Image
                    src={industry.photo}
                    alt={industry.photoAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 20vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                    <p className="font-mono text-[0.6rem] tracking-[0.16em] text-brand-emerald uppercase">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <div className="mt-1 flex items-end justify-between gap-2">
                      <h3 className="font-editorial text-lg leading-tight text-white sm:text-xl">
                        {industry.name}
                      </h3>
                      <ArrowUpRight className="mb-0.5 h-4 w-4 shrink-0 text-brand-emerald opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    {industry.stat && (
                      <p className="mt-1 text-[0.7rem] text-white/55">
                        {industry.stat.value} {industry.stat.label}
                      </p>
                    )}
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
