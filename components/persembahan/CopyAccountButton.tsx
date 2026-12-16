"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { fireSolidAlert } from "@/lib/swal";

const EASE_OUT_STRONG = [0.23, 1, 0.32, 1] as const;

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
    <motion.button
      type="button"
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.96 }}
      onClick={handleCopy}
      className="inline-flex h-[46px] min-w-[144px] shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-[#0A0A0A] bg-white px-[24px] text-[15px] leading-none font-bold text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-white"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "copied" : "copy"}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.16, ease: EASE_OUT_STRONG }}
        >
          {copied ? "✓ Tersalin" : "Salin Nomor"}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
