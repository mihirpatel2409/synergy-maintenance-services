import Image from "next/image";

import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section";
import { aboutPhotos, missionVision } from "@/lib/content/company";

/**
 * /about narrative chapters — manifesto, proof, values.
 * Hubs, timeline and close CTA live in dedicated section components.
 */
export function AboutStory() {
  return (
    <>
      {/* Manifesto chapter */}
      <section className="about-manifesto relative overflow-hidden">
        <div aria-hidden className="about-manifesto-wash absolute inset-0" />
        <div aria-hidden className="about-pattern-dots absolute inset-0 opacity-[0.35]" />

        <div className="container-page relative py-section">
          <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20 xl:gap-28">
            <div className="lg:self-start">
              <Reveal>
                <Eyebrow>Who we are</Eyebrow>
                <h2 className="mt-5 font-editorial text-[clamp(2.5rem,1.4rem+3.5vw,4.75rem)] leading-[0.98] tracking-[-0.02em] text-navy-900">
                  Built for portfolios that cannot afford a{" "}
                  <span className="text-brand-blue">bad night.</span>
                </h2>
              </Reveal>
              <Reveal delay={100} className="mt-10 hidden lg:block">
                <div className="about-story-collage">
                  <div className="about-clip-frame about-story-collage-hero relative overflow-hidden">
                    <Image
                      src={aboutPhotos.lobby.src}
                      alt={aboutPhotos.lobby.alt}
                      fill
                      sizes="32vw"
                      className="object-cover object-[center_45%]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-brand-blue/10"
                    />
                  </div>
                  <div className="about-story-collage-stack">
                    <div className="about-clip-frame relative aspect-[5/4] overflow-hidden">
                      <Image
                        src={aboutPhotos.mop.src}
                        alt={aboutPhotos.mop.alt}
                        fill
                        sizes="18vw"
                        className="object-cover object-[center_30%]"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent"
                      />
                    </div>
                    <div className="about-clip-frame relative aspect-[5/4] overflow-hidden">
                      <Image
                        src={aboutPhotos.workspace.src}
                        alt={aboutPhotos.workspace.alt}
                        fill
                        sizes="18vw"
                        className="object-cover object-[center_40%]"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-gradient-to-t from-navy-950/30 via-transparent to-brand-blue/8"
                      />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="space-y-10 lg:pt-4">
              <Reveal delay={60}>
                <p className="text-lead text-navy-600">
                  Synergy Maintenance Services is a commercial and industrial
                  cleaning and facility maintenance partner operating across
                  Australia and New Zealand. Head office sits at North Plympton
                  in Adelaide; our Auckland hub extends the same operating
                  standard into NZ.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <p className="text-[0.9375rem] leading-relaxed text-navy-500 sm:text-base">
                  We run programmes for hospitals, transport networks, retail
                  centres, industrial sites and national office portfolios —
                  environments where consistency is contractual, not aspirational.
                  Directly employed crews. Documented systems. Evidence you can
                  produce on audit day.
                </p>
              </Reveal>

              <div className="about-mission-rail grid gap-0 sm:grid-cols-2">
                {missionVision.map((item, index) => (
                  <Reveal key={item.key} delay={160 + index * 80}>
                    <article className="about-mission-item relative px-0 py-8 sm:px-6 sm:py-10 lg:px-8">
                      <item.icon
                        className="h-5 w-5 text-brand-blue"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                      <p className="mt-5 text-eyebrow uppercase text-brand-blue">
                        {item.heading}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-navy-500 sm:text-[0.9375rem]">
                        {item.body}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
