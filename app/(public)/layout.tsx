import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";

import { ScrollTriggerRefresh } from "@/components/situs/scroll-trigger-refresh";
import { Navigasi } from "@/components/situs/navigasi";
import { NAV, NAV_LEGAL } from "@/components/situs/nav";
import { GarisProgresGulir } from "@/components/situs/garis-progres";
import { AnimasiSection } from "@/components/situs/animasi-section";
import { Container } from "@/components/ui/container";
import { MenuMobile } from "@/components/situs/menu-mobile";
import { ToggleTema } from "@/components/situs/toggle-tema";

export default function LayoutPublik({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten
      </a>

      <GarisProgresGulir />

      <Suspense fallback={null}>
        <ScrollTriggerRefresh />
      </Suspense>

      <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
        <div
          aria-hidden="true"
          className="garis-gradasi absolute inset-x-0 bottom-0 h-[2px] opacity-80"
        />

        <Container className="flex h-16 items-center justify-between gap-4 sm:h-20">
          <Link
            href="/"
            className="inline-flex items-center transition-opacity hover:opacity-90"
          >
            <Image
              src="/logo-header.png"
              alt="CekLoker"
              width={146}
              height={56}
              priority
              sizes="146px"
              className="logo-header"
            />
          </Link>

          <div className="flex items-center gap-2 md:gap-4">
            <Suspense
              fallback={
                <div aria-hidden="true" className="hidden h-11 md:block" />
              }
            >
              <Navigasi />
            </Suspense>

            <div className="hidden lg:block">
              <ToggleTema />
            </div>

            <Suspense
              fallback={
                <div aria-hidden="true" className="h-11 w-11 lg:hidden" />
              }
            >
              <MenuMobile />
            </Suspense>
          </div>
        </Container>
      </header>

      <main id="konten-utama" className="flex-1">
        {children}
      </main>

      {/* Footer dengan animasi GSAP saat memasuki viewport */}
      <footer className="relative overflow-hidden border-t border-white/5 bg-ink-deep text-slate-400">
        <div
          aria-hidden="true"
          className="pola-kisi-gelap absolute inset-0 opacity-60"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -left-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(37_99_235/0.28),transparent_65%)] blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -bottom-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(56_189_248/0.25),transparent_65%)] blur-3xl"
        />

        <AnimasiSection>
          <Container className="relative pt-14 pb-8 md:pt-16">
            <div className="grid gap-10 md:grid-cols-12">
              {/* Identitas CekLoker */}
              <div className="flex max-w-sm flex-col gap-4 md:col-span-5">
                <p
                  data-gsap="heading"
                  className="font-display text-2xl font-extrabold tracking-tight text-white"
                >
                  Cek<span className="teks-gradasi-terang">Loker</span>
                </p>

                <p
                  data-gsap="eyebrow"
                  className="font-mono text-[0.6rem] tracking-[0.22em] text-slate-400 uppercase"
                >
                  Alat pra-lamaran · Ketenagakerjaan Indonesia
                </p>

                <p
                  data-gsap="content"
                  className="text-sm leading-relaxed text-slate-400"
                >
                  CekLoker memberikan rentang risiko berbasis aturan, bukan
                  vonis. Keputusan akhir tetap di tangan Anda: verifikasi selalu
                  ke sumber resmi.
                </p>

                <p data-gsap="content" className="text-xs text-slate-400">
                  Teks lowongan yang Anda tempel tidak disimpan di server.
                </p>
              </div>

              {/* Navigasi Jelajah */}
              <nav
                aria-label="Jelajah"
                className="flex flex-col gap-2 md:col-span-3"
              >
                <p
                  data-gsap="eyebrow"
                  className="font-mono text-[0.6rem] font-semibold tracking-[0.22em] text-slate-400 uppercase"
                >
                  Jelajah
                </p>

                {NAV.map((butir) => (
                  <Link
                    key={butir.href}
                    href={butir.href}
                    data-gsap="item"
                    className="inline-flex min-h-9 w-fit items-center text-sm font-medium text-slate-300 transition-colors hover:text-white"
                  >
                    {butir.label}
                  </Link>
                ))}
              </nav>

              {/* Navigasi Legal */}
              <nav
                aria-label="Legal"
                className="flex flex-col gap-2 md:col-span-4"
              >
                <p
                  data-gsap="eyebrow"
                  className="font-mono text-[0.6rem] font-semibold tracking-[0.22em] text-slate-400 uppercase"
                >
                  Legal
                </p>

                {NAV_LEGAL.map((butir) => (
                  <Link
                    key={butir.href}
                    href={butir.href}
                    data-gsap="item"
                    className="inline-flex min-h-9 w-fit items-center text-sm font-medium text-slate-300 transition-colors hover:text-white"
                  >
                    {butir.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Copyright dan informasi tambahan */}
            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6 font-mono text-[0.62rem] tracking-[0.14em] text-slate-400 uppercase">
              <p data-gsap="item">© 2026 Tim CekLoker · Lisensi MIT</p>

              <p data-gsap="item">
                Inisiatif SDG 8: Decent Work &amp; Economic Growth
              </p>

              <Link
                href="/bantuan"
                data-gsap="action"
                className="text-sm font-medium tracking-normal text-slate-300 normal-case hover:text-white"
              >
                Sudah terlanjur? Bantuan
              </Link>
            </div>
          </Container>
        </AnimasiSection>
      </footer>
    </div>
  );
}
