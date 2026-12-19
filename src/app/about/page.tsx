import type { Metadata } from "next";

import { AboutSection } from "@/components/home/about-section";
import { HowToOrder } from "@/components/home/how-to-order";
import { WhyUs } from "@/components/home/why-us";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "About Our Jaipur Silver Findings Workshop",
  description:
    "Goyal Silver Art is a GST-registered 925 silver findings and chain manufacturer in Johari Bazar, Jaipur, supplying wholesale buyers across India since 2024.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([["About", "/about"]])} />
      <AboutSection headingLevel="h1" className="pt-32!" />
      <WhyUs />
      <HowToOrder />
    </>
  );
}
