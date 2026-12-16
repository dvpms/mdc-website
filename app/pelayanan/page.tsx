import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  FadeInView,
  HeroItem,
  HeroStagger,
  StaggerCard,
  StaggerGrid,
} from "@/components/ui/MotionPrimitives";
import { MINISTRIES } from "@/lib/data/mdc-data";

export const metadata: Metadata = {
  title: "Pelayanan & KESAN",
  description:
    "6 Bidang Pelayanan MDC Jakarta (Starkidz, MDC Youth, Sahabat Setia, VMM, SHINE, RING) serta Kelompok Saling Membangun (KESAN).",
};

export default function PelayananPage() {
  return (
    <div className="bg-white text-[#0A0A0A]">
      {/* Dark Header Band */}
      <section className="dark-surface bg-[#0A0A0A] py-14 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <HeroStagger>
            <HeroItem>
              <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                MINISTRIES & SMALL GROUP
              </span>
            </HeroItem>
            <HeroItem>
              <h1 className="mt-3.5 font-serif text-3xl leading-[1.15] font-bold text-white sm:text-[44px]">
                Pelayanan Kategorial & KESAN
              </h1>
            </HeroItem>
            <HeroItem>
              <p className="mt-3.5 max-w-[860px] text-[17px] leading-[1.5] text-[#A3A3A3] sm:text-[18px]">
                Bertumbuh dan melayani bersama sesuai tahap kehidupan Anda.
              </p>
            </HeroItem>
          </HeroStagger>
        </div>
      </section>

      {/* 6 Bidang Pelayanan MDC Jakarta (3x2 Equal-Height Cards) */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <FadeInView>
            <h2 className="font-serif text-[28px] leading-[1.4] font-bold text-[#0A0A0A] sm:text-[32px]">
              6 Bidang Pelayanan MDC Jakarta
            </h2>
          </FadeInView>

          <StaggerGrid className="mt-8 grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-2 lg:grid-cols-3">
            {MINISTRIES.map((ministry) => (
              <StaggerCard key={ministry.slug} className="h-full" hoverLift>
                <article className="card-hover-light flex h-full flex-col gap-[12px] rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white p-[24px]">
                  <div className="flex items-center gap-[16px]">
                    <div className="media-zoom-wrap relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-[8px] border border-[#DCDCDC] bg-white">
                      <Image
                        src={ministry.image}
                        alt={ministry.name}
                        fill
                        sizes="76px"
                        className="media-zoom-img object-contain p-1"
                      />
                    </div>
                    <div className="flex flex-col items-start gap-[6px]">
                      <h3 className="font-serif text-[22px] leading-[1.25] font-bold text-[#0A0A0A]">
                        {ministry.name}
                      </h3>
                      <span className="inline-block rounded-[6px] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white">
                        {ministry.segment}
                      </span>
                    </div>
                  </div>
                  <p className="text-[15px] leading-[1.5] text-[#404040]">
                    {ministry.description}
                  </p>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* KESAN Cinematic Section */}
      <section
        id="kesan"
        className="dark-surface scroll-mt-24 bg-[#0A0A0A] py-14 text-white"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <FadeInView>
            <article className="card-hover-dark rounded-[14px] border-[1.5px] border-[#2A2A2A] bg-[#141414] px-6 py-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09)] sm:px-9">
              <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-[36px]">
                <div className="media-zoom-wrap relative h-[150px] w-[150px] shrink-0 overflow-hidden rounded-[10px] sm:h-[170px] sm:w-[170px]">
                  <Image
                    src="/images/mdc/logo-kesan.png"
                    alt="Logo KESAN - Kelompok Saling Membangun"
                    fill
                    sizes="170px"
                    className="media-zoom-img object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col items-start gap-[14px]">
                  <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                    SMALL GROUP / KELOMPOK SEL
                  </span>
                  <h2 className="font-serif text-[26px] leading-[1.3] font-bold text-white sm:text-[30px]">
                    KESAN (Kelompok Saling Membangun)
                  </h2>
                  <p className="max-w-[980px] text-[16px] leading-[1.5] text-[#A3A3A3]">
                    3 Pilar KESAN: (1) Saling membangun dalam kasih, (2)
                    Mengembangkan karunia rohani, (3) Menjangkau keluar membawa
                    terang Kristus.
                  </p>
                  <div className="pt-1">
                    <Link
                      href="/formulir?tab=kesan"
                      className="btn-press inline-flex h-[43px] items-center justify-center rounded-[8px] bg-white px-[24px] text-[15px] leading-none font-bold text-[#0A0A0A] hover:bg-[#E5E5E5]"
                    >
                      Daftar Bergabung KESAN
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </FadeInView>
        </div>
      </section>
    </div>
  );
}
