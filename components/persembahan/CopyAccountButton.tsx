"use client";

import { useState } from "react";
import { fireSolidAlert } from "@/lib/swal";

interface CopyAccountButtonProps {
  category: string;
  accountNumber: string;
}

export function CopyAccountButton({
  category,
  accountNumber,
}: CopyAccountButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const cleanNumber = accountNumber.replace(/-/g, "");
    try {
      await navigator.clipboard.writeText(cleanNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
      await fireSolidAlert({
        title: "Nomor Rekening Tersalin",
        html: `<p>Nomor rekening <strong>${category}</strong> (<code style="font-weight:700;">${accountNumber}</code>) telah disalin ke clipboard.</p><p style="margin-top:8px;">BCA Cabang Wisma Asia a.n. Gereja Kristen Perjanjian Baru</p>`,
        icon: "success",
        confirmButtonText: "Selesai",
      });
    } catch {
      await fireSolidAlert({
        title: "Salin Nomor Rekening",
        html: `<p>Silakan salin nomor rekening <strong>${category}</strong> berikut secara manual:</p><p style="margin-top:8px;font-weight:700;font-size:1.15rem;">${accountNumber}</p>`,
        icon: "info",
        confirmButtonText: "Tutup",
      });
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="btn-press inline-flex h-[46px] shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-[#0A0A0A] bg-white px-[24px] text-[15px] leading-none font-bold text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
    >
      {copied ? "Tersalin" : "Salin Nomor"}
    </button>
  );
}
