import { AboutSection } from "@/components/home/about-section";
import { Bestsellers, CatalogueSection } from "@/components/home/catalogue-section";
import { Collections } from "@/components/home/collections";
import { ContactSection } from "@/components/home/contact-section";
import { FaqSection } from "@/components/home/faq-section";
import { Hero } from "@/components/home/hero";
import { HowToOrder } from "@/components/home/how-to-order";
import { Marquee } from "@/components/home/marquee";
import { WhyUs } from "@/components/home/why-us";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Collections />
      <Bestsellers />
      <WhyUs />
      <HowToOrder />
      <CatalogueSection />
      <AboutSection />
      <FaqSection />
      <ContactSection className="pt-0!" />
    </>
  );
}
