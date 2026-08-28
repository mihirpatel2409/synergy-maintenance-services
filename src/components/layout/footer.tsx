import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { footerNav } from "@/lib/content/navigation";
import { locations, siteConfig, socialLinks } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div aria-hidden className="grid-lines-dark absolute inset-0 opacity-40" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/4 h-[32rem] w-[32rem] rounded-full bg-brand-blue/18 blur-[140px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-52 right-0 h-[28rem] w-[28rem] rounded-full bg-brand-emerald/10 blur-[130px]"
      />

      <div className="relative">
        {/* Closing call to action */}
        <div className="container-page border-b border-white/8 py-section-sm">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-display-md text-white">
                Ready to see what a properly run{" "}
                <span className="text-gradient-brand">facility contract</span>{" "}
                looks like?
              </h2>
              <p className="mt-5 text-lead text-white/58">
                Book a site walkthrough. We will measure the areas, document the
                condition and come back with a scope you can actually compare.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" variant="emerald" size="lg" withArrow>
                Contact us
              </Button>
              <Button href={siteConfig.contact.phoneHref} variant="ghost" size="lg">
                {siteConfig.contact.phone}
              </Button>
            </div>
          </div>
        </div>

        {/* Link columns */}
        <div className="container-page grid gap-14 py-16 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo tone="white" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/52">
              Premium commercial cleaning, transport infrastructure maintenance,
              industrial services, healthcare cleaning and integrated facility
              management across Australia.
            </p>

            <div className="mt-8 flex flex-col gap-3 text-sm">
              <a
                href={siteConfig.contact.phoneHref}
                className="group flex items-center gap-3 text-white/72 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-brand-emerald" strokeWidth={2.2} />
                {siteConfig.contact.phone}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="group flex items-center gap-3 text-white/72 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-brand-emerald" strokeWidth={2.2} />
                {siteConfig.contact.email}
              </a>
              <span className="flex items-start gap-3 text-white/52">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald" strokeWidth={2.2} />
                <span>
                  {locations
                    .filter((l) => l.isHeadOffice)
                    .map((l) => (
                      <span key={l.city}>
                        <span className="block text-white/72">
                          Head Office — {l.city}
                        </span>
                        {l.addressLines.join(", ")}
                      </span>
                    ))}
                </span>
              </span>
            </div>
          </div>

          {footerNav.map((column) => (
            <div key={column.heading}>
              <h3 className="text-eyebrow uppercase text-white/40">
                {column.heading}
              </h3>
              <ul className="mt-6 flex flex-col gap-3.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-white/62 transition-colors hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Locations strip */}
        <div className="container-page border-t border-white/8 py-8">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="text-eyebrow uppercase text-white/40">
              National Coverage
            </span>
            {locations.map((location) => (
              <span
                key={location.city}
                className="text-sm text-white/55"
              >
                {location.city}
                <span className="ml-1.5 text-xs text-white/30">
                  {location.isHeadOffice
                    ? `${location.state} · Head Office`
                    : location.state}
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Legal */}
        <div className="container-page flex flex-col gap-4 border-t border-white/8 py-7 text-xs text-white/38 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. ABN {siteConfig.contact.abn}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                rel="noopener noreferrer"
                target="_blank"
                className="transition-colors hover:text-white"
              >
                {social.label}
              </a>
            ))}
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
