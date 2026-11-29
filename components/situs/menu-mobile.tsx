"use client";

import Link from "next/link";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";

import { NAV_GROUPS, NAV_HELP } from "@/components/situs/nav";
import { ToggleTema } from "@/components/situs/toggle-tema";
import { cn } from "@/components/ui/cn";

export function MenuMobile() {
  const panelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLButtonElement>(null);
  const pertamaKaliRef = useRef(true);

  const [terbuka, setTerbuka] = useState(false);
  const [grupTerbuka, setGrupTerbuka] = useState<string | null>(null);
  const pathname = usePathname() ?? "";

  useEffect(() => {
    if (!terbuka) return;

    const overflowSebelumnya = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflowSebelumnya;
    };
  }, [terbuka]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    function handleBreakpointChange(event: MediaQueryListEvent) {
      if (event.matches) {
        setTerbuka(false);
      }
    }

    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  // Animasi panel dan overlay mobile.
  useLayoutEffect(() => {
    if (!mounted) return;

    const panel = panelRef.current;
    const overlay = overlayRef.current;

    if (!panel || !overlay) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Kondisi awal setelah portal terpasang.
    if (pertamaKaliRef.current) {
      pertamaKaliRef.current = false;

      gsap.set(panel, {
        autoAlpha: 0,
        y: -12,
        scale: 0.98,
      });

      gsap.set(overlay, { autoAlpha: 0 });

      return;
    }

    gsap.killTweensOf([panel, overlay]);

    const items = panel.querySelectorAll(
      "nav > section, nav > a, .menu-cta-spin",
    );

    gsap.killTweensOf(items);

    if (reduceMotion) {
      gsap.set(panel, {
        autoAlpha: terbuka ? 1 : 0,
        y: 0,
        scale: 1,
      });

      gsap.set(overlay, {
        autoAlpha: terbuka ? 1 : 0,
      });

      gsap.set(items, {
        autoAlpha: terbuka ? 1 : 0,
        y: 0,
      });

      return;
    }

    if (terbuka) {
      gsap.to(overlay, {
        autoAlpha: 1,
        duration: 0.25,
        ease: "power2.out",
      });

      gsap.fromTo(
        panel,
        {
          autoAlpha: 0,
          y: -12,
          scale: 0.98,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.35,
          ease: "power3.out",
        },
      );

      gsap.fromTo(
        items,
        {
          autoAlpha: 0,
          y: 10,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.3,
          stagger: 0.045,
          delay: 0.08,
          ease: "power2.out",
        },
      );
    } else {
      gsap.to(panel, {
        autoAlpha: 0,
        y: -8,
        scale: 0.98,
        duration: 0.25,
        ease: "power2.inOut",
      });

      gsap.to(overlay, {
        autoAlpha: 0,
        duration: 0.25,
        ease: "power2.inOut",
      });
    }

    return () => {
      gsap.killTweensOf([panel, overlay, ...items]);
    };
  }, [terbuka, mounted]);

  function tutup() {
    setTerbuka(false);
    setGrupTerbuka(null);
  }

  function toggleGrup(label: string) {
    setGrupTerbuka((sebelumnya) => (sebelumnya === label ? null : label));
  }

  function isAktif(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function grupAktif(items: readonly { href: string }[]) {
    return items.some((item) => isAktif(item.href));
  }

  return (
    <div className="relative flex items-center gap-2 lg:hidden">
      <ToggleTema />

      <button
        type="button"
        aria-label={terbuka ? "Tutup menu navigasi" : "Buka menu navigasi"}
        aria-expanded={terbuka}
        aria-controls="menu-mobile"
        onClick={() => setTerbuka((sebelumnya) => !sebelumnya)}
        className={cn(
          "inline-flex h-11 w-11 items-center justify-center rounded-xl bg-paper text-slate-700 transition-colors",
          "hover:border-blue-300 hover:text-slate-900",
          "focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:outline-none",
          "cursor-pointer",
        )}
      >
        <span className="relative inline-flex h-4 w-5 flex-col justify-center">
          <span
            className={cn(
              "absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-200",
              terbuka ? "translate-y-0 rotate-45" : "-translate-y-1.5",
            )}
          />
          <span
            className={cn(
              "absolute h-0.5 w-5 rounded-full bg-current transition-opacity duration-200",
              terbuka ? "opacity-0" : "opacity-100",
            )}
          />
          <span
            className={cn(
              "absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-200",
              terbuka ? "translate-y-0 -rotate-45" : "translate-y-1.5",
            )}
          />
        </span>
      </button>

      {mounted &&
        createPortal(
          <>
            {/* Overlay */}
            <button
              ref={overlayRef}
              type="button"
              tabIndex={-1}
              aria-label="Tutup menu"
              onClick={tutup}
              aria-hidden={!terbuka}
              style={{ pointerEvents: terbuka ? "auto" : "none" }}
              className="fixed inset-x-0 top-16 bottom-0 z-40 bg-black/20 backdrop-blur-sm sm:top-20"
            />

            {/* Menu panel */}
            <div
              id="menu-mobile"
              ref={panelRef}
              aria-hidden={!terbuka}
              inert={!terbuka}
              style={{ pointerEvents: terbuka ? "auto" : "none" }}
              className="fixed top-16 right-3 z-50 mt-2 flex max-h-[calc(100dvh-6rem)] w-56 origin-top-right flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-lg sm:top-20"
            >
              <nav
                aria-label="Navigasi mobile"
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain py-1"
              >
                {NAV_GROUPS.map((grup) => {
                  const aktif = grupAktif(grup.items);
                  const dibuka = grupTerbuka === grup.label;
                  const panelId = `menu-mobile-${grup.label.toLowerCase()}`;

                  return (
                    <section
                      key={grup.label}
                      className="border-b border-line last:border-b-0"
                    >
                      <button
                        type="button"
                        aria-expanded={dibuka}
                        aria-controls={panelId}
                        onClick={() => toggleGrup(grup.label)}
                        className={cn(
                          "flex min-h-11 w-full items-center justify-between px-4 text-left text-sm font-semibold transition-colors",
                          aktif
                            ? "text-blue-700 dark:text-blue-300"
                            : "text-slate-700 hover:bg-blue-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800",
                        )}
                      >
                        <span className="flex items-center gap-2">
                          {grup.label}
                          {aktif && (
                            <span className="size-1.5 rounded-full bg-blue-500" />
                          )}
                        </span>

                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className={cn(
                            "size-4 text-slate-400 transition-transform duration-300 ease-out",
                            dibuka && "rotate-180",
                          )}
                          aria-hidden="true"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>

                      <div
                        id={panelId}
                        aria-hidden={!dibuka}
                        inert={!dibuka}
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                          dibuka
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="min-h-0 overflow-hidden">
                          <div className="flex flex-col gap-0.5 pb-2 pl-3">
                            {grup.items.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={tutup}
                                aria-current={
                                  isAktif(item.href) ? "page" : undefined
                                }
                                className={cn(
                                  "flex min-h-10 items-center rounded-lg px-4 text-sm transition-colors",
                                  isAktif(item.href)
                                    ? "bg-blue-50 font-semibold text-blue-700 dark:bg-blue-950/40 dark:text-blue-300"
                                    : "text-slate-600 hover:bg-blue-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200",
                                )}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </section>
                  );
                })}

                {/* Bantuan */}
                <Link
                  href={NAV_HELP.href}
                  onClick={tutup}
                  aria-current={isAktif(NAV_HELP.href) ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-center px-4 text-sm font-semibold transition-colors",
                    isAktif(NAV_HELP.href)
                      ? "text-blue-700 dark:text-blue-300"
                      : "text-slate-700 hover:bg-blue-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800",
                  )}
                >
                  {NAV_HELP.label}
                </Link>
              </nav>

              {/* CTA dengan border gradient berputar */}
              <div className="border-t border-line p-2">
                <Link href="/cek" onClick={tutup} className="menu-cta-spin">
                  <span className="menu-cta-spin__text">
                    Mulai cek lowongan
                  </span>
                </Link>
              </div>
            </div>
          </>,
          document.body,
        )}
    </div>
  );
}
