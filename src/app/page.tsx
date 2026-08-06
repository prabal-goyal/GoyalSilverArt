import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { siteConfig } from "@/lib/site-config";

const trustPoints = [
  "GST-registered manufacturer & supplier",
  "925 sterling silver only",
  "Bulk / wholesale, B2B buyers across India",
];

const categories = [
  {
    href: "/components",
    title: "Jewellery Components",
    description:
      "Ear posts, ear hooks, ear push, jump rings, rudraksh caps, mogra wire, seamless balls, and more.",
  },
  {
    href: "/chains",
    title: "Silver Chain",
    description:
      "Ball chain, mangal sootra chain, adjustable chain, box, snake, curve and anchor chain.",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <section className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {siteConfig.tagline}
        </h1>
        <p className="mt-4 text-muted-foreground">{siteConfig.description}</p>
        <div className="mt-8 flex justify-center">
          <WhatsappCtaButton size="lg" />
        </div>
        <ul className="mt-8 flex flex-col items-center gap-2 text-sm text-muted-foreground sm:flex-row sm:justify-center sm:gap-6">
          {trustPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <Link
            key={category.href}
            href={category.href}
            className="group rounded-lg border p-6 transition-colors hover:bg-muted/50"
          >
            <h2 className="flex items-center justify-between text-lg font-semibold">
              {category.title}
              <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {category.description}
            </p>
          </Link>
        ))}
      </section>
    </div>
  );
}
