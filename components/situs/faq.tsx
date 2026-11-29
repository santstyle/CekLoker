"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";

import gsap from "gsap";

import { cn } from "@/components/ui/cn";

export type ButirFaq = {
  pertanyaan: string;
  jawaban: string;
};

export function Faq({ butir }: { butir: readonly ButirFaq[] }) {
  const dasarId = useId();
  const [buka, setBuka] = useState(0);

  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const animasiRefs = useRef<(gsap.core.Tween | null)[]>([]);

  useLayoutEffect(() => {
    const panel = panelRefs.current;
    const animasi = animasiRefs.current;

    panel.forEach((elemen, indeks) => {
      if (!elemen) return;

      gsap.set(elemen, {
        display: indeks === 0 ? "block" : "none",
        height: indeks === 0 ? "auto" : 0,
        autoAlpha: indeks === 0 ? 1 : 0,
        overflow: "hidden",
      });
    });

    return () => {
      animasi.forEach((tween) => tween?.kill());
    };
  }, []);

  function ubahPanel(indeks: number) {
    const indeksLama = buka;
    const panelLama = panelRefs.current[indeksLama];
    const panelBaru = panelRefs.current[indeks];
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Hentikan animasi sebelumnya agar tidak saling bertabrakan.
    animasiRefs.current.forEach((animasi) => animasi?.kill());

    if (indeksLama === indeks) {
      const panel = panelRefs.current[indeks];

      if (!panel) return;

      if (reduceMotion) {
        gsap.set(panel, {
          display: "none",
          height: 0,
          autoAlpha: 0,
        });
      } else {
        animasiRefs.current[indeks] = gsap.to(panel, {
          height: 0,
          autoAlpha: 0,
          duration: 0.35,
          ease: "power2.inOut",
          onComplete: () => {
            gsap.set(panel, { display: "none" });
          },
        });
      }

      setBuka(-1);
      return;
    }

    // Tutup panel sebelumnya.
    if (panelLama) {
      if (reduceMotion) {
        gsap.set(panelLama, {
          display: "none",
          height: 0,
          autoAlpha: 0,
        });
      } else {
        animasiRefs.current[indeksLama] = gsap.to(panelLama, {
          height: 0,
          autoAlpha: 0,
          duration: 0.3,
          ease: "power2.inOut",
          onComplete: () => {
            gsap.set(panelLama, { display: "none" });
          },
        });
      }
    }

    // Buka panel yang dipilih.
    if (panelBaru) {
      gsap.set(panelBaru, {
        display: "block",
        height: 0,
        autoAlpha: 0,
        overflow: "hidden",
      });

      if (reduceMotion) {
        gsap.set(panelBaru, {
          height: "auto",
          autoAlpha: 1,
        });
      } else {
        animasiRefs.current[indeks] = gsap.to(panelBaru, {
          height: "auto",
          autoAlpha: 1,
          duration: 0.65,
          ease: "power3.out",
        });
      }
    }

    setBuka(indeks);
  }

  return (
    <div className="divide-y divide-line border-y border-line">
      {butir.map((item, indeks) => {
        const terbuka = buka === indeks;
        const idTombol = `${dasarId}-tombol-${indeks}`;
        const idPanel = `${dasarId}-panel-${indeks}`;

        return (
          <div key={item.pertanyaan}>
            <button
              type="button"
              id={idTombol}
              aria-expanded={terbuka}
              aria-controls={idPanel}
              onClick={() => ubahPanel(indeks)}
              className="flex min-h-11 w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span className="text-base font-semibold text-ink sm:text-lg">
                {item.pertanyaan}
              </span>

              <span
                aria-hidden="true"
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-transform duration-300",
                  terbuka && "rotate-45 border-aksen text-aksen",
                )}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  strokeLinecap="round"
                  className="size-4"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>

            <div
              ref={(el) => {
                panelRefs.current[indeks] = el;
              }}
              id={idPanel}
              role="region"
              aria-labelledby={idTombol}
              aria-hidden={!terbuka}
              className="pb-5"
              style={{
                display: terbuka ? "block" : "none",
                overflow: "hidden",
              }}
            >
              <p className="max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                {item.jawaban}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
