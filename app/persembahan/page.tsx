import type { Metadata } from "next";
import Image from "next/image";
import { PageHeaderBridge } from "@/components/ui/PageHeaderBridge";
import { StaggerCard, StaggerGrid } from "@/components/ui/MotionPrimitives";
import { CopyAccountButton } from "@/components/persembahan/CopyAccountButton";
import { BANK_ACCOUNTS, QRIS_INFO } from "@/lib/data/mdc-data";

export const metadata: Metadata = {
  title: "Persembahan & Perpuluhan",
  description:
    "Salurkan persembahan secara digital melalui QRIS resmi GKPB MDC Jakarta maupun transfer Bank BCA Cabang Wisma Asia.",
};

export default function PersembahanPage() {
  return (
    <div className="bg-white text-[#0A0A0A]">
      <PageHeaderBridge
        eyebrow="PERSEMBAHAN & PERPULUHAN"
        title="Salurkan Persembahan Anda"
        subtitle="Kemudahan memberi secara digital melalui QRIS resmi GKPB MDC Jakarta maupun transfer Bank BCA Cabang Wisma Asia."
      >
        <div className="grid grid-cols-1 items-start gap-[36px] lg:grid-cols-[480px_1fr]">
          {/* Left: Centered Official QRIS Card */}
          <article className="card-hover-light shadow-bridge flex flex-col items-center gap-[18px] rounded-[14px] border-[1.5px] border-[#DCDCDC] bg-white p-[32px]">
            <span className="inline-block rounded-[6px] bg-[#0A0A0A] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
              QRIS RESMI
            </span>
            <h2 className="text-center font-serif text-[26px] leading-[1.4] font-bold text-[#0A0A0A]">
              {QRIS_INFO.merchantName}
            </h2>
            <div className="relative h-[380px] w-full max-w-[340px] overflow-hidden rounded-[10px]">
              <Image
                src={QRIS_INFO.image}
                alt={`QRIS Resmi ${QRIS_INFO.merchantName}`}
                fill
                priority
                sizes="340px"
                className="object-contain"
              />
            </div>
            <div className="flex flex-wrap justify-center gap-[8px]">
              {QRIS_INFO.supportedApps.map((app) => (
                <span
                  key={app}
                  className="inline-block rounded-[6px] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white"
                >
                  {app}
                </span>
              ))}
            </div>
          </article>

          {/* Right: Bank Header + 4 Stacked Horizontal Rekening Rows */}
          <StaggerGrid className="flex flex-col gap-[16px]">
            <StaggerCard>
              <div className="dark-surface card-hover-dark shadow-bridge rounded-[12px] border-[1.5px] border-[#2A2A2A] bg-[#141414] px-[24px] py-[22px] text-white">
                <h2 className="font-serif text-[24px] leading-[1.35] font-bold text-white sm:text-[26px]">
                  Transfer Bank BCA Cab. Wisma Asia
                </h2>
                <p className="mt-1.5 text-[15px] font-semibold text-[#A3A3A3]">
                  Atas Nama: Gereja Kristen Perjanjian Baru
                </p>
              </div>
            </StaggerCard>

            {BANK_ACCOUNTS.map((acc) => (
              <StaggerCard key={acc.category} hoverLift>
                <article className="card-hover-light flex flex-col items-start justify-between gap-4 rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white px-[24px] py-[20px] sm:flex-row sm:items-center">
                  <div className="flex flex-col gap-[4px]">
                    <h3 className="text-[18px] leading-[1.4] font-bold text-[#0A0A0A]">
                      {acc.title}
                    </h3>
                    <p className="font-serif text-[28px] leading-[1.35] font-bold text-[#0A0A0A] tabular-nums">
                      {acc.accountNumber}
                    </p>
                    <p className="text-[14px] leading-[1.5] text-[#404040]">
                      {acc.purpose}
                    </p>
                  </div>

                  <CopyAccountButton
                    category={acc.category}
                    accountNumber={acc.accountNumber}
                  />
                </article>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </PageHeaderBridge>
    </div>
  );
}
