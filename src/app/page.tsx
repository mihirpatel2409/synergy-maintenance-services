import { HomeCanvas } from "@/components/layout/home-canvas";
import { About } from "@/components/sections/about";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { Services } from "@/components/sections/services";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustedBy } from "@/components/sections/trusted-by";
import { WhyChooseUs } from "@/components/sections/why-choose-us";

export default function HomePage() {
  return (
    <div className="home-page">
      <HomeCanvas />
      <Hero />
      <TrustedBy />
      <About />
      <Services />
      <Industries />
      <WhyChooseUs />
      <Testimonials />
      <Certifications />
      <Faq />
      <Contact />
    </div>
  );
}
