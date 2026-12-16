import type { Metadata } from "next";
import { AcaraFilterClient } from "@/components/acara/AcaraFilterClient";

export const metadata: Metadata = {
  title: "Acara & Media",
  description:
    "Acara, Ibadah Online YouTube @MDCJAKARTA, Renungan Ibadah Harian, dan Instagram resmi GKPB MDC Jakarta.",
};

export default function AcaraPage() {
  return (
    <div className="bg-white text-[#0A0A0A]">
      <AcaraFilterClient />
    </div>
  );
}
