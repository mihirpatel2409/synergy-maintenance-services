import { Construction } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/lib/site";

/**
 * Placeholder body for routes that exist in the sitemap but have not been
 * designed out yet. Keeping them as real, styled routes means navigation and
 * internal linking can be tested end to end without dead ends.
 */
export function StubNotice({
  heading,
  outline,
}: {
  heading: string;
  outline: string[];
}) {
  return (
    <Section>
      <div className="container-page">
        <Reveal>
          <div className="mx-auto max-w-3xl rounded-card-lg border border-navy-900/8 bg-white p-10 text-center shadow-card sm:p-14">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-blue-50 text-brand-blue">
              <Construction className="h-6 w-6" strokeWidth={1.8} />
            </span>

            <h2 className="mt-7 font-display text-2xl font-bold text-navy-900">
              {heading}
            </h2>
            <p className="mt-4 text-navy-500">
              This route is scaffolded and styled but the content is still to
              come. Planned for this page:
            </p>

            <ul className="mx-auto mt-8 flex max-w-md flex-col gap-3 text-left">
              {outline.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-surface-muted px-5 py-3.5 text-sm text-navy-600"
                >
                  <span
                    aria-hidden
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-emerald"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button href="/contact" withArrow>
                Contact us
              </Button>
              <Button href={siteConfig.contact.phoneHref} variant="outline">
                {siteConfig.contact.phone}
              </Button>
              <Button href={`mailto:${siteConfig.contact.email}`} variant="outline">
                {siteConfig.contact.email}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
