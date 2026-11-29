"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { NAV_GROUPS, NAV_HELP } from "@/components/situs/nav";
import { cn } from "@/components/ui/cn";

export function Navigasi() {
  const pathname = usePathname();
  const [menuTerbuka, setMenuTerbuka] = useState<string | null>(null);
  const [pathnameSebelumnya, setPathnameSebelumnya] = useState(pathname);

  // Reset dropdown ketika URL berubah.
  if (pathnameSebelumnya !== pathname) {
    setPathnameSebelumnya(pathname);
    setMenuTerbuka(null);
  }

  const navigasiRef = useRef<HTMLElement>(null);
  const tombolRef = useRef<HTMLButtonElement[]>([]);
  const itemRefs = useRef<Map<string, HTMLElement>>(new Map());

  const [indikator, setIndikator] = useState({
    left: 0,
    width: 0,
    visible: false,
  });

  function isAktif(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const groupAktif = NAV_GROUPS.find((group) =>
    group.items.some((item) => isAktif(item.href)),
  );

  const itemAktif = isAktif("/cek")
    ? "cek"
    : groupAktif
      ? `group:${groupAktif.label}`
      : null;

  // Perbarui posisi indikator sesuai menu aktif.
  useLayoutEffect(() => {
    const navElement = navigasiRef.current;
    const targetElement = itemAktif
      ? itemRefs.current.get(itemAktif)
      : undefined;

    if (!navElement || !targetElement) {
      setIndikator((current) => ({
        ...current,
        visible: false,
      }));
      return;
    }

    const updateIndikator = () => {
      const navRect = navElement.getBoundingClientRect();
      const targetRect = targetElement.getBoundingClientRect();

      setIndikator({
        left: targetRect.left - navRect.left,
        width: targetRect.width,
        visible: true,
      });
    };

    updateIndikator();

    const observer = new ResizeObserver(updateIndikator);
    observer.observe(navElement);
    observer.observe(targetElement);

    window.addEventListener("resize", updateIndikator);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateIndikator);
    };
  }, [itemAktif]);

  // Tutup dropdown ketika klik di luar navigasi atau menekan Escape.
  useEffect(() => {
    if (!menuTerbuka) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        navigasiRef.current &&
        !navigasiRef.current.contains(event.target as Node)
      ) {
        setMenuTerbuka(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        const index = NAV_GROUPS.findIndex(
          (group) => group.label === menuTerbuka,
        );

        setMenuTerbuka(null);
        tombolRef.current[index]?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuTerbuka]);

  return (
    <nav
      ref={navigasiRef}
      aria-label="Navigasi utama"
      className="relative hidden items-center gap-5 lg:flex xl:gap-7"
    >
      {/* Sliding indicator untuk navigasi utama */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 h-0.5 rounded-full bg-blue-600 transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          left: indikator.left,
          width: indikator.width,
          opacity: indikator.visible ? 1 : 0,
        }}
      />

      {/* Cek Lowongan */}
      <Link
        ref={(element) => {
          if (element) itemRefs.current.set("cek", element);
          else itemRefs.current.delete("cek");
        }}
        href="/cek"
        aria-current={isAktif("/cek") ? "page" : undefined}
        className={cn(
          "relative inline-flex min-h-11 items-center text-sm font-medium transition-colors duration-150",
          isAktif("/cek")
            ? "font-semibold text-slate-900"
            : "text-slate-600 hover:text-slate-900",
        )}
      >
        Cek Lowongan
      </Link>

      {/* Dropdown navigasi */}
      {NAV_GROUPS.map((group, index) => {
        const terbuka = menuTerbuka === group.label;
        const groupSedangAktif = group.items.some((item) => isAktif(item.href));
        const menuId = `nav-dropdown-${index}`;

        return (
          <div key={group.label} className="relative">
            <button
              ref={(element) => {
                if (element) {
                  tombolRef.current[index] = element;
                  itemRefs.current.set(`group:${group.label}`, element);
                } else {
                  itemRefs.current.delete(`group:${group.label}`);
                }
              }}
              type="button"
              aria-expanded={terbuka}
              aria-controls={menuId}
              aria-current={groupSedangAktif ? "page" : undefined}
              onClick={() =>
                setMenuTerbuka((current) =>
                  current === group.label ? null : group.label,
                )
              }
              className={cn(
                "relative inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-medium transition-colors duration-150",
                groupSedangAktif || terbuka
                  ? "font-semibold text-slate-900"
                  : "text-slate-600 hover:text-slate-900",
              )}
            >
              {group.label}

              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className={cn(
                  "size-4 transition-transform duration-200",
                  terbuka && "rotate-180",
                )}
              >
                <path
                  d="m5 7.5 5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {terbuka && (
              <div
                id={menuId}
                className="nav-dropdown-enter absolute top-full left-0 z-50 mt-4 w-60 pt-3"
              >
                <div className="overflow-hidden rounded-xl bg-paper p-2 shadow-xl shadow-slate-950/10">
                  {group.items.map((item) => {
                    const aktif = isAktif(item.href);

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={aktif ? "page" : undefined}
                        onClick={() => setMenuTerbuka(null)}
                        className={cn(
                          "flex min-h-11 items-center rounded-lg px-3 text-sm transition-colors",
                          aktif
                            ? "bg-blue-50 font-semibold text-blue-700"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        );
      })}

      <Link
        ref={(element) => {
          if (element) {
            itemRefs.current.set("help", element);
          } else {
            itemRefs.current.delete("help");
          }
        }}
        href={NAV_HELP.href}
        className="help-active"
        aria-current={isAktif(NAV_HELP.href) ? "page" : undefined}
      >
        <span className="help-active__text">{NAV_HELP.label}</span>
      </Link>
    </nav>
  );
}
