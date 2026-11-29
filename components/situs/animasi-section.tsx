"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AnimasiSection({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
      });

      const animate = (
        selector: string,
        options: {
          y?: number;
          x?: number;
          scale?: number;
          duration?: number;
          stagger?: number;
        } = {},
        position?: string,
      ) => {
        const elements = root.querySelectorAll(selector);

        if (!elements.length) return;

        timeline.fromTo(
          elements,
          {
            autoAlpha: 0,
            y: options.y ?? 20,
            x: options.x ?? 0,
            scale: options.scale ?? 1,
          },
          {
            autoAlpha: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: options.duration ?? 0.6,
            stagger: options.stagger ?? 0,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          },
          position,
        );
      };

      // Urutan animasi berdasarkan peran elemen.
      animate('[data-gsap="eyebrow"]', {
        y: 12,
        duration: 0.45,
      });

      animate(
        '[data-gsap="heading"]',
        {
          y: 30,
          duration: 0.75,
        },
        "-=0.2",
      );

      animate(
        '[data-gsap="content"]',
        {
          y: 22,
          duration: 0.65,
          stagger: 0.1,
        },
        "-=0.35",
      );

      animate(
        '[data-gsap="item"]',
        {
          y: 28,
          duration: 0.7,
          stagger: 0.12,
        },
        "-=0.3",
      );

      animate(
        '[data-gsap="action"]',
        {
          y: 14,
          scale: 0.96,
          duration: 0.55,
        },
        "-=0.25",
      );
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
