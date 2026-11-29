"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function AnimasiHero({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const cari = (nama: string) =>
          root.querySelector(`[data-hero="${nama}"]`);

        const eyebrow = cari("eyebrow");
        const title = cari("title");
        const description = cari("description");
        const actions = cari("actions");
        const stat = cari("stat");
        const dome = cari("dome");
        const cards = root.querySelectorAll('[data-hero="card"]');

        const intro = gsap.timeline({
          defaults: {
            duration: 1,
            ease: "power3.out",
          },
        });

        const posisi = () => (intro.duration() > 0 ? "-=0.48" : 0);

        if (eyebrow) {
          intro.fromTo(
            eyebrow,
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0 },
          );
        }

        if (title) {
          intro.fromTo(
            title,
            { autoAlpha: 0, y: 28 },
            { autoAlpha: 1, y: 0 },
            posisi(),
          );
        }

        if (description) {
          intro.fromTo(
            description,
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0 },
            posisi(),
          );
        }

        if (actions) {
          intro.fromTo(
            actions,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0 },
            posisi(),
          );
        }

        if (stat) {
          intro.fromTo(
            stat,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.5 },
            posisi(),
          );
        }

        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { autoAlpha: 0, y: 18 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              stagger: 0.14,
              ease: "power2.out",
              delay: 0.45,
              clearProps: "opacity,visibility,transform",
            },
          );
        }

        if (dome) {
          gsap.to(dome, {
            yPercent: -10,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        }
      }, root);

      return () => ctx.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative">
      {children}
    </div>
  );
}
