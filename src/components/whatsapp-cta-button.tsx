import Link from "next/link";
import type { VariantProps } from "class-variance-authority";

import { WhatsappIcon } from "@/components/icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";

interface WhatsappCtaButtonProps extends VariantProps<typeof buttonVariants> {
  message?: string;
  label?: React.ReactNode;
  className?: string;
}

/** Click-to-chat WhatsApp button: the primary contact CTA used everywhere on the site. */
export function WhatsappCtaButton({
  message = defaultWhatsappMessage,
  label = "Chat on WhatsApp",
  variant = "default",
  size = "default",
  className,
}: WhatsappCtaButtonProps) {
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      nativeButton={false}
      render={<Link href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" />}
    >
      <WhatsappIcon data-icon="inline-start" />
      {label}
    </Button>
  );
}
