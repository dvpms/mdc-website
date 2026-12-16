"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";

const EASE_OUT_STRONG = [0.23, 1, 0.32, 1] as const;

interface ImageLightboxProps {
  isOpen: boolean;
  src: string;
  alt: string;
  badge?: string;
  counterText?: string;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function ImageLightbox({
  isOpen,
  src,
  alt,
  badge,
  counterText,
  onClose,
  onPrev,
  onNext,
}: ImageLightboxProps) {
  const lenis = useLenis();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && onPrev) {
        onPrev();
      } else if (event.key === "ArrowRight" && onNext) {
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext, lenis]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Tampilan layar penuh: ${alt}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: EASE_OUT_STRONG }}
          onClick={onClose}
          data-lenis-prevent
          className="dark-surface fixed inset-0 z-[80] flex flex-col justify-between bg-[#0A0A0A]/90 p-4 sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              {badge && (
                <span className="inline-block rounded-[6px] border border-[#525252] bg-[#141414] px-3 py-1.5 text-xs font-bold text-white uppercase">
                  {badge}
                </span>
              )}
              {counterText && (
                <span className="inline-block rounded-[6px] border border-[#2A2A2A] bg-[#141414] px-2.5 py-1.5 text-xs font-bold text-[#D4D4D4] tabular-nums">
                  {counterText}
                </span>
              )}
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={onClose}
              aria-label="Tutup tampilan layar penuh"
              className="inline-flex h-[42px] items-center justify-center gap-2 rounded-[8px] bg-white px-4 text-sm font-bold text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]"
            >
              <span>Tutup</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6L18 18" />
                <path d="M18 6L6 18" />
              </svg>
            </motion.button>
          </div>

          {/* Center Image Stage */}
          <div className="relative mx-auto flex w-full max-w-[1360px] flex-1 items-center justify-center py-4">
            {onPrev && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onPrev();
                }}
                aria-label="Poster sebelumnya"
                className="z-10 mr-2 hidden h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] text-white transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A] sm:inline-flex"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </motion.button>
            )}

            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: EASE_OUT_STRONG }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-[72vh] w-full max-w-[1200px] overflow-hidden rounded-[12px] border-[1.5px] border-[#2A2A2A] bg-[#141414] sm:h-[80vh]"
            >
              <Image
                src={src}
                alt={alt}
                fill
                priority
                sizes="95vw"
                className="object-contain p-2 select-none sm:p-4"
              />
            </motion.div>

            {onNext && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
                aria-label="Poster berikutnya"
                className="z-10 ml-2 hidden h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] text-white transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A] sm:inline-flex"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </motion.button>
            )}
          </div>

          {/* Mobile Prev/Next + Caption Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-3 sm:flex-row"
          >
            <p className="text-center font-serif text-sm font-semibold text-white sm:text-left sm:text-base">
              {alt}
            </p>
            {(onPrev || onNext) && (
              <div className="flex items-center gap-2 sm:hidden">
                {onPrev && (
                  <button
                    type="button"
                    onClick={onPrev}
                    className="inline-flex h-10 items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] px-4 text-xs font-bold text-white"
                  >
                    Sebelumnya
                  </button>
                )}
                {onNext && (
                  <button
                    type="button"
                    onClick={onNext}
                    className="inline-flex h-10 items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] px-4 text-xs font-bold text-white"
                  >
                    Berikutnya
                  </button>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
