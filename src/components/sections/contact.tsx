"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertTriangle, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";

import { AustraliaMap } from "@/components/ui/australia-map";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { services } from "@/lib/content/services";
import { headOfficeAddress, locations, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  company: z.string().min(2, "Please enter your organisation"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(8, "Enter a contactable phone number")
    .regex(/^[0-9+()\s-]+$/, "Digits, spaces and + ( ) - only"),
  service: z.string().min(1, "Select a service"),
  sites: z.string().optional(),
  message: z.string().min(10, "Tell us a little about the site"),
});

type FormValues = z.infer<typeof schema>;

export function Contact() {
  const [activeCity, setActiveCity] = useState(
    locations.find((l) => l.isHeadOffice)?.city ?? locations[0].city,
  );
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    const subject = encodeURIComponent(`Quote request — ${values.company}`);
    const body = encodeURIComponent(
      [
        `Name: ${values.name}`,
        `Organisation: ${values.company}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone}`,
        `Service: ${values.service}`,
        `Sites: ${values.sites || "—"}`,
        "",
        values.message,
      ].join("\n"),
    );
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    reset();
  };

  const selected = locations.find((l) => l.city === activeCity) ?? locations[0];

  return (
    <Section id="contact" tone="pearl" className="overflow-hidden">
      <div aria-hidden className="closing-pearl-grid absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.028] mix-blend-overlay"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'140\' height=\'140\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\'/%3E%3C/filter%3E%3Crect width=\'140\' height=\'140\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[8%] h-[26rem] w-[26rem] rounded-full bg-brand-accent/10 blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-10 h-[22rem] w-[22rem] rounded-full bg-brand-emerald/10 blur-[96px]"
      />

      <div className="container-page relative">
        <SectionHeading
          tone="light"
          eyebrow="Get In Touch"
          title={
            <>
              Book a site walkthrough{" "}
              <span className="font-editorial italic text-gradient-brand">
                this week
              </span>
            </>
          }
          description="Tell us the sites, the frequencies and what is currently going wrong. We will come back with a measured scope and a price you can put next to your incumbent's."
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Form */}
          <Reveal>
            <div className="gradient-ring rounded-card-lg border border-navy-900/[0.06] bg-white/90 p-8 shadow-soft backdrop-blur-sm sm:p-10">
              {submitted ? (
                <div className="flex min-h-[30rem] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-50">
                    <CheckCircle2
                      className="h-8 w-8 text-brand-emerald"
                      strokeWidth={1.8}
                    />
                  </span>
                  <h3 className="mt-7 font-display text-2xl font-bold text-navy-900">
                    Request received
                  </h3>
                  <p className="mt-3 max-w-sm text-navy-500">
                    An account manager will be in touch within one business day
                    to arrange the walkthrough.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-8"
                    onClick={() => setSubmitted(false)}
                  >
                    Submit another request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Full name"
                      error={errors.name?.message}
                      {...register("name")}
                    />
                    <Field
                      label="Organisation"
                      error={errors.company?.message}
                      {...register("company")}
                    />
                    <Field
                      label="Work email"
                      type="email"
                      error={errors.email?.message}
                      {...register("email")}
                    />
                    <Field
                      label="Phone"
                      type="tel"
                      error={errors.phone?.message}
                      {...register("phone")}
                    />

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="service"
                        className="text-xs font-semibold tracking-wide text-navy-600 uppercase"
                      >
                        Service required
                      </label>
                      <select
                        suppressHydrationWarning
                        id="service"
                        defaultValue=""
                        {...register("service")}
                        className={cn(
                          "h-12 rounded-xl border bg-surface-soft px-4 text-[0.9375rem] text-navy-900 transition-colors duration-300",
                          "focus:border-brand-blue focus:bg-white focus:outline-none",
                          errors.service
                            ? "border-red-400"
                            : "border-navy-900/10",
                        )}
                      >
                        <option value="" disabled>
                          Select a service
                        </option>
                        {services.map((service) => (
                          <option key={service.slug} value={service.slug}>
                            {service.title}
                          </option>
                        ))}
                        <option value="multiple">Multiple / not sure yet</option>
                      </select>
                      <FieldError message={errors.service?.message} />
                    </div>

                    <Field
                      label="Number of sites"
                      placeholder="e.g. 12"
                      error={errors.sites?.message}
                      {...register("sites")}
                    />
                  </div>

                  <div className="mt-5 flex flex-col gap-2">
                    <label
                      htmlFor="message"
                      className="text-xs font-semibold tracking-wide text-navy-600 uppercase"
                    >
                      About the site
                    </label>
                    <textarea
                      suppressHydrationWarning
                      id="message"
                      rows={5}
                      placeholder="Site type, approximate floor area, current frequencies, and anything that is not working today."
                      {...register("message")}
                      className={cn(
                        "resize-y rounded-xl border bg-surface-soft px-4 py-3.5 text-[0.9375rem] text-navy-900 transition-colors duration-300",
                        "placeholder:text-navy-300 focus:border-brand-blue focus:bg-white focus:outline-none",
                        errors.message
                          ? "border-red-400"
                          : "border-navy-900/10",
                      )}
                    />
                    <FieldError message={errors.message?.message} />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    withArrow
                    disabled={isSubmitting}
                    className="mt-8 w-full"
                    magnetic={false}
                  >
                    {isSubmitting ? "Sending…" : "Contact us"}
                  </Button>

                  <p className="mt-4 text-center text-xs text-navy-400">
                    No obligation. We will not add you to a mailing list.
                  </p>
                </form>
              )}
            </div>
          </Reveal>

          {/* Map and contact rail */}
          <div className="flex flex-col gap-6">
            <Reveal delay={100} className="flex-1">
              <div className="relative h-full min-h-[22rem] overflow-hidden rounded-card-lg border border-navy-900/[0.08] bg-navy-950 p-4 shadow-soft">
                <AustraliaMap
                  activeCity={activeCity}
                  onSelect={setActiveCity}
                />

                <div className="glass absolute right-5 bottom-5 left-5 rounded-card p-5">
                  <span className="text-eyebrow uppercase text-brand-emerald">
                    {selected.isHeadOffice ? "Head Office" : "Service Coverage"}
                  </span>
                  <p className="mt-3 font-display text-xl font-bold text-white">
                    {selected.isStatewide
                      ? selected.city
                      : `${selected.city}, ${selected.state}`}
                  </p>
                  <p className="mt-1.5 text-sm text-white/55">
                    {selected.addressLines?.join(", ") ??
                      "Crews covering metropolitan and major regional corridors."}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Emergency line */}
            <Reveal delay={180}>
              <a
                href={siteConfig.contact.emergencyPhoneHref}
                className="group flex items-center gap-5 rounded-card-lg border border-brand-emerald/25 bg-emerald-50/80 p-7 transition-colors duration-400 hover:border-brand-emerald/40 hover:bg-emerald-50"
              >
                <span className="relative grid h-13 w-13 shrink-0 place-items-center rounded-full bg-brand-emerald text-navy-950">
                  <span className="animate-pulse-ring absolute inset-0 rounded-full bg-brand-emerald" />
                  <AlertTriangle
                    className="relative h-6 w-6"
                    strokeWidth={2.1}
                  />
                </span>
                <div>
                  <span className="text-eyebrow uppercase text-brand-emerald">
                    24/7 Emergency Response
                  </span>
                  <p className="mt-2 font-display text-2xl font-bold text-navy-900 transition-transform duration-300 group-hover:translate-x-0.5">
                    {siteConfig.contact.emergencyPhone}
                  </p>
                  <p className="mt-1 text-sm text-navy-500">
                    Flood, spill, contamination and incident recovery
                  </p>
                </div>
              </a>
            </Reveal>

            {/* Direct contacts */}
            <Reveal delay={240}>
              <div className="grid gap-px overflow-hidden rounded-card-lg border border-navy-900/[0.07] bg-navy-900/[0.06] sm:grid-cols-2">
                {[
                  {
                    icon: Phone,
                    label: "Mobile",
                    value: siteConfig.contact.phone,
                    href: siteConfig.contact.phoneHref,
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: siteConfig.contact.email,
                    href: `mailto:${siteConfig.contact.email}`,
                  },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group bg-white/85 p-7 transition-colors duration-400 hover:bg-white"
                  >
                    <item.icon
                      className="h-5 w-5 text-brand-emerald transition-transform duration-400 group-hover:-translate-y-0.5"
                      strokeWidth={2}
                    />
                    <p className="mt-5 text-xs tracking-wide text-navy-400 uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1.5 truncate text-[0.9375rem] font-medium text-navy-900">
                      {item.value}
                    </p>
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={300}>
              <address className="flex items-start gap-3 text-sm text-navy-500 not-italic">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-emerald" />
                <span>
                  <span className="block font-semibold text-navy-900">
                    Head office
                  </span>
                  {headOfficeAddress.lines.join(", ")}
                  <span className="mt-1.5 block">
                    Crews cover every mainland capital plus Tasmania, and the
                    surrounding metropolitan and major regional corridors.
                  </span>
                </span>
              </address>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------
 * Form primitives
 * ---------------------------------------------------------------------- */

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <span className="text-xs font-medium text-red-500">{message}</span>;
}

/* `ComponentPropsWithRef` rather than `InputHTMLAttributes` so the ref that
   react-hook-form's `register()` returns spreads through to the input. */
type FieldProps = React.ComponentPropsWithRef<"input"> & {
  label: string;
  error?: string;
};

function Field({ label, error, ...props }: FieldProps) {
  const id = props.name ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-xs font-semibold tracking-wide text-navy-600 uppercase"
      >
        {label}
      </label>
      <input
        suppressHydrationWarning
        id={id}
        {...props}
        className={cn(
          "h-12 rounded-xl border bg-surface-soft px-4 text-[0.9375rem] text-navy-900 transition-colors duration-300",
          "placeholder:text-navy-300 focus:border-brand-blue focus:bg-white focus:outline-none",
          error ? "border-red-400" : "border-navy-900/10",
        )}
      />
      <FieldError message={error} />
    </div>
  );
}
