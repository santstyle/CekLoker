// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

import { Navigasi } from "@/components/situs/navigasi";

afterEach(cleanup);

describe("Navigasi (desktop)", () => {
  it("menampilkan navigasi utama dalam bentuk kelompok", () => {
    render(<Navigasi />);

    expect(
      screen.getByRole("link", { name: "Cek Lowongan" }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Pelajari" }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Transparansi" }),
    ).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "Tentang" })).toBeInTheDocument();
  });

  it("membuka dropdown Pelajari ketika tombol diklik", async () => {
    const user = userEvent.setup();
    render(<Navigasi />);

    await user.click(screen.getByRole("button", { name: "Pelajari" }));

    expect(document.querySelector('a[href="/edukasi"]')).toBeInTheDocument();

    expect(document.querySelector('a[href="/metodologi"]')).toBeInTheDocument();
  });

  it("membuka dropdown Transparansi ketika tombol diklik", async () => {
    const user = userEvent.setup();
    render(<Navigasi />);

    await user.click(screen.getByRole("button", { name: "Transparansi" }));

    expect(document.querySelector('a[href="/sumber"]')).toBeInTheDocument();

    expect(
      document.querySelector('a[href="/uji-akurasi"]'),
    ).toBeInTheDocument();
  });

  it("menyertakan link Bantuan secara langsung", () => {
    render(<Navigasi />);

    expect(
      screen.getByRole("link", { name: "Sudah terlanjur? Bantuan" }),
    ).toBeInTheDocument();
  });
});
