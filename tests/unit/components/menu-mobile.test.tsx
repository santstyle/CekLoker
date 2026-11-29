// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";

import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

import { MenuMobile } from "@/components/situs/menu-mobile";

beforeEach(() => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(() => false),
    })),
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("MenuMobile", () => {
  async function bukaMenu() {
    const user = userEvent.setup();
    render(<MenuMobile />);

    await user.click(
      screen.getByRole("button", { name: /buka menu navigasi/i }),
    );

    return {
      user,
      nav: screen.getByRole("navigation", {
        name: /navigasi mobile/i,
      }),
    };
  }

  it("menampilkan seluruh kelompok navigasi melalui accordion", async () => {
    const { user, nav } = await bukaMenu();

    expect(
      within(nav).getByRole("button", { name: "Pelajari" }),
    ).toBeInTheDocument();

    await user.click(within(nav).getByRole("button", { name: "Pelajari" }));

    expect(nav.querySelector('a[href="/edukasi"]')).toBeInTheDocument();
    expect(nav.querySelector('a[href="/metodologi"]')).toBeInTheDocument();

    await user.click(within(nav).getByRole("button", { name: "Transparansi" }));

    expect(nav.querySelector('a[href="/sumber"]')).toBeInTheDocument();
    expect(nav.querySelector('a[href="/uji-akurasi"]')).toBeInTheDocument();

    await user.click(within(nav).getByRole("button", { name: "Tentang" }));

    expect(nav.querySelector('a[href="/tentang"]')).toBeInTheDocument();
    expect(
      nav.querySelector('a[href="/kebijakan-privasi"]'),
    ).toBeInTheDocument();
    expect(
      nav.querySelector('a[href="/syarat-ketentuan"]'),
    ).toBeInTheDocument();
    expect(nav.querySelector('a[href="/disclaimer"]')).toBeInTheDocument();

    expect(nav.querySelector('a[href="/tren"]')).not.toBeInTheDocument();
  });

  it("menampilkan link Bantuan dan CTA cek lowongan", async () => {
    const { nav } = await bukaMenu();

    expect(
      within(nav).getByRole("link", { name: "Sudah terlanjur? Bantuan" }),
    ).toHaveAttribute("href", "/bantuan");

    expect(
      screen.getByRole("link", { name: "Mulai cek lowongan" }),
    ).toHaveAttribute("href", "/cek");
  });
});
