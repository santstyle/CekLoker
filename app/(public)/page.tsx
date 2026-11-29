import type { Metadata } from "next";
import Link from "next/link";

import { AnimasiSection } from "@/components/situs/animasi-section";
import { AnimasiCaraKerja } from "@/components/situs/animasi-cara-kerja";
import { AnimasiRentangRisiko } from "@/components/situs/animasi-rentang-risiko";
import { AnimasiKartuKasus } from "@/components/situs/animasi-kartu-kasus";
import { AnimasiHero } from "@/components/situs/animasi-hero";
import { KartuKasus } from "@/components/situs/kartu-kasus";
import { Container } from "@/components/ui/container";
import gambarKasus01 from "@/public/images/liputan/kasus-01.jpg";
import gambarKasus02 from "@/public/images/liputan/kasus-02.jpg";
import gambarKasus03 from "@/public/images/liputan/kasus-03.jpg";
import gambarKasus04 from "@/public/images/liputan/kasus-04.jpg";
import { AngkaHitung } from "@/components/situs/angka-hitung";
import { Faq } from "@/components/situs/faq";
import { KartuContohLaporan } from "@/components/situs/kartu-contoh-laporan";
import { KubahAurora } from "@/components/situs/kubah-aurora";
import { Reveal } from "@/components/situs/reveal";
import { CONTOH_LAPORAN } from "@/lib/hero-contoh";
import { RULES } from "@/lib/evaluation/rules";
import { BATAS_BAND, KETERANGAN_BAND } from "@/lib/evaluation/score";
import { DATA_UPAH_TERSEDIA } from "@/lib/evaluation/wages";
import { DESKRIPSI_SITUS, metadataHalaman } from "@/lib/situs";

export const metadata: Metadata = metadataHalaman({
  judul: "Cek Risiko Lowongan Kerja Indonesia",
  deskripsi: DESKRIPSI_SITUS,
  jalur: "/",
});

const JUMLAH_ATURAN = RULES.length;

const FAQ = [
  {
    pertanyaan: "Apakah CekLoker bisa memastikan sebuah lowongan itu penipuan?",
    jawaban:
      "Tidak, dan kami tidak pernah mengklaimnya. CekLoker menyajikan rentang risiko berbasis aturan beserta kutipan bukti dan rujukan pasal, agar keputusan akhir tetap di tangan Anda. Vonis hanya bisa keluar dari proses hukum, bukan dari pindaian teks.",
  },
  {
    pertanyaan: "Apakah teks lowongan yang saya tempel disimpan?",
    jawaban:
      "Tidak. Teks iklan diproses saat itu juga dan tidak pernah ditulis ke basis data server kami. Hasil evaluasi disimpan sementara di sessionStorage peramban Anda dan hilang saat tab ditutup.",
  },
  {
    pertanyaan: "Berapa biayanya?",
    jawaban:
      "CekLoker gratis dan kode sumbernya dirilis di bawah lisensi MIT. SDG 8 (pekerjaan layak) adalah alasan inisiatif ini ada, bukan model bisnisnya.",
  },
  {
    pertanyaan: "Dari mana dasar rujukan hukumnya?",
    jawaban:
      "Dari peraturan ketenagakerjaan Indonesia yang berlaku: UU No. 13/2003, Permenaker No. 39/2016, UU No. 27/2022 tentang pelindungan data pribadi, dan UU No. 18/2017 tentang pelindungan pekerja migran. Rinciannya ada di halaman Metodologi.",
  },
  {
    pertanyaan:
      "Sudah terlanjur mengirim berkas atau uang ke pihak yang mencurigakan, apa yang harus dilakukan?",
    jawaban:
      "Hentikan komunikasi, jangan kirim berkas atau uang tambahan, amankan akun Anda, lalu laporkan ke pihak berwenang. Panduan langkah demi langkah ada di halaman Bantuan, termasuk kanal lapor resmi.",
  },
  {
    pertanyaan: "Apakah CekLoker punya fitur lain selain mengecek teks iklan?",
    jawaban:
      "Ya. Anda bisa mengunggah tangkapan layar poster lowongan (teks diekstrak di peramban), menyusun kronologi kasus, dan mengecek akurasi aturan di halaman Uji Akurasi. Semua gratis tanpa akun.",
  },
] as const;

const POLA = RULES.map((aturan) => aturan.judul);

/** Empat liputan nyata; kutipan diambil apa adanya dari sumbernya. */
const KASUS = [
  {
    nomor: "01",
    sumber: "Tribratanews Polda Jabar",
    tanggal: "30 Juni 2026",
    judul:
      "Ungkap Sindikat Penipuan Online, Polda Jabar Imbau Masyarakat Waspada Lowongan Kerja Palsu di Media Sosial",
    ringkas:
      "“…modus penawaran lowongan kerja palsu serta skema tugas berbayar melalui media sosial.” Empat laporan diterima; total kerugian Rp801.794.698 menurut Direktorat Siber, korban terbesar merugi Rp696 juta. Empat tersangka ditangkap 26 Juni 2026.",
    aturan: ["Pungutan biaya kepada pelamar", "Rekrutmen lewat pesan pribadi"],
    tautan:
      "https://tribratanews.jabar.polri.go.id/ungkap-sindikat-penipuan-online-polda-jabar-imbau-masyarakat-waspada-lowongan-kerja-palsu-di-media-sosial/",
    gambar: gambarKasus01,
    alt: "Ilustrasi iklan kerja online dari rumah dengan stempel PENIPUAN",
  },
  {
    nomor: "02",
    sumber: "Liputan6.com",
    tanggal: "7 April 2026",
    judul:
      "Lowongan Kerja Pos Indonesia Palsu Beredar Dalam Berbagai Bentuk, Simak Jalur Resmi Rekrutmennya",
    ringkas:
      "“…mengarahkan korban untuk mengisi data pribadi atau membayar sejumlah biaya.” PT Pos Indonesia (Persero) mencatat namanya dicatut lewat video, postingan, dan tautan akun tidak resmi; rekrutmen resmi hanya diumumkan via kanal perusahaan dan tidak dipungut biaya.",
    aturan: [
      "Pungutan biaya kepada pelamar",
      "Permintaan dokumen sensitif di awal proses",
    ],
    tautan:
      "https://www.liputan6.com/cek-fakta/read/6311354/lowongan-kerja-pos-indonesia-palsu-beredar-dalam-berbagai-bentuk-simak-jalur-resmi-rekrutmennya",
    gambar: gambarKasus02,
    alt: "Ilustrasi surat lowongan PT POS Indonesia dengan stempel PALSU",
  },
  {
    nomor: "03",
    sumber: "CNBC Indonesia",
    tanggal: "7 November 2025",
    judul: "Penipuan Lowongan Kerja di LinkedIn, Pelamar Rugi Rp32 Juta",
    ringkas:
      "Identity Theft Resource Center: “…para pelaku kini menggunakan domain palsu, email hasil peretasan, dan profil rekrutmen tiruan agar tampak resmi.” FTC mencatat kerugian rata-rata sekitar US$2.000 (±Rp32 juta) per korban pada paruh pertama 2025, naik 19% dari tahun sebelumnya.",
    aturan: [
      "Rekrutmen lewat pesan pribadi",
      "Permintaan dokumen sensitif di awal proses",
    ],
    tautan:
      "https://www.cnbcindonesia.com/lifestyle/20251107132730-33-683210/penipuan-lowongan-kerja-di-linkedin-pelamar-rugi-rp32-juta",
    gambar: gambarKasus03,
    alt: "Ilustrasi lowongan kerja di LinkedIn dengan stempel WASPADA PENIPUAN",
  },
  {
    nomor: "04",
    sumber: "detikFinance",
    tanggal: "31 Mei 2025",
    judul: "Waspada! Marak Modus Penipuan Lowongan Admin e-Commerce",
    ringkas:
      "Wawancara via Telegram, lalu diberi akses akun berisi saldo untuk membeli dan mengirim barang; imbalan Rp 49.000 disebut “profit”, lalu diminta menambah dana dan diancam COD ke rumahnya. Glints TapLoker mencatat laporan dugaan lowongan kerja palsu naik hingga 4 kali lipat.",
    aturan: ["Rekrutmen lewat pesan pribadi", "Pungutan biaya kepada pelamar"],
    tautan:
      "https://finance.detik.com/tips-dan-trik/d-7941714/waspada-marak-modus-penipuan-lowongan-admin-e-commerce",
    gambar: gambarKasus04,
    alt: "Ilustrasi iklan admin e-commerce dengan stempel PENIPUAN",
  },
] as const;

/** Pencarian Google News — hasil nyata dari mesin pencari, bukan daftar karangan. */
const CARI_GOOGLE_NEWS =
  "https://news.google.com/search?q=penipuan+lowongan+kerja&hl=id&gl=ID&ceid=ID:id";

const RENTANG = [
  {
    nomor: "01",
    label: "Rendah",
    skor: KETERANGAN_BAND.rendah,
    syarat: KETERANGAN_BAND.syaratSkor,
    status: "Tidak ada indikator bermasalah",
    saran: "Tetap verifikasi kanal resmi perusahaan sebelum mengirim berkas.",
    kartu: "from-blue-50 to-white ring-blue-200/80",
    chip: "bg-blue-600 text-white",
  },
  {
    nomor: "02",
    label: "Perlu dicek",
    skor: KETERANGAN_BAND.perluDicek,
    syarat: KETERANGAN_BAND.syaratSkor,
    status: "Indikator ambigu, perlu konfirmasi",
    saran:
      "Konfirmasi upah, jam kerja, dan identitas perusahaan lewat sumber resmi.",
    kartu: "from-amber-50 to-white ring-amber-200/80",
    chip: "bg-amber-700 text-white",
  },
  {
    nomor: "03",
    label: "Tinggi",
    skor: KETERANGAN_BAND.tinggi,
    syarat: KETERANGAN_BAND.penentu,
    status: "Kombinasi indikator berisiko",
    saran:
      "Jangan kirim berkas apa pun sampai identitas dan legalitasnya terverifikasi.",
    kartu: "from-rose-50 to-white ring-rose-200/80",
    chip: "bg-rose-600 text-white",
  },
] as const;

const PASAL = [
  {
    pasal: "Pasal 38 ayat (1) UU No. 13/2003",
    teks: "Pungutan biaya penempatan kepada tenaga kerja dilarang dalam bentuk apa pun.",
  },
  {
    pasal: "Permenaker No. 39/2016",
    teks: "Penyelenggara pameran kesempatan kerja dilarang memungut biaya dari pencari kerja.",
  },
  {
    pasal: "Pasal 77 ayat (2) UU No. 13/2003",
    teks: "Batas waktu kerja 40 jam seminggu tanpa upah lembur yang sah menjadi indikator pelanggaran.",
  },
  {
    pasal: "UU No. 27/2022 (PDP)",
    teks: "Permintaan dokumen sensitif di awal proses, di luar kebutuhan seleksi yang wajar.",
  },
  {
    pasal: "Upah Minimum (UMP/UMK)",
    teks: DATA_UPAH_TERSEDIA
      ? "Perbandingan kisaran upah terhadap UMP 2026 provinsi tempat kerja."
      : "Perbandingan kisaran upah terhadap upah minimum. Belum aktif, menunggu data resmi.",
  },
] as const;

export default function Beranda() {
  return (
    <div className="relative bg-cream text-ink">
      <AnimasiHero>
        {/* ============ HERO: kanvas terang dengan kubah setengah lingkaran ============ */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#e7ebf5] via-[#edf0f8] to-cream dark:from-ink-deep dark:via-[#0b1120] dark:to-cream">
          <Container
            ukuran="penuh"
            className="relative pt-14 text-center sm:pt-20"
          >
            <p
              data-hero="eyebrow"
              className="ring-0.5 mx-auto inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-4 font-mono text-[0.6rem] font-medium tracking-[0.2em] text-ink uppercase ring-ink/10 backdrop-blur-sm"
            >
              Alat pra-lamaran · Ketenagakerjaan Indonesia
            </p>
            <h1
              data-hero="title"
              className="mx-auto mt-6 max-w-5xl font-display text-[clamp(2.75rem,7.4vw,5.5rem)] leading-[1.0] font-extrabold tracking-tight text-balance text-ink"
            >
              Kerja yang layak dimulai dari iklan yang{" "}
              <span className="teks-gradasi">jujur.</span>
            </h1>
            <p
              data-hero="description"
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-xl"
            >
              Tempel iklan lowongan Anda. CekLoker memindainya dengan{" "}
              {JUMLAH_ATURAN} aturan baku ketenagakerjaan Indonesia, lalu
              menjawab dengan bukti dan rujukan pasal.
            </p>
            <div
              data-hero="actions"
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
            >
              <Link
                href="/cek"
                className="inline-flex min-h-14 items-center rounded-full bg-ink px-9 text-base font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1e293b]"
              >
                Cek lowongan sekarang
              </Link>
              <Link
                href="/metodologi"
                className="inline-flex min-h-14 items-center rounded-full bg-white/60 px-8 text-base font-semibold text-slate-700 ring-1 ring-ink/15 backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-ink"
              >
                Lihat metodologi
              </Link>
            </div>
            <p
              data-hero="stat"
              className="mt-6 font-mono text-[0.62rem] tracking-[0.2em] text-muted uppercase"
            >
              <AngkaHitung angka={JUMLAH_ATURAN} /> aturan baku&ensp;·&ensp;0
              akun&ensp;·&ensp;0 teks disimpan
            </p>
          </Container>

          <KubahAurora />

          {/* Kartu laporan ilustrasi, mengambang di atas puncak kubah */}
          <div className="relative z-10 -mt-[calc(clamp(14rem,32vw,34rem)_-_8rem)] pb-16 sm:pb-20">
            <ul
              aria-label="Contoh laporan risiko dari iklan contoh"
              className="flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-4 pb-4 lg:mx-auto lg:grid lg:max-w-6xl lg:grid-cols-3 lg:items-start lg:gap-5 lg:overflow-visible lg:px-6 lg:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              {CONTOH_LAPORAN.map((contoh, indeks) => (
                <KartuContohLaporan
                  key={contoh.id}
                  contoh={contoh}
                  indeks={indeks}
                />
              ))}
            </ul>
            <p className="mt-2 text-center font-mono text-[0.56rem] tracking-[0.16em] text-slate-600 uppercase lg:hidden">
              Geser untuk melihat contoh lain
            </p>
            <p className="mx-auto mt-4 max-w-xl px-6 text-center text-[0.68rem] leading-relaxed text-slate-600">
              Ilustrasi dengan iklan contoh, bukan data pengguna. CekLoker tidak
              pernah memberi vonis.
            </p>
          </div>
        </section>
      </AnimasiHero>

      {/* ============ Strip marquee pola ============ */}
      <div
        aria-label="Contoh pola yang dikenali mesin CekLoker"
        className="overflow-hidden bg-gradient-to-r from-blue-800 via-blue-600 to-sky-400 py-2.5"
      >
        <div className="animate-marquee flex w-max items-center whitespace-nowrap">
          {[...POLA, ...POLA].map((pola, i) => (
            <span
              key={i}
              aria-hidden={i >= POLA.length}
              className="flex items-center font-mono text-[0.68rem] font-medium tracking-[0.18em] text-white uppercase"
            >
              <span className="px-5">{pola}</span>
              <span aria-hidden="true" className="text-white/60">
                ●
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* ============ Kasus lapangan: liputan nyata ============ */}
      <section className="py-16 sm:py-24">
        <Container ukuran="penuh">
          <Reveal varian="kiri">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-[0.65rem] font-semibold tracking-[0.22em] text-aksen uppercase">
                  Dari lapangan
                </p>
                <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-extrabold tracking-tight text-ink">
                  Iklannya beda-beda.{" "}
                  <span className="teks-gradasi">Polanya persis sama.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Empat liputan nyata — kutipan diambil apa adanya dari artikel
                aslinya. Gambar pada kartu hanyalah ilustrasi, bukan foto
                liputan. CekLoker tidak pernah menilai kasus-kasus ini.
              </p>
            </div>
          </Reveal>

          <AnimasiKartuKasus>
            <div
              role="list"
              aria-label="Liputan kasus penipuan lowongan kerja"
              className="mt-12 grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4"
            >
              {KASUS.map((kasus) => (
                <div key={kasus.nomor} role="listitem" className="h-full">
                  <KartuKasus kasus={kasus} />
                </div>
              ))}
            </div>
          </AnimasiKartuKasus>

          <Reveal delay={360}>
            <div className="mt-10 flex flex-col items-center gap-2.5">
              <a
                href={CARI_GOOGLE_NEWS}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-aksen/30 bg-blue-50 px-7 text-sm font-semibold text-aksen-pekat transition-colors hover:border-aksen/50 hover:bg-blue-100"
              >
                Lihat lebih banyak liputan
                <span aria-hidden="true">↗</span>
              </a>
              <p className="font-mono text-[0.58rem] tracking-[0.18em] text-muted uppercase">
                Membuka Google News · pencarian “penipuan lowongan kerja”
              </p>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/cek"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1e293b]"
              >
                Cek iklan seperti ini
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/edukasi"
                className="inline-flex min-h-12 items-center rounded-full bg-white px-7 text-sm font-semibold text-slate-700 ring-1 ring-ink/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream"
              >
                Baca 10 pola lengkapnya
              </Link>
            </div>
            <p className="mx-auto mt-5 max-w-xl text-center text-xs leading-relaxed text-muted">
              Judul dan kutipan di kartu diambil apa adanya dari sumber yang
              disebutkan. Pemetaan aturan di atas bersifat kurasi editorial,
              bukan hasil pemindaian mesin atas kasus-kasus ini — keputusan
              akhir selalu di tangan Anda.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ============ Rentang risiko: kartu gradasi lembut ============ */}
      <section className="py-16 sm:py-24">
        <Container ukuran="penuh">
          <AnimasiRentangRisiko>
            <div data-rentang-heading>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="font-mono text-[0.65rem] font-semibold tracking-[0.22em] text-aksen uppercase">
                    Bukan vonis
                  </p>
                  <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-extrabold tracking-tight text-ink">
                    Bukan angka hitam putih.{" "}
                    <span className="teks-gradasi">Rentang risiko</span>, dengan
                    buktinya di meja Anda.
                  </h2>
                </div>

                <p className="max-w-[16rem] font-mono text-[0.6rem] leading-relaxed tracking-[0.16em] text-muted uppercase">
                  Spektrum skor 0 – 100 · tiga rentang
                </p>
              </div>
            </div>

            <div
              aria-hidden="true"
              data-rentang-spectrum
              className="spektrum mt-10 h-2.5 w-full rounded-full bg-[linear-gradient(90deg,#2563eb_0%,#2563eb_15%,#f59e0b_15%,#f59e0b_45%,#e11d48_45%,#e11d48_100%)]"
            />

            <div
              aria-hidden="true"
              data-rentang-labels
              className="mt-2 flex justify-between font-mono text-[0.6rem] tracking-[0.16em] text-muted uppercase"
            >
              <span className="w-[15%] text-center">
                {`0–${BATAS_BAND.perluDicek - 1}`}
              </span>
              <span className="w-[30%] text-center">
                {`${BATAS_BAND.perluDicek}–${BATAS_BAND.tinggi - 1}`}
              </span>
              <span className="w-[55%] text-center">
                {`${BATAS_BAND.tinggi}–100`}
              </span>
            </div>

            <p
              data-rentang-note
              className="mt-3 text-xs leading-relaxed text-slate-600"
            >
              {KETERANGAN_BAND.catatan}
            </p>

            <div role="list" className="mt-8 grid gap-5 md:grid-cols-3">
              {RENTANG.map((band) => (
                <article
                  key={band.label}
                  data-rentang-card
                  role="listitem"
                  className={`group flex flex-col rounded-3xl bg-gradient-to-b p-6 ring-1 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgb(15_23_42/0.25)] sm:p-7 ${band.kartu}`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      data-rentang-detail
                      className={`inline-flex rounded-full px-4 py-1.5 font-mono text-[0.65rem] font-semibold tracking-[0.18em] uppercase ${band.chip}`}
                    >
                      {band.label}
                    </span>

                    <span
                      data-rentang-detail
                      aria-hidden="true"
                      className="font-display text-5xl leading-none font-extrabold text-ink/10 transition-colors duration-300 group-hover:text-ink/20"
                    >
                      {band.nomor}
                    </span>
                  </div>

                  <p
                    data-rentang-detail
                    className="mt-5 font-mono text-[0.6rem] tracking-[0.18em] text-muted uppercase"
                  >
                    {band.skor}
                    <span className="mt-1 block tracking-normal normal-case">
                      {band.syarat}
                    </span>
                  </p>

                  <h3
                    data-rentang-detail
                    className="mt-2 font-display text-xl font-extrabold text-ink sm:text-2xl"
                  >
                    {band.status}
                  </h3>

                  <p
                    data-rentang-detail
                    className="mt-3 text-sm leading-relaxed text-slate-600"
                  >
                    {band.saran}
                  </p>
                </article>
              ))}
            </div>
          </AnimasiRentangRisiko>
        </Container>
      </section>

      {/* ============ Cara kerja: tiga kartu gradasi ============ */}
      <section className="border-y border-line bg-paper py-16 sm:py-24">
        <Container ukuran="penuh">
          <AnimasiCaraKerja>
            <div data-cara-heading>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="font-mono text-[0.65rem] font-semibold tracking-[0.22em] text-aksen uppercase">
                    Cara kerja
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-extrabold tracking-tight text-ink">
                    Tempel iklannya.{" "}
                    <span className="teks-gradasi">Buktinya kembali.</span>
                  </h2>
                </div>

                <Link
                  href="/cek"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1e293b]"
                >
                  Coba sekarang
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div role="list" className="mt-12 grid gap-5 md:grid-cols-3">
              {[
                {
                  nomor: "01",
                  tag: "Masukan",
                  judul: "Tempel teks atau unggah poster",
                  teks: "Salin iklan lowongan dari mana pun Anda menemukannya, lalu tempel teks atau unggah poster iklannya di halaman Cek.",
                },
                {
                  nomor: "02",
                  tag: "Proses",
                  judul: "Mesin membaca",
                  teks: `${JUMLAH_ATURAN} aturan baku ketenagakerjaan memindai pola: pungutan biaya, kontak pribadi, jam kerja melebihi batas, dan lainnya.`,
                },
                {
                  nomor: "03",
                  tag: "Keluaran",
                  judul: "Anda terima jawabannya",
                  teks: "Kutipan asli dari iklan, pasal yang dilanggar, dan rentang risiko. Keputusan akhir tetap di tangan Anda.",
                },
              ].map((langkah) => (
                <article
                  key={langkah.nomor}
                  data-cara-card
                  role="listitem"
                  className="group flex flex-col rounded-3xl bg-white p-7 shadow-[0_1px_2px_rgb(15_23_42/0.04),0_16px_40px_-20px_rgb(15_23_42/0.18)] ring-1 ring-line transition-all duration-300 hover:-translate-y-1.5"
                >
                  <span
                    data-cara-detail
                    aria-hidden="true"
                    className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-700 font-mono text-sm font-semibold text-white shadow-lg"
                  >
                    {langkah.nomor}
                  </span>

                  <h3
                    data-cara-detail
                    className="mt-5 font-display text-2xl font-extrabold text-ink"
                  >
                    {langkah.judul}
                  </h3>

                  <p
                    data-cara-detail
                    className="mt-2 text-sm leading-relaxed text-muted"
                  >
                    {langkah.teks}
                  </p>

                  <p
                    data-cara-detail
                    className="teks-gradasi mt-auto pt-6 font-mono text-[0.62rem] font-semibold tracking-[0.24em] uppercase"
                  >
                    {langkah.tag}
                  </p>
                </article>
              ))}
            </div>

            <p
              data-cara-footer
              className="mt-10 text-center font-mono text-[0.62rem] tracking-[0.2em] text-muted uppercase"
            >
              Tanpa akun&ensp;·&ensp;Poster diproses di
              peramban&ensp;·&ensp;Tanpa penyimpanan teks
            </p>
          </AnimasiCaraKerja>
        </Container>
      </section>

      {/* ============ Dasar hukum: register pasal ============ */}
      <section className="py-16 sm:py-24">
        <Container ukuran="penuh">
          <AnimasiSection>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p
                  data-gsap="eyebrow"
                  className="font-mono text-[0.65rem] font-semibold tracking-[0.22em] text-aksen uppercase"
                >
                  Dasar hukum
                </p>

                <h2
                  data-gsap="heading"
                  className="mt-4 font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] font-extrabold tracking-tight text-ink"
                >
                  Setiap temuan,{" "}
                  <span className="teks-gradasi">pasalnya ikut.</span>
                </h2>

                <p
                  data-gsap="content"
                  className="mt-5 max-w-md text-base leading-relaxed text-muted"
                >
                  Tidak ada aturan karangan. Setiap indikator terhubung ke
                  peraturan ketenagakerjaan Indonesia yang berlaku, dan Anda
                  bisa membacanya sendiri. Hasilnya juga bisa Anda uji sendiri
                  di halaman{" "}
                  <Link
                    href="/uji-akurasi"
                    className="font-semibold text-aksen underline-offset-4 hover:underline"
                  >
                    Uji Akurasi
                  </Link>
                  .
                </p>

                <Link
                  data-gsap="action"
                  href="/metodologi"
                  className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-ink ring-1 ring-ink/15 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  Katalog {JUMLAH_ATURAN} aturan
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

              <div className="lg:col-span-8">
                <ol className="divide-y divide-slate-100 overflow-hidden rounded-3xl bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04),0_16px_40px_-20px_rgb(15_23_42/0.18)] ring-1 ring-line">
                  {PASAL.map((item) => (
                    <li
                      key={item.pasal}
                      data-gsap="item"
                      className="grid gap-2 p-6 transition-colors hover:bg-slate-50 sm:grid-cols-12 sm:gap-6"
                    >
                      <span className="font-mono text-[0.72rem] leading-snug font-semibold text-aksen sm:col-span-4">
                        {item.pasal}
                      </span>

                      <span className="text-sm leading-relaxed text-slate-600 sm:col-span-8">
                        {item.teks}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </AnimasiSection>
        </Container>
      </section>

      {/* ============ FAQ ============ */}
      <section className="border-t border-line bg-paper py-16 sm:py-24">
        <Container ukuran="penuh">
          <AnimasiSection>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p
                  data-gsap="eyebrow"
                  className="font-mono text-[0.65rem] font-semibold tracking-[0.22em] text-aksen uppercase"
                >
                  FAQ
                </p>

                <h2
                  data-gsap="heading"
                  className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.02] font-extrabold tracking-tight text-ink"
                >
                  Pertanyaan yang <span className="teks-gradasi">sering</span>{" "}
                  diajukan.
                </h2>
              </div>

              <div data-gsap="content" className="lg:col-span-8">
                <Faq butir={FAQ} />
              </div>
            </div>
          </AnimasiSection>
        </Container>
      </section>

      {/* ============ CTA penutup: panel gradasi senja ============ */}
      <section className="gradien-samudra relative overflow-hidden py-20 text-white sm:py-28">
        <Container
          ukuran="penuh"
          className="relative flex flex-col items-center text-center"
        >
          <AnimasiSection>
            <p
              data-gsap="eyebrow"
              className="font-mono text-[0.62rem] font-semibold tracking-[0.26em] text-blue-200/90 uppercase"
            >
              Cek dulu, baru lamar
            </p>

            <h2
              data-gsap="heading"
              className="mt-5 font-display text-[clamp(3rem,8.5vw,6rem)] leading-[1.0] font-extrabold tracking-tight text-balance"
            >
              Baca iklannya.
              <br />
              <span className="teks-gradasi-terang">Baru lamar.</span>
            </h2>

            <p
              data-gsap="content"
              className="mx-auto mt-6 max-w-md text-base leading-relaxed text-blue-100/90"
            >
              Gratis, tanpa daftar akun. Teks iklan Anda tidak pernah disimpan
              di server kami.
            </p>

            <Link
              data-gsap="action"
              href="/cek"
              className="mt-10 inline-flex min-h-14 items-center rounded-full bg-white px-10 text-lg font-semibold text-ink shadow-[0_10px_40px_-10px_rgb(255_255_255/0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Cek lowongan sekarang
            </Link>
          </AnimasiSection>
        </Container>
      </section>
    </div>
  );
}
