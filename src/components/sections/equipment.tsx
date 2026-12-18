import Image from "next/image";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { equipment } from "@/lib/content/company";

/**
 * Plant and equipment — the machines behind the industrial scopes, led by the
 * Nilfisk CS7000 Hybrid.
 */
export function Equipment() {
  const { headline, support } = equipment;

  return (
    <Section id="equipment" tone="muted" className="overflow-hidden">
      <div aria-hidden className="grid-lines absolute inset-0 opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-0 h-[26rem] w-[26rem] rounded-full bg-brand-blue/10 blur-[120px]"
      />

      <div className="container-page relative">
        <SectionHeading
          eyebrow="Plant & Equipment"
          title={
            <>
              The machines behind the{" "}
              <span className="text-gradient-brand">industrial scopes</span>
            </>
          }
          description="Large floor areas are won or lost on the equipment that goes onto them. Ours is matched to the site, not to whatever is on the truck."
        />

        <Reveal delay={100}>
          <article className="mt-10 grid overflow-hidden rounded-card-lg border border-navy-900/8 bg-white shadow-soft sm:mt-12 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <div className="relative min-h-[16rem] bg-navy-950 lg:min-h-[28rem]">
              <Image
                src={headline.photo.src}
                alt={headline.photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-eyebrow uppercase text-brand-accent">
                  {headline.photo.caption}
                </p>
                <p className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                  {headline.photo.captionDetail}
                </p>
              </div>
            </div>

            <div className="flex flex-col p-6 sm:p-8 lg:p-10">
              <p className="text-eyebrow uppercase text-brand-blue">
                {headline.category}
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-navy-900 sm:text-2xl">
                {headline.name}
              </h3>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-navy-500">
                {headline.body}
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-navy-500">
                {headline.relevance}
              </p>

              <ul className="mt-6 space-y-2.5">
                {headline.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-navy-700"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald"
                      strokeWidth={3}
                    />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8">
                <Button
                  href="/services/industrial-sweeping-and-scrubbing"
                  variant="outline"
                  withArrow
                >
                  Industrial sweeping and scrubbing
                </Button>
              </div>
            </div>
          </article>
        </Reveal>

        <ul className="mt-5 grid gap-5 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3">
          {support.map((item, index) => (
            <Reveal as="li" key={item.title} delay={(index % 3) * 70}>
              <div className="flex h-full items-start gap-5 rounded-card border border-navy-900/8 bg-white p-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-brand-blue">
                  <item.icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500">
                    {item.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
