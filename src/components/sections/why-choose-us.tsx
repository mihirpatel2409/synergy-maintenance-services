import { differentiators } from "@/lib/content/company";
import { BeforeAfterSlider } from "@/components/ui/before-after-slider";
import { Eyebrow, Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

export function WhyChooseUs() {
  return (
    <Section id="why-us" tone="light" className="why-synergy overflow-hidden">
      <div aria-hidden className="why-synergy-wash pointer-events-none absolute inset-0" />

      <div className="why-synergy-shell container-page relative">
        <div className="why-synergy-box">
          <div className="why-synergy-stage">
            <div className="why-synergy-copy">
              <Reveal>
                <Eyebrow tone="light">Why Synergy</Eyebrow>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="why-synergy-headline font-display font-bold tracking-[-0.035em] text-navy-950">
                  The work after close is{" "}
                  <span className="font-editorial font-normal italic text-brand-emerald">
                    the work that counts
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={110}>
                <p className="why-synergy-lead">
                  Price can win a contract. What holds a site is night-shift
                  discipline — a short crew, a wet Tuesday, nobody watching.
                  Drag the handle across the same lobby: that is the difference
                  still showing at 8:01.
                </p>
              </Reveal>
              <p className="why-synergy-stamp">02:00 · After close</p>
            </div>

            <Reveal delay={80} className="why-synergy-slider">
              <BeforeAfterSlider
                beforeImage="/before-after/office-before.jpg"
                afterImage="/before-after/office-after.jpg"
                beforeAlt="Commercial office lobby before professional cleaning — scuffed stone floors, fingerprints on glass, dust on reception"
                afterAlt="The same commercial office lobby after a Synergy night shift — polished floors, clear glass, dust-free reception"
                beforeLabel="Before"
                afterLabel="After"
                beforeCaption="Needs professional cleaning"
                afterCaption="Professionally cleaned"
                initialPosition={50}
              />
            </Reveal>
          </div>

          <ul className="why-synergy-metrics" aria-label="Synergy differentiators">
            {differentiators.map((item) => (
              <li key={item.title} className="why-synergy-metric-cell">
                <p className="why-synergy-metric font-display">{item.metric}</p>
                <h3 className="why-synergy-title">{item.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
