import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="bg-white py-24 text-[#0A0A0A] sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <span className="inline-block rounded-md bg-[#0A0A0A] px-3 py-1 text-xs font-bold text-white uppercase">
          404
        </span>
        <h1 className="mt-4 font-serif text-3xl font-bold text-[#0A0A0A] sm:text-5xl">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#404040]">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
          Silakan kembali ke Beranda atau lihat Jadwal Ibadah Minggu kami.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="btn-press inline-flex h-11 items-center justify-center rounded-lg bg-[#0A0A0A] px-6 text-sm font-bold text-white hover:bg-[#262626]"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/lokasi"
            className="btn-press inline-flex h-11 items-center justify-center rounded-lg border-2 border-[#0A0A0A] bg-white px-6 text-sm font-bold text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
          >
            Lokasi & Jadwal Ibadah
          </Link>
        </div>
      </div>
    </section>
  );
}
