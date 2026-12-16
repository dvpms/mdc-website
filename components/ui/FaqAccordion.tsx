"use client";

import { useState } from "react";
import type { SatelliteFaq } from "@/lib/data/mdc-data";

interface FaqAccordionProps {
  items: SatelliteFaq[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        return (
          <div
            key={item.question}
            className="rounded-[10px] border-[1.5px] border-[#DCDCDC] bg-white"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-4 px-6 py-[18px] text-left text-[16px] leading-[1.5] font-bold text-[#0A0A0A]"
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="shrink-0 text-[20px] leading-none font-bold text-[#0A0A0A]"
              >
                {isOpen ? "-" : "+"}
              </span>
            </button>
            {isOpen && (
              <div
                id={panelId}
                className="border-t border-[#DCDCDC] px-6 py-4 text-[15px] leading-[1.5] text-[#404040]"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
