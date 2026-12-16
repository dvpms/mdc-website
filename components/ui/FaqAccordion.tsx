"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { SatelliteFaq } from "@/lib/data/mdc-data";

const EASE_OUT_STRONG = [0.23, 1, 0.32, 1] as const;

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
            className={`rounded-[10px] border-[1.5px] bg-white transition-colors duration-200 ${
              isOpen
                ? "border-[#0A0A0A]"
                : "border-[#DCDCDC] hover:border-[#A3A3A3]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-4 px-6 py-[18px] text-left text-[16px] leading-[1.5] font-bold text-[#0A0A0A]"
            >
              <span>{item.question}</span>
              <motion.span
                aria-hidden="true"
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT_STRONG }}
                className="inline-block shrink-0 text-[22px] leading-none font-bold text-[#0A0A0A]"
              >
                +
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_STRONG }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#DCDCDC] px-6 py-4 text-[15px] leading-[1.5] text-[#404040]">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
