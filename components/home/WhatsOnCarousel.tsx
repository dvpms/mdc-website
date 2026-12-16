"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import type { WhatsOnSlide } from "@/lib/data/mdc-data";
import { FadeInView } from "@/components/ui/MotionPrimitives";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

const EASE_OUT_STRONG = [0.23, 1, 0.32, 1] as const;

const slideVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? 36 : -36,
  }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: EASE_OUT_STRONG },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction >= 0 ? -36 : 36,
    transition: { duration: 0.22, ease: EASE_OUT_STRONG },
  }),
};

interface WhatsOnCarouselProps {
  slides: WhatsOnSlide[];
}

export function WhatsOnCarousel({ slides }: WhatsOnCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const didDragRef = useRef(false);

  const count = slides.length;
  const hasMultiple = count > 1;
  const currentSlide = slides[activeIndex] ?? slides[0];

  const goTo = useCallback(
    (nextIndex: number, dir: number) => {
      if (count <= 1) return;
      const normalized = ((nextIndex % count) + count) % count;
      setDirection(dir);
      setActiveIndex(normalized);
    },
    [count]
  );

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1, 1);
  }, [activeIndex, goTo]);

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (!hasMultiple || isPaused || isLightboxOpen) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [hasMultiple, isPaused, isLightboxOpen, count, activeIndex]);

  function handleDragStart() {
    didDragRef.current = false;
  }

  function handleDragEnd(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (Math.abs(info.offset.x) > 6) {
      didDragRef.current = true;
    }
    if (!hasMultiple) return;
    const swipeThreshold = 45;
    const velocityThreshold = 250;
    if (
      info.offset.x < -swipeThreshold ||
      info.velocity.x < -velocityThreshold
    ) {
      handleNext();
    } else if (
      info.offset.x > swipeThreshold ||
      info.velocity.x > velocityThreshold
    ) {
      handlePrev();
    }
  }

  function handleOpenLightbox() {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    setIsLightboxOpen(true);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (!hasMultiple) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    }
  }

  if (!currentSlide) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Acara dan Kehidupan Gereja"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      className="dark-surface bg-[#0A0A0A] py-14 text-white sm:py-[72px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <FadeInView>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                WHAT&apos;S ON
              </span>
              <h2 className="mt-2 font-serif text-[28px] leading-[1.2] font-bold text-white sm:text-[36px]">
                Acara & Kehidupan Gereja
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              {hasMultiple && (
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={handlePrev}
                    aria-label="Slide acara sebelumnya"
                    className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] text-white transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A]"
                  >
                    <svg
                      width="18"
                      height="18"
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
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNext}
                    aria-label="Slide acara berikutnya"
                    className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] text-white transition-colors hover:border-white hover:bg-white hover:text-[#0A0A0A]"
                  >
                    <svg
                      width="18"
                      height="18"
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
                </div>
              )}

              <Link
                href="/acara"
                className="btn-press inline-flex h-[46px] shrink-0 items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] px-[24px] text-[15px] leading-none font-bold text-white hover:border-white"
              >
                Lihat Semua Acara
              </Link>
            </div>
          </div>
        </FadeInView>

        <FadeInView delay={0.08}>
          <article className="card-hover-dark mt-8 overflow-hidden rounded-[14px] border-[1.5px] border-[#2A2A2A] bg-[#141414] p-6 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09)] lg:p-[28px]">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentSlide.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag={hasMultiple ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.14}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                className="flex min-h-[260px] flex-col items-center gap-7 lg:flex-row lg:gap-[36px]"
              >
                <button
                  type="button"
                  onClick={handleOpenLightbox}
                  aria-label={`Perbesar gambar: ${currentSlide.title}`}
                  className="media-zoom-wrap group relative h-[220px] w-full shrink-0 cursor-zoom-in overflow-hidden rounded-[10px] border border-[#2A2A2A] bg-[#0A0A0A] text-left sm:h-[260px] lg:w-[460px]"
                >
                  <Image
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 460px"
                    className="media-zoom-img pointer-events-none object-cover select-none"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[6px] border border-[#525252] bg-[#0A0A0A] px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors group-hover:bg-white group-hover:text-[#0A0A0A]">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M15 3h6v6" />
                      <path d="M9 21H3v-6" />
                      <path d="M21 3l-7 7" />
                      <path d="M3 21l7-7" />
                    </svg>
                    <span>Layar Penuh</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col items-start gap-[14px]">
                  <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                    {currentSlide.badge}
                  </span>
                  <h3 className="font-serif text-[24px] leading-[1.25] font-bold text-white sm:text-[30px]">
                    {currentSlide.title}
                  </h3>
                  <div className="text-[16px] leading-[1.5] text-[#B3B3B3]">
                    <p>{currentSlide.lead}</p>
                    {currentSlide.bullets.map((line) => (
                      <p key={line}>- {line}</p>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-[12px] pt-1">
                    {currentSlide.primaryCta.external ? (
                      <a
                        href={currentSlide.primaryCta.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex h-[43px] items-center justify-center rounded-[8px] bg-white px-[24px] text-[15px] leading-none font-bold text-[#0A0A0A] hover:bg-[#E5E5E5]"
                      >
                        {currentSlide.primaryCta.label}
                      </a>
                    ) : (
                      <Link
                        href={currentSlide.primaryCta.href}
                        className="btn-press inline-flex h-[43px] items-center justify-center rounded-[8px] bg-white px-[24px] text-[15px] leading-none font-bold text-[#0A0A0A] hover:bg-[#E5E5E5]"
                      >
                        {currentSlide.primaryCta.label}
                      </Link>
                    )}

                    {currentSlide.secondaryCta &&
                      (currentSlide.secondaryCta.external ? (
                        <a
                          href={currentSlide.secondaryCta.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-press inline-flex h-[43px] items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] px-[24px] text-[15px] leading-none font-bold text-white hover:border-white"
                        >
                          {currentSlide.secondaryCta.label}
                        </a>
                      ) : (
                        <Link
                          href={currentSlide.secondaryCta.href}
                          className="btn-press inline-flex h-[43px] items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] px-[24px] text-[15px] leading-none font-bold text-white hover:border-white"
                        >
                          {currentSlide.secondaryCta.label}
                        </Link>
                      ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {hasMultiple && (
              <div className="mt-6 flex items-center justify-between border-t border-[#2A2A2A] pt-4">
                <div
                  role="tablist"
                  aria-label="Pilih slide acara"
                  className="flex items-center gap-2"
                >
                  {slides.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Tampilkan slide ${idx + 1}: ${slide.title}`}
                        onClick={() =>
                          goTo(idx, idx >= activeIndex ? 1 : -1)
                        }
                        className={`h-2.5 rounded-full transition-[width,background-color] duration-200 ${
                          isActive
                            ? "w-8 bg-white"
                            : "w-2.5 bg-[#404040] hover:bg-[#737373]"
                        }`}
                      />
                    );
                  })}
                </div>

                <span className="text-[13px] font-bold text-[#A3A3A3] tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
              </div>
            )}
          </article>
        </FadeInView>
      </div>

      <ImageLightbox
        isOpen={isLightboxOpen}
        src={currentSlide.image}
        alt={currentSlide.title}
        badge={currentSlide.badge}
        counterText={
          hasMultiple
            ? `${String(activeIndex + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`
            : undefined
        }
        onClose={() => setIsLightboxOpen(false)}
        onPrev={hasMultiple ? handlePrev : undefined}
        onNext={hasMultiple ? handleNext : undefined}
      />
    </section>
  );
}
