import Link from "next/link";
import { PhoneIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import type { Product } from "@/lib/products";
import { productWhatsappMessage, sampleWhatsappMessage, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const buttonClass = "flex-auto px-3 has-data-[icon=inline-start]:pl-3";

interface ProductContactButtonsProps {
  product: Product;
  className?: string;
}

/** WhatsApp and call buttons side by side, with the sample request below. */
export function ProductContactButtons({ product, className }: ProductContactButtonsProps) {
  const [mainPhone] = siteConfig.phones;

  return (
    <div className={cn("flex flex-wrap gap-2.5", className)}>
      <WhatsappCtaButton
        size="lg"
        label="WhatsApp us"
        className={buttonClass}
        message={productWhatsappMessage(product)}
      />
      <Button
        variant="outline"
        size="lg"
        className={buttonClass}
        nativeButton={false}
        render={<Link href={`tel:${mainPhone.e164}`} aria-label={`Call us on ${mainPhone.display}`} />}
      >
        <PhoneIcon data-icon="inline-start" />
        Call us
      </Button>
      <WhatsappCtaButton
        variant="outline"
        size="lg"
        label="Request a sample"
        className="w-full"
        message={sampleWhatsappMessage(product)}
      />
    </div>
  );
}
