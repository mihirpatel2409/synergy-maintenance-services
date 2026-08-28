import type { Metadata } from "next";

import { PageHero } from "@/components/layout/page-hero";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Speak to the Synergy Maintenance Services operations team. Main head office in Adelaide, offices in every mainland capital, and a staffed 24/7 emergency line.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the people who will actually run your contract"
        description="Main head office in Adelaide. Not a call centre — enquiries go to the account management team for your state."
        crumbs={[{ label: "Contact" }]}
        image="/hero/page-contact.jpg"
        imageAlt="Synergy operations team coordinating commercial cleaning programmes"
      />
      <Contact />
      <Faq />
    </>
  );
}
