import { useEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Setup = (ctx: {
  gsap: typeof gsap;
  ScrollTrigger: typeof ScrollTrigger;
}) => void | (() => void);

/**
 * Runs a GSAP setup function inside a scoped `gsap.context` bound to `scopeRef`.
 * All tweens and ScrollTriggers created inside are auto-cleaned on unmount.
 *
 * Usage:
 *   const ref = useRef<HTMLDivElement>(null);
 *   useGsapScope(ref, () => {
 *     gsap.to(".hero-bg", {
 *       scale: 1.15,
 *       scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true, pin: true },
 *     });
 *   });
 */
export function useGsapScope<T extends HTMLElement>(
  scopeRef: RefObject<T | null>,
  setup: Setup,
  deps: unknown[] = []
) {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!scopeRef.current) return;

    const ctx = gsap.context(() => {
      setup({ gsap, ScrollTrigger });
    }, scopeRef.current);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export { gsap, ScrollTrigger };

/** Convenience ref creator for consumers that don't want to import useRef. */
export function useGsapRef<T extends HTMLElement>() {
  return useRef<T | null>(null);
}
