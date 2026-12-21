import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { SectionHeading, Wrap, sectionPadding } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { getProductsByCategory, products } from "@/lib/products";

const collections = [
  {
    href: "/components",
    title: "Silver jewellery findings",
    text: "Seamless balls, lobster and spring locks, ear posts, pushes, rudraksh caps, beads and wire.",
    countLabel: `${getProductsByCategory("components").length.toString()} products`,
    image: "/images/products/components/rudraksh-cap-1.jpg",
    alt: "925 silver rudraksh caps on velvet",
  },
  {
    href: "/chains",
    title: "Sterling silver chain",
    text: "Ball, figaro, box, snake, curb, anchor, rassa and more, sold by weight.",
    countLabel: `${getProductsByCategory("chains").length.toString()} designs`,
    image: "/images/showcase/fox-chain.webp",
    alt: "925 silver fox chains on a display bust",
  },
];

export function Collections() {
  return (
    <section id="collections" className={sectionPadding}>
      <Wrap>
        <SectionHeading
          eyebrow="Collections"
          title="925 silver jewellery components and chain"
          lede="Two product lines, one standard of silver: findings to finish a piece and chain to hang it on, sold wholesale."
        >
          <Button variant="outline" nativeButton={false} render={<Link href="/#catalogue" />}>
            See all {products.length} products
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </SectionHeading>

        <div className="grid gap-5 min-[901px]:grid-cols-2">
          {collections.map((collection) => (
            <Link
              key={collection.href}
              href={collection.href}
              data-reveal
              className="group grid min-h-82.5 grid-cols-2 overflow-hidden rounded-xl border bg-card shadow-xs transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.75 hover:border-line-strong hover:shadow-soft max-[520px]:grid-cols-1"
            >
              <div className="flex flex-col justify-between gap-5 px-7 py-8">
                <div>
                  <h3 className="text-[24px]">{collection.title}</h3>
                  <p className="mt-2.5 text-[15.5px] text-muted-foreground">{collection.text}</p>
                </div>
                <span className="inline-flex items-center gap-2.5 text-[15px] font-semibold text-ruby">
                  {collection.countLabel}
                  <ArrowRightIcon className="size-4 transition-transform duration-300 group-hover:translate-x-1.25" />
                </span>
              </div>
              <figure className="relative m-0 overflow-hidden border-l max-[520px]:order-first max-[520px]:h-60 max-[520px]:border-b max-[520px]:border-l-0">
                <Image
                  src={collection.image}
                  alt={collection.alt}
                  fill
                  sizes="(min-width: 901px) 25vw, (min-width: 521px) 50vw, 100vw"
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-105"
                />
              </figure>
            </Link>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
