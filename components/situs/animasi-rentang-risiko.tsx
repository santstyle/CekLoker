"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AnimasiRentangRisiko({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) return;

    const ctx = gsap.context(() => {
      const heading = root.querySelector("[data-rentang-heading]");
      const spectrum = root.querySelector("[data-rentang-spectrum]");
      const labels = root.querySelector("[data-rentang-labels]");
      const note = root.querySelector("[data-rentang-note]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-rentang-card]");

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          once: true,
        },
      });

      // 1. Heading masuk dari bawah.
      if (heading) {
        timeline.fromTo(
          heading,
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      // 2. Spectrum terisi dari kiri ke kanan.
      if (spectrum) {
        timeline.fromTo(
          spectrum,
          {
            scaleX: 0,
            transformOrigin: "left center",
          },
          {
            scaleX: 1,
            duration: 0.8,
            ease: "power3.inOut",
            clearProps: "transform",
          },
          "-=0.3",
        );
      }

      // 3. Label dan catatan muncul.
      if (labels) {
        timeline.fromTo(
          labels,
          { autoAlpha: 0, y: 8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          },
          "-=0.55",
        );
      }

      if (note) {
        timeline.fromTo(
          note,
          { autoAlpha: 0, y: 8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          },
          "-=0.25",
        );
      }

      // 4. Tiga kartu masuk berurutan.
      if (cards.length) {
        timeline.fromTo(
          cards,
          {
            autoAlpha: 0,
            y: 42,
          },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.16,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "-=0.1",
        );

        // 5. Detail kartu menyusul.
        const details = cards.flatMap((card) =>
          Array.from(
            card.querySelectorAll<HTMLElement>("[data-rentang-detail]"),
          ),
        );

        if (details.length) {
          timeline.fromTo(
            details,
            { autoAlpha: 0, y: 12 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.3,
              stagger: 0.07,
              ease: "power2.out",
              clearProps: "transform,opacity,visibility",
            },
            "-=0.45",
          );
        }
      }
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
