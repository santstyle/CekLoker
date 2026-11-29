// #########################
// REVISION NAV ARCHITECTURE

/**
 * Daftar navigasi utama dalam format flat.
 * Dipertahankan untuk Footer dan halaman 404.
 */
export const NAV = [
  { href: "/cek", label: "Cek Lowongan" },
  { href: "/edukasi", label: "Edukasi" },
  { href: "/metodologi", label: "Metodologi" },
  { href: "/sumber", label: "Sumber" },
  { href: "/uji-akurasi", label: "Uji Konsistensi" },
  { href: "/tentang", label: "Tentang" },
] as const;

/**
 * Navigasi yang dikelompokkan untuk Navbar desktop dan mobile.
 */
export const NAV_GROUPS = [
  {
    label: "Pelajari",
    items: [
      { href: "/edukasi", label: "Edukasi" },
      { href: "/metodologi", label: "Metodologi" },
    ],
  },
  {
    label: "Transparansi",
    items: [
      { href: "/sumber", label: "Sumber" },
      { href: "/uji-akurasi", label: "Uji Konsistensi" },
    ],
  },
  {
    label: "Tentang",
    items: [
      { href: "/tentang", label: "Tentang" },
      { href: "/kebijakan-privasi", label: "Kebijakan Privasi" },
      { href: "/syarat-ketentuan", label: "Syarat & Ketentuan" },
      { href: "/disclaimer", label: "Disclaimer" },
    ],
  },
] as const;

/**
 * Link bantuan ditampilkan langsung di Navbar.
 */
export const NAV_HELP = {
  href: "/bantuan",
  label: "Sudah terlanjur? Bantuan",
} as const;

/**
 * Link legal untuk kebutuhan Footer dan komponen lain.
 */
export const NAV_LEGAL = [
  { href: "/kebijakan-privasi", label: "Kebijakan Privasi" },
  { href: "/syarat-ketentuan", label: "Syarat & Ketentuan" },
  { href: "/disclaimer", label: "Disclaimer" },
] as const;

// #########################
// REVISION NAV ARCHITECTURE
