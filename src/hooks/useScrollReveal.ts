import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Grid and list items that cascade in one after another once they scroll into view.
// Whole sections (and the hero) are deliberately left alone: the page's main
// content should be readable the moment it renders, not after a fade.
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

const START = "top 90%";

/**
 * Staggers card grids and lists up into view as they scroll in. Each item plays
 * once. Skipped entirely when the user prefers reduced motion. Re-runs (and
 * cleans up) whenever `deps` change.
 */
export default function useScrollReveal(
  scope: RefObject<HTMLElement | null>,
  deps: unknown[] = [],
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>(ITEMS, scope.current);

        gsap.set(items, { autoAlpha: 0, y: 12 });

        ScrollTrigger.batch(items, {
          start: START,
          once: true,
          interval: 0.08,
          onEnter: (batch) =>
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              ease: "power3.out",
              stagger: 0.05,
              overwrite: true,
              clearProps: "transform",
            }),
        });

        // Filtering projects or opening an FAQ changes page height, so recalculate
        // trigger positions once the content has settled (refresh is expensive,
        // so don't run it on every frame of a resize).
        let timer: ReturnType<typeof setTimeout> | undefined;
        const observer = new ResizeObserver(() => {
          clearTimeout(timer);
          timer = setTimeout(() => ScrollTrigger.refresh(), 150);
        });
        if (scope.current) observer.observe(scope.current);
        return () => {
          clearTimeout(timer);
          observer.disconnect();
        };
      });

      return () => mm.revert();
    },
    { scope, dependencies: deps, revertOnUpdate: true },
  );
}
