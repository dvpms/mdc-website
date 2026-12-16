import type { Metadata } from "next";
import Image from "next/image";
import { PageHeaderBridge } from "@/components/ui/PageHeaderBridge";
import {
  FadeInView,
  StaggerCard,
  StaggerGrid,
} from "@/components/ui/MotionPrimitives";
import { GsapHistoryChronicle } from "@/components/ui/GsapStorytelling";
import {
  CHIEF_VALUES,
  ELDERS,
  FAITH_STATEMENTS,
  HISTORY_TIMELINE,
  PMV_CARDS,
} from "@/lib/data/mdc-data";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Perjalanan iman Gereja Kristen Perjanjian Baru Fajar Kemuliaan sejak 1988, Purpose, Mission, Vision, Nilai Inti C.H.I.E.F, Tim Penggembalaan, dan Pengakuan Iman.",
};

export default function TentangKamiPage() {
  return (
    <div className="bg-white text-[#0A0A0A]">
      <PageHeaderBridge
        eyebrow="TENTANG GKPB MDC JAKARTA"
        title="Sejarah, Visi, Nilai Inti & Tim Penggembalaan"
        subtitle="Perjalanan iman Gereja Kristen Perjanjian Baru Fajar Kemuliaan sejak 1988 hingga menjadi Keluarga Masa Depan Cerah Jakarta di tiga lokasi."
      >
        {/* Z-Axis Bridging 3 Dark Monolith PMV Cards */}
        <StaggerGrid className="grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-3">
          {PMV_CARDS.map((card) => (
            <StaggerCard key={card.eyebrow} className="h-full" hoverLift>
              <article className="dark-surface card-hover-dark shadow-bridge flex h-full flex-col gap-[12px] rounded-[12px] border-[1.5px] border-[#2A2A2A] bg-[#141414] p-[28px] text-white">
                <div>
                  <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                    {card.eyebrow}
                  </span>
                </div>
                <p className="font-serif text-[20px] leading-[1.35] font-semibold text-white">
                  {card.description}
                </p>
              </article>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </PageHeaderBridge>

      <div className="mx-auto max-w-[1440px] space-y-12 px-5 pb-16 pt-4 sm:px-8 lg:px-16">
        {/* Sejarah Singkat (1988 - 2026) */}
        <section>
          <FadeInView>
            <h2 className="font-serif text-[28px] leading-[1.3] font-bold text-[#0A0A0A] sm:text-[32px]">
              Sejarah Singkat (1988 - 2026)
            </h2>
          </FadeInView>
          <div className="mt-6">
            <GsapHistoryChronicle
              years={HISTORY_TIMELINE.map((item) => item.year)}
            >
              <div className="grid grid-cols-1 items-stretch gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
                {HISTORY_TIMELINE.map((item) => (
                  <div
                    key={item.year}
                    data-gsap-history-card
                    className="h-full"
                  >
                    <article className="card-hover-light flex h-full flex-col gap-[10px] rounded-[10px] border-[1.5px] border-[#DCDCDC] bg-white p-[20px]">
                      <div>
                        <span className="inline-block rounded-[6px] bg-[#0A0A0A] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white">
                          {item.year}
                        </span>
                      </div>
                      <p className="text-[15px] leading-[1.5] text-[#404040]">
                        {item.description}
                      </p>
                    </article>
                  </div>
                ))}
              </div>
            </GsapHistoryChronicle>
          </div>
        </section>

        {/* Nilai Inti: C.H.I.E.F */}
        <section>
          <FadeInView>
            <h2 className="font-serif text-[28px] leading-[1.3] font-bold text-[#0A0A0A] sm:text-[32px]">
              Nilai Inti: C.H.I.E.F
            </h2>
          </FadeInView>
          <StaggerGrid className="mt-6 grid grid-cols-1 items-stretch gap-[16px] sm:grid-cols-2 lg:grid-cols-5">
            {CHIEF_VALUES.map((val) => (
              <StaggerCard key={val.title} className="h-full" hoverLift>
                <article className="card-hover-light flex h-full flex-col gap-[8px] rounded-[10px] border-[1.5px] border-[#DCDCDC] bg-[#F6F6F6] p-[18px]">
                  <h3 className="text-[16px] leading-[1.5] font-bold text-[#0A0A0A]">
                    {val.title}
                  </h3>
                  <p className="text-[14px] leading-[1.5] text-[#404040]">
                    {val.description}
                  </p>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </section>

        {/* Tim Penggembalaan */}
        <section>
          <FadeInView>
            <h2 className="font-serif text-[28px] leading-[1.3] font-bold text-[#0A0A0A] sm:text-[32px]">
              Tim Penggembalaan
            </h2>
          </FadeInView>
          <StaggerGrid className="mt-6 grid grid-cols-1 items-stretch gap-[20px] sm:grid-cols-2 lg:grid-cols-5">
            {ELDERS.map((elder) => (
              <StaggerCard key={elder.name} className="h-full" hoverLift>
                <article className="card-hover-light flex h-full flex-col items-center gap-[12px] rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-[#F6F6F6] px-4 py-5">
                  <div className="media-zoom-wrap relative h-[180px] w-[160px] shrink-0 overflow-hidden rounded-[8px]">
                    <Image
                      src={elder.image}
                      alt={elder.name}
                      fill
                      sizes="160px"
                      className="media-zoom-img object-contain"
                    />
                  </div>
                  <h3 className="flex-1 text-center font-serif text-[17px] leading-[1.25] font-semibold text-[#0A0A0A]">
                    {elder.name}
                  </h3>
                  <div className="mt-auto">
                    <span className="inline-block rounded-[6px] bg-[#0A0A0A] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white">
                      {elder.role}
                    </span>
                  </div>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </section>

        {/* What We Believe (Pengakuan Iman) */}
        <section>
          <FadeInView>
            <h2 className="font-serif text-[28px] leading-[1.3] font-bold text-[#0A0A0A] sm:text-[32px]">
              What We Believe (Pengakuan Iman)
            </h2>
          </FadeInView>
          <StaggerGrid className="mt-6 grid grid-cols-1 items-stretch gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {FAITH_STATEMENTS.map((item) => (
              <StaggerCard key={item.title} className="h-full" hoverLift>
                <article className="card-hover-light flex h-full flex-col gap-[8px] rounded-[10px] border-[1.5px] border-[#DCDCDC] bg-white p-[20px]">
                  <h3 className="font-serif text-[19px] leading-[1.35] font-bold text-[#0A0A0A]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.5] text-[#404040]">
                    {item.description}
                  </p>
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </section>
      </div>
    </div>
  );
}
