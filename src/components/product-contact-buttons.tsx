import Link from "next/link";
import { PhoneIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import type { Product } from "@/lib/products";
import { productWhatsappMessage, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const buttonClass = "flex-auto px-3 has-data-[icon=inline-start]:pl-3";

interface ProductContactButtonsProps {
  product: Product;
  className?: string;
}

/** WhatsApp and call buttons for one product, always side by side. */
export function ProductContactButtons({ product, className }: ProductContactButtonsProps) {
  const [mainPhone] = siteConfig.phones;

  return (
    <div className={cn("flex gap-2.5", className)}>
      <WhatsappCtaButton
        size="lg"
        label="WhatsApp us"
        className={buttonClass}
        message={productWhatsappMessage(product.title)}
      />
      <Button
        variant="outline"
        size="lg"
        className={buttonClass}
        nativeButton={false}
        render={<Link href={`tel:${mainPhone.e164}`} aria-label={`Call ${mainPhone.display}`} />}
      >
        <PhoneIcon data-icon="inline-start" />
        {/* No room for the number beside WhatsApp on a phone, where tapping dials it anyway. */}
        Call<span className="max-[480px]:hidden">{mainPhone.display}</span>
      </Button>
    </div>
  );
}
