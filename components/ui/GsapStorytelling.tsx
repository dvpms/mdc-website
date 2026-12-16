"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * 2px solid monochrome scroll progress bar along the Navbar bottom border.
 */
export function GsapScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!barRef.current) return;
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        }
      );
    });
    return () => mm.revert();
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-white will-change-transform"
      />
    </div>
  );
}

/**
 * Scrubbed cinema parallax depth for Hero photography and foreground copy.
 * Targets dedicated `[data-gsap-hero-media]` and `[data-gsap-hero-copy]` outer
 * wrappers so inner Framer Motion entrance transforms never collide.
 */
export function GsapHeroParallax({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const media = scopeRef.current?.querySelector<HTMLElement>(
          "[data-gsap-hero-media]"
        );
        const copy = scopeRef.current?.querySelector<HTMLElement>(
          "[data-gsap-hero-copy]"
        );

        if (media) {
          gsap.to(media, {
            yPercent: 16,
            ease: "none",
            scrollTrigger: {
              trigger: scopeRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          });
        }

        if (copy) {
          gsap.to(copy, {
            y: -26,
            ease: "none",
            scrollTrigger: {
              trigger: scopeRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.4,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef} className={className}>
      {children}
    </div>
  );
}

/**
 * Scrubbed Monochrome Discipleship Journey Rail (01. BERDAMAI -> 02. BERTUMBUH -> 03. BERDAMPAK).
 * Draws a crisp #0A0A0A progress line across #DCDCDC and activates milestone nodes on scroll.
 */
export function GsapDiscipleshipStory({
  steps,
  children,
}: {
  steps: string[];
  children: ReactNode;
}) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trackFill = scopeRef.current?.querySelector<HTMLElement>(
          "[data-gsap-rail-fill]"
        );
        const nodes = gsap.utils.toArray<HTMLElement>(
          "[data-gsap-rail-node]",
          scopeRef.current
        );
        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-gsap-story-card]",
          scopeRef.current
        );

        if (trackFill) {
          gsap.fromTo(
            trackFill,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: scopeRef.current,
                start: "top 78%",
                end: "bottom 58%",
                scrub: 0.45,
              },
            }
          );
        }

        if (nodes.length > 0) {
          gsap.fromTo(
            nodes,
            { scale: 0.88, opacity: 0.45 },
            {
              scale: 1,
              opacity: 1,
              stagger: 0.2,
              ease: "power2.out",
              scrollTrigger: {
                trigger: scopeRef.current,
                start: "top 78%",
                end: "center 55%",
                scrub: 0.35,
              },
            }
          );
        }

        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 26 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: scopeRef.current,
                start: "top 82%",
                once: true,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef}>
      {/* Desktop Horizontal Milestone Rail */}
      <div className="mb-6 hidden md:block">
        <div className="relative flex items-center justify-between px-4">
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-1/2 h-[2px] -translate-y-1/2 bg-[#DCDCDC]"
          />
          <div
            data-gsap-rail-fill
            aria-hidden="true"
            className="absolute inset-x-10 top-1/2 h-[2px] -translate-y-1/2 origin-left bg-[#0A0A0A] will-change-transform"
          />
          {steps.map((label) => (
            <div
              key={label}
              data-gsap-rail-node
              className="relative z-10 inline-flex items-center gap-2 rounded-[6px] border-[1.5px] border-[#0A0A0A] bg-white px-3 py-1 text-[12px] font-bold text-[#0A0A0A]"
            >
              <span className="h-2 w-2 rounded-full bg-[#0A0A0A]" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {children}
    </div>
  );
}

/**
 * Responsive GSAP ScrollTrigger Chronicle for Sejarah Singkat (1988 - 2026).
 */
export function GsapHistoryChronicle({
  years,
  children,
}: {
  years: string[];
  children: ReactNode;
}) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lineFill = scopeRef.current?.querySelector<HTMLElement>(
          "[data-gsap-history-fill]"
        );
        const cards = gsap.utils.toArray<HTMLElement>(
          "[data-gsap-history-card]",
          scopeRef.current
        );

        if (lineFill) {
          gsap.fromTo(
            lineFill,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: scopeRef.current,
                start: "top 80%",
                end: "bottom 55%",
                scrub: 0.45,
              },
            }
          );
        }

        if (cards.length > 0) {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: scopeRef.current,
                start: "top 82%",
                once: true,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: scopeRef }
  );

  return (
    <div ref={scopeRef}>
      <div className="mb-5 hidden lg:block">
        <div className="relative flex items-center justify-between px-3">
          <div
            aria-hidden="true"
            className="absolute inset-x-8 top-1/2 h-[2px] -translate-y-1/2 bg-[#DCDCDC]"
          />
          <div
            data-gsap-history-fill
            aria-hidden="true"
            className="absolute inset-x-8 top-1/2 h-[2px] -translate-y-1/2 origin-left bg-[#0A0A0A] will-change-transform"
          />
          {years.map((year) => (
            <span
              key={year}
              className="relative z-10 inline-flex items-center gap-1.5 rounded-[6px] border-[1.5px] border-[#0A0A0A] bg-white px-2.5 py-1 text-[12px] font-bold text-[#0A0A0A]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0A0A0A]" />
              {year}
            </span>
          ))}
        </div>
      </div>

      {children}
    </div>
  );
}
