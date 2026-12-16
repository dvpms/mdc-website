import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHeaderBridge } from "@/components/ui/PageHeaderBridge";
import {
  FadeInView,
  StaggerCard,
  StaggerGrid,
} from "@/components/ui/MotionPrimitives";
import {
  FIRST_TIME_GUIDE,
  SATELLITES,
  SECRETARIAT_INFO,
} from "@/lib/data/mdc-data";

export const metadata: Metadata = {
  title: "Lokasi & Jadwal Ibadah",
  description:
    "Satu keluarga MDC Jakarta di Slipi (Wisma 76), Bekasi Timur, dan BSD Serpong beserta panduan pengunjung baru.",
};

export default function LokasiPage() {
  return (
    <div className="bg-white text-[#0A0A0A]">
      <PageHeaderBridge
        eyebrow="3 LOKASI IBADAH"
        title="Lokasi & Jadwal Ibadah Minggu"
        subtitle="Satu keluarga MDC Jakarta di Slipi (Wisma 76), Bekasi Timur, dan BSD Serpong."
      >
        <StaggerGrid className="grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-3">
          {SATELLITES.map((sat) => (
            <StaggerCard key={sat.slug} className="h-full" hoverLift>
              <article className="card-hover-light shadow-bridge flex h-full flex-col overflow-hidden rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white pb-6">
                <div className="media-zoom-wrap relative h-[190px] w-full shrink-0 bg-[#141414]">
                  <Image
                    src={sat.image}
                    alt={`${sat.name} - ${sat.venue}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="media-zoom-img object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col gap-[10px] px-6 pt-4">
                  <h2 className="font-serif text-[24px] leading-[1.35] font-bold text-[#0A0A0A]">
                    {sat.name}
                  </h2>
                  <p className="text-[16px] leading-[1.5] font-bold text-[#0A0A0A]">
                    {sat.lokasiTimeLine}
                  </p>
                  <div className="flex-1 text-[15px] leading-[1.5] text-[#404040]">
                    <p>{sat.address}</p>
                    <p className="mt-1">
                      {sat.phones.length > 0
                        ? `Telp: ${sat.phones[0]}`
                        : `Telp: Call Center ${SECRETARIAT_INFO.whatsappNumberDisplay}`}
                    </p>
                  </div>

                  <div className="mt-auto pt-2">
                    <Link
                      href={`/lokasi/${sat.slug}`}
                      className="btn-press inline-flex h-[43px] items-center justify-center rounded-[8px] bg-[#0A0A0A] px-[24px] text-[15px] leading-none font-bold text-white hover:bg-[#262626]"
                    >
                      Buka Halaman Satelit
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </PageHeaderBridge>

      {/* Baru Pertama Kali Hadir? Ini yang Perlu Anda Ketahui */}
      <section
        id="panduan-hadir"
        className="dark-surface scroll-mt-24 bg-[#0A0A0A] py-14 text-white sm:py-16"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <FadeInView>
            <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
              PANDUAN PENGUNJUNG BARU
            </span>
            <h2 className="mt-4 font-serif text-[28px] leading-[1.3] font-bold text-white sm:text-[32px]">
              Baru Pertama Kali Hadir? Ini yang Perlu Anda Ketahui
            </h2>
          </FadeInView>

          <StaggerGrid className="mt-7 grid grid-cols-1 items-stretch gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {FIRST_TIME_GUIDE.map((tip) => {
              const cardClass =
                "card-hover-dark flex h-full flex-col gap-[8px] rounded-[10px] border-[1.5px] border-[#2A2A2A] bg-[#141414] p-[20px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09)]";
              if (tip.href) {
                return (
                  <StaggerCard key={tip.title} className="h-full" hoverLift>
                    <a
                      href={tip.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${cardClass} hover:border-white`}
                    >
                      <h3 className="text-[17px] leading-[1.5] font-bold text-white">
                        {tip.title}
                      </h3>
                      <p className="text-[14px] leading-[1.5] text-[#B3B3B3]">
                        {tip.description}
                      </p>
                    </a>
                  </StaggerCard>
                );
              }
              return (
                <StaggerCard key={tip.title} className="h-full" hoverLift>
                  <article className={cardClass}>
                    <h3 className="text-[17px] leading-[1.5] font-bold text-white">
                      {tip.title}
                    </h3>
                    <p className="text-[14px] leading-[1.5] text-[#B3B3B3]">
                      {tip.description}
                    </p>
                  </article>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
