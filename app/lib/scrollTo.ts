import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Smooth-scrolls to "#id" (or top for "#home"), via Lenis when active. */
export function scrollTo(href: string) {
  const target = href === "#home" ? 0 : document.querySelector<HTMLElement>(href);
  if (target === null) return;
  if (lenis) {
    lenis.scrollTo(target, { offset: target === 0 ? 0 : -88, duration: 1.4 });
    return;
  }
  if (target === 0) window.scrollTo({ top: 0, behavior: "smooth" });
  else target.scrollIntoView({ behavior: "smooth", block: "start" });
}
