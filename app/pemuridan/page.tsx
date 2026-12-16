import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHeaderBridge } from "@/components/ui/PageHeaderBridge";
import { GsapDiscipleshipStory } from "@/components/ui/GsapStorytelling";
import { DISCIPLESHIP_STAGES } from "@/lib/data/mdc-data";

export const metadata: Metadata = {
  title: "Jalur Pemuridan",
  description:
    "Dari Meaningless Life menuju Meaningful Life melalui proses Berdamai, Bertumbuh, dan Berdampak bersama Ibadah & KESAN.",
};

export default function PemuridanPage() {
  return (
    <div className="bg-white text-[#0A0A0A]">
      <PageHeaderBridge
        eyebrow="SPIRITUAL JOURNEY"
        title="Jalur Pemuridan GKPB MDC Jakarta"
        subtitle="Dari Meaningless Life menuju Meaningful Life melalui proses Berdamai, Bertumbuh, dan Berdampak bersama Ibadah & KESAN."
      >
        {/* Centered Z-Axis Bridging Spiritual Journey Diagram Card */}
        <article className="card-hover-light shadow-bridge flex flex-col items-center gap-4 rounded-[14px] border-[1.5px] border-[#DCDCDC] bg-white px-6 py-7 sm:px-8">
          <h2 className="text-center font-serif text-[22px] leading-[1.4] font-bold text-[#0A0A0A] sm:text-[24px]">
            Peta Perjalanan Rohani Jemaat
          </h2>
          <div className="w-full max-w-[920px]">
            <Image
              src="/images/mdc/spiritual-journey.png"
              alt="Peta Perjalanan Rohani Jemaat GKPB MDC Jakarta"
              width={920}
              height={340}
              priority
              className="mx-auto h-auto max-h-[340px] w-full object-contain"
            />
          </div>
        </article>
      </PageHeaderBridge>

      {/* 3 Equal-Height Stage Cards with GSAP Scroll Storytelling Rail */}
      <section className="pb-16 pt-2">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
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
                  <article className="card-hover-light flex h-full flex-col gap-[14px] rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white p-[28px]">
                    <div>
                      <span className="inline-block rounded-[6px] bg-[#0A0A0A] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                        {stage.step}
                      </span>
                    </div>
                    <h3 className="font-serif text-[22px] leading-[1.3] font-bold text-[#0A0A0A]">
                      {stage.title}
                    </h3>
                    <p className="flex-1 text-[15px] leading-[1.5] text-[#404040]">
                      {stage.description}
                    </p>

                    <div className="mt-auto pt-2">
                      <Link
                        href={`/formulir?tab=pemuridan&kelas=${encodeURIComponent(
                          stage.defaultClassOption
                        )}`}
                        className="btn-press inline-flex h-[43px] w-fit items-center justify-center rounded-[8px] bg-[#0A0A0A] px-[24px] text-[15px] leading-none font-bold text-white hover:bg-[#262626]"
                      >
                        Daftar Kelas Ini
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </GsapDiscipleshipStory>
        </div>
      </section>
    </div>
  );
}
