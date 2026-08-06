import { MessageCircleIcon } from "lucide-react";
import Link from "next/link";

import { Button, buttonVariants } from "@/components/ui/button";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";

interface WhatsappCtaButtonProps
  extends VariantProps<typeof buttonVariants> {
  message?: string;
  label?: string;
  className?: string;
}

/** Click-to-chat WhatsApp button — the primary contact CTA used everywhere on the site. */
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
      className={cn(className)}
      nativeButton={false}
      render={
        <Link
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
        />
      }
    >
      <MessageCircleIcon data-icon="inline-start" />
      {label}
    </Button>
  );
}
