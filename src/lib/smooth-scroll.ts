import type Lenis from "lenis";

// The page's single Lenis instance, set by <SmoothScroll />. Kept here so a
// modal can pause smooth scrolling without a React context for one value.
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

/** Pauses page scrolling while a modal is open, and resumes it after. */
export function setPageScrollLocked(locked: boolean) {
  if (locked) instance?.stop();
  else instance?.start();
}

/** Height of the fixed header, so anchor targets land below it. */
export const HEADER_OFFSET = 84;

export function scrollToHash(hash: string) {
  const target = document.querySelector(hash);
  if (!(target instanceof HTMLElement)) return false;
  if (instance) {
    instance.scrollTo(target, { offset: -HEADER_OFFSET });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
  return true;
}
