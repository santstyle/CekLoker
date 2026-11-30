"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollTriggerRefresh() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    let framePertama = 0;
    let frameKedua = 0;

    // Tunggu DOM halaman baru selesai diperbarui.
    framePertama = requestAnimationFrame(() => {
      frameKedua = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });

    return () => {
      cancelAnimationFrame(framePertama);
      cancelAnimationFrame(frameKedua);
    };
  }, [pathname]);

  return null;
}
