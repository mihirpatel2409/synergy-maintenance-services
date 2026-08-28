"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { faqs } from "@/lib/content/company";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" tone="muted">
      <div className="container-page">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Questions we get{" "}
                  <span className="text-gradient-brand">before every tender</span>
                </>
              }
              description="If something is not covered here, the operations team will answer it directly — no sales gatekeeping."
            />
            <Reveal delay={180} className="mt-12 flex flex-wrap gap-3">
              <Button href="/contact" variant="outline" withArrow>
                Ask a question
              </Button>
              <Button href={`mailto:${siteConfig.contact.email}`} variant="ghost">
                {siteConfig.contact.email}
              </Button>
            </Reveal>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isOpen = open === index;

              return (
                <Reveal key={faq.question} delay={index * 45}>
                  <div
                    className={cn(
                      "overflow-hidden rounded-card border bg-white transition-all duration-500",
                      isOpen
                        ? "border-brand-blue/25 shadow-card"
                        : "border-navy-900/8 hover:border-navy-900/16",
                    )}
                  >
                    <h3>
                      <button suppressHydrationWarning
                        type="button"
                        onClick={() => setOpen(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-6 px-7 py-6 text-left"
                      >
                        <span
                          className={cn(
                            "font-display text-[1.0625rem] leading-snug font-semibold transition-colors duration-300",
                            isOpen ? "text-brand-blue" : "text-navy-900",
                          )}
                        >
                          {faq.question}
                        </span>

                        <span
                          className={cn(
                            "grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-400",
                            isOpen
                              ? "rotate-45 bg-brand-blue text-white"
                              : "bg-surface-muted text-navy-500",
                          )}
                        >
                          <Plus className="h-4 w-4" strokeWidth={2.4} />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-7 pb-7 text-[0.9375rem] leading-relaxed text-navy-500">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
