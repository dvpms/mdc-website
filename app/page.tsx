import Link from "next/link";
import Image from "next/image";
import {
  DISCIPLESHIP_STAGES,
  FEATURED_NATAL_EVENT,
  SATELLITES,
  SECRETARIAT_INFO,
} from "@/lib/data/mdc-data";

export default function HomePage() {
  return (
    <div className="bg-white text-[#0A0A0A]">
      {/* Section 1: Hero D1 - Pure Widescreen Cinema Poster */}
      <section className="dark-surface relative overflow-hidden bg-[#0A0A0A] text-white">
        <div className="relative mx-auto w-full max-w-[1440px]">
          {/* Upper Congregation Photo with exact Figma melt at lower carpet */}
          <div className="relative h-[260px] w-full sm:h-[460px] lg:h-[680px]">
            <Image
              src="/images/mdc/hero-mdc-family.jpg"
              alt="Jemaat Keluarga MDC Jakarta beribadah bersama"
              fill
              priority
              sizes="100vw"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(10, 10, 10, 0) 0%, rgba(10, 10, 10, 0) 62%, rgba(10, 10, 10, 0.82) 86%, rgb(10, 10, 10) 100%)",
              }}
            />
          </div>

          {/* Centered Lower Stage */}
          <div className="relative z-10 -mt-[44px] flex flex-col items-center px-5 pb-10 text-center sm:-mt-[72px] sm:px-8 sm:pb-12 lg:-mt-[84px] lg:px-16 lg:pb-[46px]">
            <p className="font-serif text-[15px] leading-[1.3] italic text-[#D9D9D9] sm:text-[20px] lg:text-[24px]">
              Selamat datang di Keluarga MDC Jakarta
            </p>
            <h1 className="mt-2.5 max-w-[1160px] font-serif text-[30px] leading-[1.12] font-bold text-white sm:text-[44px] lg:mt-3 lg:text-[58px]">
              Anda bukan orang asing di sini.
            </h1>
            <p className="mt-2.5 max-w-[600px] text-[13px] leading-[1.5] text-[#A3A3A3] sm:text-[15px] lg:mt-3 lg:text-[17px]">
              Bertumbuh bersama dalam kasih Kristus sebagai satu keluarga rohani
            </p>

            <div className="mt-4 flex w-full max-w-[350px] flex-col items-center justify-center gap-[10px] sm:mt-6 sm:max-w-none sm:flex-row sm:gap-[16px]">
              <Link
                href="/lokasi"
                className="btn-press inline-flex h-[48px] w-full items-center justify-center rounded-[8px] bg-white px-[26px] text-[15px] leading-none font-bold text-[#0A0A0A] hover:bg-[#E5E5E5] sm:h-[45px] sm:w-auto"
              >
                Jadwal Ibadah Minggu
              </Link>
              <a
                href={SECRETARIAT_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex h-[48px] w-full items-center justify-center rounded-[8px] border-[1.5px] border-[#404040] bg-[#141414] px-[26px] text-[15px] leading-none font-bold text-white hover:border-white sm:w-auto"
              >
                Tonton Ibadah Online
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Jadwal Ibadah Minggu (Satu Keluarga, Tiga Lokasi) */}
      <section className="bg-white py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="max-w-[760px]">
            <span className="inline-block rounded-[6px] bg-[#0A0A0A] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
              IBADAH MINGGU
            </span>
            <h2 className="mt-2 font-serif text-[28px] leading-[1.2] font-bold text-[#0A0A0A] sm:text-[36px]">
              Satu Keluarga, Tiga Lokasi
            </h2>
            <p className="mt-2 text-[16px] leading-[1.5] text-[#404040] sm:text-[18px]">
              Pilih lokasi satelit terdekat untuk beribadah bersama keluarga Anda
              setiap hari Minggu.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-3">
            {SATELLITES.map((sat) => (
              <article
                key={sat.slug}
                className="shadow-bridge flex h-full flex-col overflow-hidden rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white pb-6"
              >
                <div className="relative h-[210px] w-full shrink-0 bg-[#141414]">
                  <Image
                    src={sat.image}
                    alt={`${sat.name} - ${sat.venue}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-[12px] px-6 pt-4">
                  <h3 className="font-serif text-[24px] leading-[1.25] font-bold text-[#0A0A0A]">
                    {sat.name}
                  </h3>
                  <p className="text-[16px] leading-[1.5] font-bold text-[#0A0A0A]">
                    {sat.homeTimeLine}
                  </p>
                  <div className="flex-1 text-[15px] leading-[1.5] text-[#404040]">
                    {sat.addressCardLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-[8px]">
                    {sat.serviceTags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block rounded-[6px] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-[12px] pt-[6px]">
                    <Link
                      href={`/lokasi/${sat.slug}`}
                      className="btn-press inline-flex h-[45px] items-center justify-center rounded-[8px] bg-[#0A0A0A] px-[26px] text-[15px] leading-none font-bold text-white hover:bg-[#262626]"
                    >
                      Detail Satelit
                    </Link>
                    <a
                      href={sat.mapsExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex h-[45px] items-center justify-center rounded-[8px] border-[1.5px] border-[#0A0A0A] bg-white px-[26px] text-[15px] leading-none font-bold text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
                    >
                      Petunjuk Arah
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: What's On Cinematic */}
      <section className="dark-surface bg-[#0A0A0A] py-14 text-white sm:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                WHAT&apos;S ON
              </span>
              <h2 className="mt-2 font-serif text-[28px] leading-[1.2] font-bold text-white sm:text-[36px]">
                Acara & Kehidupan Gereja
              </h2>
            </div>
            <Link
              href="/acara"
              className="btn-press inline-flex h-[46px] shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] px-[24px] text-[15px] leading-none font-bold text-white hover:border-white"
            >
              Lihat Semua Acara
            </Link>
          </div>

          <article className="mt-8 rounded-[14px] border-[1.5px] border-[#2A2A2A] bg-[#141414] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09)] lg:p-[28px]">
            <div className="flex flex-col items-center gap-7 lg:flex-row lg:gap-[36px]">
              <div className="relative h-[220px] w-full shrink-0 overflow-hidden rounded-[10px] border border-[#2A2A2A] sm:h-[260px] lg:w-[460px]">
                <Image
                  src={FEATURED_NATAL_EVENT.image}
                  alt={FEATURED_NATAL_EVENT.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col items-start gap-[14px]">
                <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                  {FEATURED_NATAL_EVENT.badge}
                </span>
                <h3 className="font-serif text-[24px] leading-[1.25] font-bold text-white sm:text-[30px]">
                  {FEATURED_NATAL_EVENT.title}
                </h3>
                <div className="text-[16px] leading-[1.5] text-[#B3B3B3]">
                  <p>Jadwal Perayaan Natal di 3 Satelit:</p>
                  {FEATURED_NATAL_EVENT.sessions.map((s) => (
                    <p key={s.slug}>- {s.line}</p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-[12px] pt-1">
                  <Link
                    href="/acara"
                    className="btn-press inline-flex h-[43px] items-center justify-center rounded-[8px] bg-white px-[24px] text-[15px] leading-none font-bold text-[#0A0A0A] hover:bg-[#E5E5E5]"
                  >
                    Info Lengkap Acara
                  </Link>
                  <a
                    href={SECRETARIAT_INFO.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex h-[43px] items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] px-[24px] text-[15px] leading-none font-bold text-white hover:border-white"
                  >
                    Ibadah Online YouTube
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Section 4: Jalur Pemuridan Preview */}
      <section className="bg-white py-14 sm:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-block rounded-[6px] bg-[#0A0A0A] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                JALUR PEMURIDAN
              </span>
              <h2 className="mt-2 font-serif text-[28px] leading-[1.3] font-bold text-[#0A0A0A] sm:text-[36px]">
                Perjalanan Rohani Menjadi Serupa Kristus
              </h2>
            </div>
            <Link
              href="/pemuridan"
              className="btn-press inline-flex h-[43px] shrink-0 items-center justify-center rounded-[8px] bg-[#0A0A0A] px-[24px] text-[15px] leading-none font-bold text-white hover:bg-[#262626]"
            >
              Daftar Kelas Pemuridan
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-3">
            {DISCIPLESHIP_STAGES.map((stage) => (
              <article
                key={stage.step}
                className="flex h-full flex-col gap-[12px] rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white p-[28px]"
              >
                <div>
                  <span className="inline-block rounded-[6px] bg-[#0A0A0A] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                    {stage.step}
                  </span>
                </div>
                <h3 className="font-serif text-[20px] leading-[1.3] font-semibold text-[#0A0A0A]">
                  {stage.title}
                </h3>
                <p className="text-[15px] leading-[1.5] text-[#404040]">
                  {stage.previewDescription}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Quick Action Strip */}
      <section className="border-y-[1.5px] border-[#DCDCDC] bg-[#F6F6F6] py-10 sm:py-[48px]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-16">
          <div>
            <h2 className="font-serif text-[24px] leading-[1.35] font-bold text-[#0A0A0A] sm:text-[28px]">
              Butuh Dukungan Doa atau Ingin Memberi Persembahan?
            </h2>
            <p className="mt-1.5 text-[16px] leading-[1.5] text-[#404040]">
              Tim Pastoral siap mendoakan Anda, atau salurkan persembahan melalui
              QRIS & rekening resmi BCA.
            </p>
          </div>
          <div className="flex flex-wrap gap-[16px]">
            <Link
              href="/formulir?tab=doa"
              className="btn-press inline-flex h-[46px] items-center justify-center rounded-[8px] bg-[#0A0A0A] px-[24px] text-[15px] leading-none font-bold text-white hover:bg-[#262626]"
            >
              Kirim Permohonan Doa
            </Link>
            <Link
              href="/persembahan"
              className="btn-press inline-flex h-[46px] items-center justify-center rounded-[8px] border-[1.5px] border-[#0A0A0A] bg-white px-[24px] text-[15px] leading-none font-bold text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
            >
              Persembahan & QRIS
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
