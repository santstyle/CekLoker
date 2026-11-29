import Image, { type StaticImageData } from "next/image";

type Kasus = {
  nomor: string;
  sumber: string;
  tanggal: string;
  judul: string;
  ringkas: string;
  aturan: readonly string[];
  tautan: string;
  gambar: StaticImageData;
  alt: string;
};

export function KartuKasus({ kasus }: { kasus: Kasus }) {
  return (
    <article
      data-kasus-card
      className="group relative flex h-full flex-col overflow-visible rounded-3xl bg-white shadow-[0_1px_2px_rgb(15_23_42/0.04),0_16px_40px_-20px_rgb(15_23_42/0.18)] ring-1 ring-line transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgb(15_23_42/0.22)]"
    >
      {/* Gambar utama */}
      <div className="relative aspect-[16/10] overflow-visible rounded-t-3xl bg-slate-100">
        {/* Wrapper khusus gambar agar tetap terpotong */}
        <div className="absolute inset-0 overflow-hidden rounded-t-3xl">
          <Image
            src={kasus.gambar}
            alt={kasus.alt}
            fill
            quality={85}
            sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
            data-kasus-image
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>

        <span className="absolute bottom-3 left-3 z-10 rounded-full bg-ink/75 px-3 py-1 font-mono text-[0.58rem] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-sm">
          Ilustrasi
        </span>

        {/* Menu informasi */}
        <details className="absolute top-3 right-3 z-30">
          <summary
            aria-label={`Informasi tambahan kasus ${kasus.nomor}`}
            className="flex size-9 cursor-pointer list-none items-center justify-center rounded-full border border-white/30 bg-ink/70 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-ink [&::-webkit-details-marker]:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-5"
            >
              <circle cx="5" cy="12" r="1.7" />
              <circle cx="12" cy="12" r="1.7" />
              <circle cx="19" cy="12" r="1.7" />
            </svg>
          </summary>

          <div className="absolute top-11 right-0 z-30 w-64 rounded-2xl border border-line bg-white p-4 text-left shadow-xl">
            <p className="font-mono text-[0.58rem] font-semibold tracking-[0.16em] text-muted uppercase">
              Pola yang berkaitan
            </p>

            <ul className="mt-3 space-y-2">
              {kasus.aturan.map((aturan) => (
                <li
                  key={aturan}
                  className="flex items-start gap-2 text-xs leading-relaxed text-slate-600"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-blue-500"
                  />
                  {aturan}
                </li>
              ))}
            </ul>

            <div className="mt-3 border-t border-slate-100 pt-3">
              <a
                href={kasus.tautan}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-aksen hover:underline"
              >
                Buka sumber asli ↗
              </a>
            </div>
          </div>
        </details>
      </div>

      {/* Informasi ringkas */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate font-mono text-[0.58rem] font-semibold tracking-[0.12em] text-muted uppercase">
            {kasus.nomor} · {kasus.sumber}
          </span>

          <span className="shrink-0 font-mono text-[0.55rem] tracking-wide text-muted">
            {kasus.tanggal}
          </span>
        </div>

        <h3 className="mt-4 line-clamp-3 text-base leading-snug font-extrabold text-ink sm:text-lg">
          {kasus.judul}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {kasus.ringkas}
        </p>

        <div className="mt-auto border-t border-slate-100 pt-4">
          <a
            href={kasus.tautan}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-2 text-xs font-semibold text-aksen transition-colors hover:text-blue-800"
          >
            Baca liputan asli
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}
