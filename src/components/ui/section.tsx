import { cn } from "@/lib/utils";

import { Reveal } from "./reveal";

export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark" | "sapphire";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-eyebrow uppercase",
        tone === "dark" && "text-brand-emerald",
        tone === "light" && "text-brand-blue",
        tone === "sapphire" && "text-brand-accent",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-px w-8",
          tone === "dark" && "bg-brand-emerald/50",
          tone === "light" && "bg-brand-blue/40",
          tone === "sapphire" && "bg-brand-accent/50",
        )}
      />
      {children}
    </span>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  /** Rendered to the right of the heading on wide screens. */
  aside?: React.ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className,
  aside,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-10",
        aside && "lg:flex-row lg:items-end lg:justify-between lg:gap-16",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-6",
          align === "center" && "items-center text-center",
          aside && "lg:max-w-3xl",
        )}
      >
        {eyebrow && (
          <Reveal>
            <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          </Reveal>
        )}

        <Reveal delay={60}>
          <h2
            className={cn(
              "text-display-lg",
              tone === "dark" ? "text-white" : "text-navy-900",
            )}
          >
            {title}
          </h2>
        </Reveal>

        {description && (
          <Reveal delay={120}>
            <p
              className={cn(
                "max-w-2xl text-lead",
                tone === "dark" ? "text-white/62" : "text-navy-500",
              )}
            >
              {description}
            </p>
          </Reveal>
        )}
      </div>

      {aside && (
        <Reveal delay={160} className="shrink-0">
          {aside}
        </Reveal>
      )}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  tone = "light",
  size = "default",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  tone?: "light" | "dark" | "muted" | "pearl";
  size?: "default" | "sm";
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative",
        size === "sm" ? "py-section-sm" : "py-section",
        tone === "light" && "bg-white",
        tone === "dark" && "bg-navy-900 text-white",
        tone === "muted" && "surface-band",
        tone === "pearl" && "closing-pearl text-navy-900",
        className,
      )}
    >
      {children}
    </section>
  );
}
