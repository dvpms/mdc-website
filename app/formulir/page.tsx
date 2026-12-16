import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeaderBridge } from "@/components/ui/PageHeaderBridge";
import { FormulirTabsClient } from "@/components/formulir/FormulirTabsClient";
import { SECRETARIAT_INFO } from "@/lib/data/mdc-data";

export const metadata: Metadata = {
  title: "Formulir Online & Sekretariat",
  description:
    "Pilih jenis formulir di bawah ini. Seluruh data langsung diterima oleh Tim Pastoral & Sekretariat MDC Jakarta.",
};

function FormulirFallback() {
  return (
    <div className="shadow-bridge rounded-[14px] border-[1.5px] border-[#DCDCDC] bg-white p-8">
      <div className="h-10 w-64 rounded-[8px] bg-[#F6F6F6]" />
      <div className="mt-6 h-80 rounded-[10px] bg-[#F6F6F6]" />
    </div>
  );
}

export default function FormulirPage() {
  return (
    <div className="bg-white text-[#0A0A0A]">
      <PageHeaderBridge
        eyebrow="LAYANAN JEMAAT & KONTAK"
        title="Formulir Online & Sekretariat"
        subtitle="Pilih jenis formulir di bawah ini. Seluruh data langsung diterima oleh Tim Pastoral & Sekretariat MDC Jakarta."
      >
        <div className="grid grid-cols-1 items-start gap-[36px] lg:grid-cols-[1fr_436px]">
          {/* Left: 5-Tab Interactive Form */}
          <div>
            <Suspense fallback={<FormulirFallback />}>
              <FormulirTabsClient />
            </Suspense>
          </div>

          {/* Right: Sekretariat & Crisis Center Dark Monolith */}
          <aside className="dark-surface card-hover-dark shadow-bridge flex flex-col gap-[18px] rounded-[14px] border-[1.5px] border-[#2A2A2A] bg-[#141414] p-[28px] text-white">
            <div>
              <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                SEKRETARIAT & CRISIS CENTER
              </span>
            </div>
            <h2 className="font-serif text-[24px] leading-[1.4] font-bold text-white">
              Hubungi Kami Langsung
            </h2>

            <div className="text-[15px] leading-[1.5] text-[#A3A3A3]">
              <p>Sekretariat:</p>
              <p>{SECRETARIAT_INFO.address}</p>
              <p>
                Telp:{" "}
                {SECRETARIAT_INFO.phones.map((phone, idx) => (
                  <span key={phone}>
                    <a
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      className="hover:text-white"
                    >
                      {phone}
                    </a>
                    {idx < SECRETARIAT_INFO.phones.length - 1 ? " / " : ""}
                  </span>
                ))}
              </p>
            </div>

            <div className="text-[15px] leading-[1.5] font-bold text-white">
              <p>Crisis Center (WhatsApp / SMS):</p>
              <p>{SECRETARIAT_INFO.whatsappNumberDisplay}</p>
              <p>{SECRETARIAT_INFO.whatsappNote}</p>
            </div>

            <div className="text-[15px] leading-[1.5] text-[#A3A3A3]">
              <p>Jam Operasional:</p>
              <p>Selasa - Jumat: 09.00 - 17.00 WIB</p>
              <p>Sabtu: 09.00 - 14.00 WIB</p>
              <p>Minggu: Sesuai Jam Ibadah | Senin: Tutup</p>
            </div>

            <div>
              <a
                href={SECRETARIAT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex h-[43px] w-fit items-center justify-center rounded-[8px] bg-white px-[24px] text-[15px] leading-none font-bold text-[#0A0A0A] hover:bg-[#E5E5E5]"
              >
                Chat WhatsApp Call Center
              </a>
            </div>
          </aside>
        </div>
      </PageHeaderBridge>
    </div>
  );
}
