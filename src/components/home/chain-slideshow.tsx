"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const slides = [
  { image: "hero-chain", name: "Figaro chain" },
  { image: "ball-chain", name: "Ball chain" },
  { image: "curb-chain", name: "Curb chain" },
  { image: "hardik-chain", name: "Hardik chain" },
  { image: "box-chain", name: "Box chain" },
  { image: "sitara-chain", name: "Sitara chain" },
];

const SLIDE_INTERVAL_MS = 4500;

/** Arch-framed photo that crossfades through chains on display busts, with loupes and a Johari Bazar seal. */
export function ChainSlideshow() {
  const [current, setCurrent] = useState(0);
  // Bumped when a dot is clicked, so the timer restarts from that slide.
  const [timerKey, setTimerKey] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setCurrent((index) => (index + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => {
      window.clearInterval(timer);
    };
  }, [timerKey]);

  return (
    <div
      data-reveal
      className="relative aspect-4/5 w-[min(100%,500px)] justify-self-center max-[860px]:mx-auto max-[860px]:mt-6 max-[860px]:mb-10 max-[860px]:w-[min(80%,400px)]"
    >
      <span
        aria-hidden="true"
        className="absolute -inset-3.5 rounded-[999px_999px_28px_28px] border border-line-strong"
      />
      <div
        aria-roledescription="slideshow"
        aria-label="Our silver chains"
        className="absolute inset-0 overflow-hidden rounded-[999px_999px_18px_18px] bg-[#e9e6e1] shadow-[0_30px_60px_-36px_rgb(40_20_20/0.45)]"
      >
        {slides.map((slide, index) => (
          <figure
            key={slide.image}
            aria-roledescription="slide"
            aria-label={`${(index + 1).toString()} of ${slides.length.toString()}: ${slide.name}`}
            aria-hidden={index !== current}
            className={cn(
              "group absolute inset-0 m-0 opacity-0 transition-opacity duration-1100 ease-in-out",
              index === current && "is-on opacity-100"
            )}
          >
            <Image
              src={`/images/showcase/${slide.image}.webp`}
              alt={`${slide.name} in silver on a display bust`}
              fill
              sizes="(min-width: 861px) 500px, 80vw"
              className="scale-106 object-cover transition-transform duration-6000 ease-out group-[.is-on]:scale-100"
            />
            <figcaption className="absolute right-4 bottom-4 rounded-sm border bg-card px-2.5 py-1.5 text-[13.5px] font-medium shadow-xs">
              {slide.name}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="loupe absolute top-[22%] -left-[14%] aspect-square w-[32%] overflow-hidden rounded-full border-5 border-white shadow-[0_18px_34px_-16px_rgb(60_10_25/0.45)]">
        <Image
          src="/images/showcase/seamless-ball.webp"
          alt="Close-up of 925 silver seamless balls"
          fill
          sizes="160px"
          className="object-cover"
        />
      </div>
      <div className="loupe absolute -bottom-[4%] -left-[3%] aspect-square w-[26%] overflow-hidden rounded-full border-5 border-white shadow-[0_18px_34px_-16px_rgb(60_10_25/0.45)] [animation-delay:-3.5s]">
        <Image
          src="/images/showcase/lobster-lock-2.webp"
          alt="Close-up of 925 silver lobster locks"
          fill
          sizes="130px"
          className="object-cover"
        />
      </div>

      <div className="absolute top-[7%] -right-[5%] grid size-27.5 place-items-center rounded-full border bg-card text-center text-xs leading-tight font-semibold text-muted-foreground shadow-soft">
        <svg viewBox="0 0 110 110" aria-hidden="true" className="spin-slow absolute inset-0">
          <defs>
            <path id="seal-circle" d="M55 55m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" />
          </defs>
          <text fontSize="9.5" fontWeight="600" letterSpacing="2.2" fill="#8b1538">
            <textPath href="#seal-circle">SILVER FINDINGS · SILVER CHAIN · </textPath>
          </text>
        </svg>
        <span>
          <b className="block font-serif text-[26px] leading-none font-medium text-ruby">Jaipur</b>
          Johari Bazar
        </span>
      </div>

      <div
        role="group"
        aria-label="Choose photo"
        className="absolute inset-x-0 -bottom-11.5 flex justify-center gap-1"
      >
        {slides.map((slide, index) => (
          <button
            key={slide.image}
            type="button"
            aria-label={`Show ${slide.name}`}
            aria-current={index === current}
            onClick={() => {
              setCurrent(index);
              setTimerKey((key) => key + 1);
            }}
            className="grid size-7 cursor-pointer place-items-center before:h-2 before:w-2 before:rounded-full before:bg-line-strong before:transition-all before:duration-300 before:content-[''] aria-[current=true]:before:w-5.5 aria-[current=true]:before:rounded-sm aria-[current=true]:before:bg-ruby"
          >
            <span className="sr-only">{slide.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
