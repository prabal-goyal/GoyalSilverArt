import Link from "next/link";

import { WhatsappIcon } from "@/components/icons";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";

/** Floating WhatsApp button, in WhatsApp's own green so it is recognised at a glance. */
export function WhatsappFab() {
  return (
    <Link
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5.5 bottom-5.5 z-40 grid size-14.5 place-items-center rounded-full bg-whatsapp text-white shadow-[0_10px_24px_-10px_rgb(0_0_0/0.4)] transition-transform hover:scale-106 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ruby"
    >
      <WhatsappIcon className="size-7" />
    </Link>
  );
}
