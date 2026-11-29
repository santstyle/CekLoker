"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AnimasiKartuKasus({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-kasus-card]");

      const images = gsap.utils.toArray<HTMLElement>("[data-kasus-image]");

      if (!cards.length) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          once: true,
        },
      });

      timeline.fromTo(
        cards,
        {
          autoAlpha: 0,
          y: 38,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.30,
          stagger: 0.30,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        },
      );

      if (images.length) {
        timeline.fromTo(
          images,
          {
            scale: 1.12,
          },
          {
            scale: 1,
            duration: 1.50,
            stagger: 0.5,
            ease: "power2.out",
            clearProps: "transform",
          },
          0.1,
        );
      }
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
