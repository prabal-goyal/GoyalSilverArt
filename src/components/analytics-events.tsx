"use client";

import { useEffect } from "react";

import { type AnalyticsEventName, trackEvent } from "@/lib/analytics";

function eventForHref(href: string): AnalyticsEventName | null {
  if (href.startsWith("https://wa.me/")) return "whatsapp_click";
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("mailto:")) return "email_click";
  return null;
}

/**
 * One delegated click listener for every WhatsApp, phone and email link on
 * the site, so individual buttons don't each need tracking code.
 */
export function AnalyticsEvents() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const name = eventForHref(href);
      if (!name) return;
      trackEvent(name, {
        link_text: (link.getAttribute("aria-label") ?? link.textContent).trim().slice(0, 80),
        page_path: window.location.pathname,
      });
    }
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
