import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { ChainLinkDivider } from "@/components/chain-link-divider";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { getProductsByCategory } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";

const credentials = [
  { label: "Purity", value: "925" },
  { label: "GSTIN", value: siteConfig.gstNumber },
  { label: "Established", value: "2024" },
];

const categories = [
  {
    href: "/components",
    title: "Jewellery Components",
    description:
      "Ear posts, ear hooks, ear push, jump rings, rudraksh caps, mogra wire, seamless balls, and more.",
    count: getProductsByCategory("components").length,
  },
  {
    href: "/chains",
    title: "Silver Chain",
    description:
      "Ball chain, mangal sootra chain, adjustable chain, box, snake, curve and anchor chain.",
    count: getProductsByCategory("chains").length,
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
      <section className="grid gap-12 lg:grid-cols-[1fr_360px] lg:items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
            Jaipur · manufacturer &amp; supplier
          </p>
          <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
            {siteConfig.tagline}
          </h1>
          <p className="mt-4 max-w-lg text-muted-foreground">
            {siteConfig.description}
          </p>
          <div className="mt-8">
            <WhatsappCtaButton size="lg" />
          </div>
        </div>

        <div className="border border-foreground/15 p-6">
          <p className="font-heading text-3xl font-semibold">925</p>
          <p className="mt-1 font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
            Sterling silver
          </p>
          <dl className="mt-6 flex flex-col gap-3 border-t border-border pt-4 text-sm">
            {credentials.map((credential) => (
              <div key={credential.label} className="flex justify-between gap-4">
                <dt className="text-muted-foreground">{credential.label}</dt>
                <dd className="text-right font-mono tabular-nums">
                  {credential.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ChainLinkDivider className="mt-16" />

      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        {categories.map((category) => (
          <Link
            key={category.href}
            href={category.href}
            className="group flex flex-col border border-border p-6 transition-colors hover:bg-muted/50"
          >
            <p className="font-mono text-xs tracking-[0.15em] text-muted-foreground uppercase">
              {category.count} products
            </p>
            <h2 className="mt-2 flex items-center justify-between font-heading text-lg font-semibold">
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
