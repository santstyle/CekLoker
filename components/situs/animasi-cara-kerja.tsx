"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AnimasiCaraKerja({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const heading = root.querySelector("[data-cara-heading]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-cara-card]");
      const footer = root.querySelector("[data-cara-footer]");

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          once: true,
        },
      });

      // Heading dan CTA.
      if (heading) {
        timeline.fromTo(
          heading,
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
        );
      }

      // Kartu muncul satu per satu.
      if (cards.length) {
        timeline.fromTo(
          cards,
          { autoAlpha: 0, y: 48 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.18,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          "-=0.2",
        );

        // Isi setiap kartu menyusul.
        const details = cards.flatMap((card) =>
          Array.from(card.querySelectorAll<HTMLElement>("[data-cara-detail]")),
        );

        if (details.length) {
          timeline.fromTo(
            details,
            { autoAlpha: 0, y: 14 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.07,
              ease: "power2.out",
              clearProps: "transform,opacity,visibility",
            },
            "-=0.5",
          );
        }
      }

      // Catatan penutup.
      if (footer) {
        timeline.fromTo(
          footer,
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
          },
          "-=0.15",
        );
      }
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
