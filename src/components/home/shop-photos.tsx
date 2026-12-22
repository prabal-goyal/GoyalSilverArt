import Image from "next/image";
import Link from "next/link";
import { MapPinIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { mapsLink, siteConfig } from "@/lib/site-config";

const photos = [
  {
    src: "/images/shop/chain-display.webp",
    alt: "Glass cabinet of silver chains on display busts at the Goyal Silver Art shop",
    caption: "Silver chains on display",
  },
  {
    src: "/images/shop/findings-shelves.webp",
    alt: "Shelves of jars filled with silver balls and beads at the Goyal Silver Art shop",
    caption: "Silver balls and beads in stock",
  },
];

interface ShopPhotosProps {
  /** One level below the About heading it sits under. */
  headingLevel: "h2" | "h3";
}

/** Real photos of the shop beside its opening hours and a map link. */
export function ShopPhotos({ headingLevel: Heading }: ShopPhotosProps) {
  return (
    <div
      data-reveal
      className="mt-28 grid items-center gap-x-8 gap-y-9 border-t pt-14 min-[861px]:grid-cols-[1fr_2fr]"
    >
      <div>
        <Heading className="text-[clamp(22px,2.2vw,28px)]">Inside our shop</Heading>
        <p className="mt-4 max-w-[60ch] text-[15.5px] text-muted-foreground">
          See the chains and findings in person before you buy. We are open {siteConfig.shopHours}.
        </p>
        <Button
          variant="outline"
          size="lg"
          className="mt-6"
          nativeButton={false}
          render={<Link href={mapsLink} target="_blank" rel="noopener noreferrer" />}
        >
          <MapPinIcon data-icon="inline-start" />
          Find us on the map
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-5 max-[520px]:grid-cols-1">
        {photos.map((photo) => (
          <figure key={photo.src} className="m-0">
            <div className="relative aspect-square overflow-hidden rounded-xl border bg-muted">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1240px) 400px, (min-width: 861px) 33vw, (min-width: 521px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-sm text-muted-foreground">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
