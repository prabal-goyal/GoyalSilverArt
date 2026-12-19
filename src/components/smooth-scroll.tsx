"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { scrollToHash, setLenis } from "@/lib/smooth-scroll";

/**
 * Eased page scrolling (Lenis), same-page anchor links, and the fade-in of
 * [data-reveal] blocks. Renders nothing. Skipped entirely for visitors who
 * ask for reduced motion.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: true, lerp: 0.1 });
    setLenis(lenis);

    // Links such as "/#faq" clicked while already on that page: glide there
    // instead of jumping. Links to other pages are left to Next.js.
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!link?.hash || link.target === "_blank") return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      if (scrollToHash(url.hash)) {
        event.preventDefault();
        history.pushState(null, "", url.hash);
      }
    }
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  // Re-scan on every route change, since each page brings new blocks.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    document
      .querySelectorAll("[data-reveal]:not(.is-in)")
      .forEach((element) => {
        observer.observe(element);
      });
    document.documentElement.classList.add("reveal-ready");

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
