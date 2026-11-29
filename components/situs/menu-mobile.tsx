"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";

import { NAV_GROUPS, NAV_HELP } from "@/components/situs/nav";
import { ToggleTema } from "@/components/situs/toggle-tema";
import { cn } from "@/components/ui/cn";

export function MenuMobile() {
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
              type="button"
              tabIndex={-1}
              aria-label="Tutup menu"
              onClick={tutup}
              className={cn(
                "fixed inset-x-0 top-16 bottom-0 z-40 bg-black/20 backdrop-blur-sm sm:top-20",
                "transition-opacity duration-300 ease-out motion-reduce:transition-none",
                terbuka
                  ? "visible opacity-100"
                  : "pointer-events-none invisible opacity-0",
              )}
            />

            {/* Menu panel */}
            <div
              id="menu-mobile"
              className={cn(
                "fixed top-16 right-2 z-50 mt-2 flex max-h-[calc(100dvh-6rem)] w-56 flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-lg sm:top-20",
                "origin-top-right transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none",
                terbuka
                  ? "visible translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none invisible -translate-y-3 scale-[0.98] opacity-0",
              )}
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
