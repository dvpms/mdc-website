import Link from "next/link";
import Image from "next/image";
import {
  DISCIPLESHIP_STAGES,
  SATELLITES,
  SECRETARIAT_INFO,
  WHATS_ON_SLIDES,
} from "@/lib/data/mdc-data";
import { WhatsOnCarousel } from "@/components/home/WhatsOnCarousel";
import {
  FadeInView,
  HeroItem,
  HeroPhotoMotion,
  HeroStagger,
  StaggerCard,
  StaggerGrid,
} from "@/components/ui/MotionPrimitives";
import {
  GsapDiscipleshipStory,
  GsapHeroParallax,
} from "@/components/ui/GsapStorytelling";

export default function HomePage() {
  return (
    <div className="bg-white text-[#0A0A0A]">
      {/* Section 1: Hero D1 - Pure Widescreen Cinema Poster */}
      <GsapHeroParallax>
        <section className="dark-surface relative overflow-hidden bg-[#0A0A0A] text-white">
          <div className="relative mx-auto w-full max-w-[1440px]">
            {/* Upper Congregation Photo with GSAP parallax + Framer Motion settle */}
            <div className="relative h-[260px] w-full overflow-hidden sm:h-[460px] lg:h-[680px]">
              <div data-gsap-hero-media className="relative h-full w-full">
                <HeroPhotoMotion className="relative h-full w-full">
                  <Image
                    src="/images/mdc/hero-mdc-family.jpg"
                    alt="Jemaat Keluarga MDC Jakarta beribadah bersama"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-top"
                  />
                </HeroPhotoMotion>
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(10, 10, 10, 0) 0%, rgba(10, 10, 10, 0) 62%, rgba(10, 10, 10, 0.82) 86%, rgb(10, 10, 10) 100%)",
                }}
              />
            </div>

            {/* Centered Lower Stage with Orchestrated Stagger + GSAP Parallax */}
            <div data-gsap-hero-copy>
              <HeroStagger className="relative z-10 -mt-[44px] flex flex-col items-center px-5 pb-10 text-center sm:-mt-[72px] sm:px-8 sm:pb-12 lg:-mt-[84px] lg:px-16 lg:pb-[46px]">
            <HeroItem>
              <p className="font-serif text-[15px] leading-[1.3] italic text-[#D9D9D9] sm:text-[20px] lg:text-[24px]">
                Selamat datang di Keluarga MDC Jakarta
              </p>
            </HeroItem>
            <HeroItem>
              <h1 className="mt-2.5 max-w-[1160px] font-serif text-[30px] leading-[1.12] font-bold text-white sm:text-[44px] lg:mt-3 lg:text-[58px]">
                Anda bukan orang asing di sini.
              </h1>
            </HeroItem>
            <HeroItem>
              <p className="mt-2.5 max-w-[600px] text-[13px] leading-[1.5] text-[#A3A3A3] sm:text-[15px] lg:mt-3 lg:text-[17px]">
                Bertumbuh bersama dalam kasih Kristus sebagai satu keluarga
                rohani
              </p>
            </HeroItem>

            <HeroItem className="w-full">
              <div className="mx-auto mt-4 flex w-full max-w-[350px] flex-col items-center justify-center gap-[10px] sm:mt-6 sm:max-w-none sm:flex-row sm:gap-[16px]">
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
            </HeroItem>
              </HeroStagger>
            </div>
          </div>
        </section>
      </GsapHeroParallax>

      {/* Section 2: Jadwal Ibadah Minggu (Satu Keluarga, Tiga Lokasi) */}
      <section className="bg-white py-12 sm:py-16 lg:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <FadeInView className="max-w-[760px]">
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
          </FadeInView>

          <StaggerGrid className="mt-9 grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-3">
            {SATELLITES.map((sat) => (
              <StaggerCard key={sat.slug} className="h-full" hoverLift>
                <article className="card-hover-light shadow-bridge flex h-full flex-col overflow-hidden rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white pb-6">
                  <div className="media-zoom-wrap relative h-[210px] w-full shrink-0 bg-[#141414]">
                    <Image
                      src={sat.image}
                      alt={`${sat.name} - ${sat.venue}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="media-zoom-img object-cover"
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
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Section 3: What's On Cinematic Carousel */}
      <WhatsOnCarousel slides={WHATS_ON_SLIDES} />

      {/* Section 4: Jalur Pemuridan Preview */}
      <section className="bg-white py-14 sm:py-[72px]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <FadeInView>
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
          </FadeInView>

          <div className="mt-8">
            <GsapDiscipleshipStory
              steps={DISCIPLESHIP_STAGES.map((s) => s.step)}
            >
              <div className="grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-3">
                {DISCIPLESHIP_STAGES.map((stage) => (
                  <div
                    key={stage.step}
                    data-gsap-story-card
                    className="h-full"
                  >
                    <article className="card-hover-light flex h-full flex-col gap-[12px] rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white p-[28px]">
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
                  </div>
                ))}
              </div>
            </GsapDiscipleshipStory>
          </div>
        </div>
      </section>

      {/* Section 5: Quick Action Strip */}
      <section className="border-y-[1.5px] border-[#DCDCDC] bg-[#F6F6F6] py-10 sm:py-[48px]">
        <FadeInView>
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-16">
            <div>
              <h2 className="font-serif text-[24px] leading-[1.35] font-bold text-[#0A0A0A] sm:text-[28px]">
                Butuh Dukungan Doa atau Ingin Memberi Persembahan?
              </h2>
              <p className="mt-1.5 text-[16px] leading-[1.5] text-[#404040]">
                Tim Pastoral siap mendoakan Anda, atau salurkan persembahan
                melalui QRIS & rekening resmi BCA.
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
        </FadeInView>
      </section>
    </div>
  );
}
