import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { certifications } from "@/lib/content/company";

export function Certifications() {
  return (
    <Section id="certifications" tone="muted">
      <div className="container-page">
        <SectionHeading
          eyebrow="Compliance"
          title="Certified, insured and audit-ready"
          description="Certificates of currency, safe work method statements and training records are available on request — usually within the same business day."
        />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification, index) => (
            <Reveal
              as="li"
              key={certification.name}
              delay={(index % 3) * 70}
            >
              <div className="group flex h-full items-start gap-5 rounded-card border border-navy-900/8 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-emerald/30 hover:shadow-card">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600 transition-all duration-500 group-hover:bg-brand-emerald group-hover:text-white">
                  <certification.icon className="h-5.5 w-5.5" strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-navy-900">
                    {certification.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-500">
                    {certification.body}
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
