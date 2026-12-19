"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { WhatsappCtaButton } from "@/components/whatsapp-cta-button";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const SCROLLED_AFTER_PX = 24;

/**
 * Fixed header: transparent over the hero, solid once the page scrolls or the
 * phone menu is open. Pages other than home start solid, since they have no
 * hero behind it.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the phone menu after navigating (derived during render, no effect).
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > SCROLLED_AFTER_PX);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const solid = scrolled || menuOpen || pathname !== "/";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        solid ? "border-border bg-background" : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-19 w-[min(1240px,100%-40px)] items-center gap-7">
        <Link href="/" className="mr-auto flex items-center" aria-label={`${siteConfig.name}, home`}>
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={566}
            height={387}
            priority
            className="w-21"
          />
        </Link>

        <nav
          aria-label="Main"
          className={cn(
            "max-[900px]:absolute max-[900px]:inset-x-0 max-[900px]:top-19 max-[900px]:flex-col max-[900px]:border-b max-[900px]:bg-background max-[900px]:px-5 max-[900px]:pt-1 max-[900px]:pb-4",
            menuOpen ? "flex" : "hidden min-[901px]:flex",
            "gap-7 max-[900px]:gap-0"
          )}
        >
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => {
                setMenuOpen(false);
              }}
              className="border-b-2 border-transparent py-1.5 text-[15px] font-medium transition-colors hover:border-ruby hover:text-ruby max-[900px]:border-b max-[900px]:border-border max-[900px]:py-3.5 max-[900px]:text-[17px] max-[900px]:last:border-b-0"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <WhatsappCtaButton label="WhatsApp us" className="max-[900px]:hidden" />
        <Button
          variant="outline"
          size="icon"
          className="min-[901px]:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => {
            setMenuOpen((open) => !open);
          }}
        >
          {menuOpen ? <XIcon /> : <MenuIcon />}
        </Button>
      </div>
    </header>
  );
}
