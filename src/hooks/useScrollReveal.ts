import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Grid and list items that cascade in one after another once their section is visible.
const ITEMS = [
  ".service-grid > *",
  ".steps > *",
  ".project-feature > *",
  ".quote-stats > *",
  ".projects-grid > *",
  ".values > *",
  ".founder-grid > *",
  ".faq-list > *",
].join(", ");

const START = "top 88%";

/**
 * Fades every <section> inside `scope` up into view as it scrolls in, then
 * staggers the cards inside it. Each element plays once. Skipped entirely when
 * the user prefers reduced motion. Re-runs (and cleans up) whenever `deps` change.
 */
export default function useScrollReveal(
  scope: RefObject<HTMLElement | null>,
  deps: unknown[] = [],
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const sections = gsap.utils.toArray<HTMLElement>("section", scope.current);
        const items = gsap.utils.toArray<HTMLElement>(ITEMS, scope.current);

        gsap.set(sections, { autoAlpha: 0, y: 40 });
        gsap.set(items, { autoAlpha: 0, y: 24 });

        ScrollTrigger.batch(sections, {
          start: START,
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.12,
              overwrite: true,
              clearProps: "transform",
            }),
        });

        ScrollTrigger.batch(items, {
          start: START,
          once: true,
          interval: 0.1,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.7,
              delay: 0.15,
              ease: "power2.out",
              stagger: 0.08,
              overwrite: true,
              clearProps: "transform",
            }),
        });

        // Filtering projects or opening an FAQ changes page height, so recalculate
        // trigger positions whenever the content resizes.
        const observer = new ResizeObserver(() => ScrollTrigger.refresh());
        if (scope.current) observer.observe(scope.current);
        return () => observer.disconnect();
      });

      return () => mm.revert();
    },
    { scope, dependencies: deps, revertOnUpdate: true },
  );
}
