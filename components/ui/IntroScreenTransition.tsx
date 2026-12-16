"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import { MotionConfig, motion } from "framer-motion";

type IntroPhase = "splash" | "flying" | "settling" | "done";

interface FlightTarget {
  dx: number;
  dy: number;
  scale: number;
}

interface IntroContextValue {
  isIntroCovering: boolean;
  isSplashHolding: boolean;
}

const IntroContext = createContext<IntroContextValue>({
  isIntroCovering: false,
  isSplashHolding: false,
});

export function useIntroTransition() {
  return useContext(IntroContext);
}

const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;
const FLIGHT_EASE = [0.62, 0.02, 0.22, 1] as const;
const SPLASH_EASE = [0.22, 1, 0.36, 1] as const;

export function IntroTransitionProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<IntroPhase>("splash");
  const [flight, setFlight] = useState<FlightTarget>({
    dx: 0,
    dy: -160,
    scale: 0.4,
  });
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const startFlightTimer = window.setTimeout(() => {
      const slotEl = document.querySelector<HTMLElement>(
        '[data-navbar-logo-slot="true"]'
      );
      const logoEl = logoRef.current;

      if (slotEl && logoEl) {
        const slotRect = slotEl.getBoundingClientRect();
        const logoRect = logoEl.getBoundingClientRect();
        const scale = slotRect.width / (logoEl.offsetWidth || logoRect.width);
        const dx =
          slotRect.left +
          slotRect.width / 2 -
          (logoRect.left + logoRect.width / 2);
        const dy =
          slotRect.top +
          slotRect.height / 2 -
          (logoRect.top + logoRect.height / 2);
        setFlight({ dx, dy, scale });
      } else {
        setFlight({ dx: 0, dy: -80, scale: 0.5 });
      }

      setPhase("flying");
    }, 1150);

    return () => window.clearTimeout(startFlightTimer);
  }, []);

  useEffect(() => {
    if (phase === "flying") {
      // Curtain trail finishes at 140ms + 1020ms = 1160ms; logo flight at 100ms + 1050ms = 1150ms
      const settleTimer = window.setTimeout(() => {
        setPhase("settling");
      }, 1180);
      return () => window.clearTimeout(settleTimer);
    }
    if (phase === "settling") {
      const doneTimer = window.setTimeout(() => {
        setPhase("done");
      }, 200);
      return () => window.clearTimeout(doneTimer);
    }
  }, [phase]);

  const isIntroCovering = phase === "splash" || phase === "flying";
  const isSplashHolding = phase === "splash";
  const isLifting = phase !== "splash";

  return (
    <IntroContext.Provider value={{ isIntroCovering, isSplashHolding }}>
      {children}

      {phase !== "done" && (
        <MotionConfig reducedMotion="never">
          {/* Under/Trail Curtain (z-[58]): crisp solid white ribbon trailing behind obsidian curtain */}
          <motion.div
            aria-hidden="true"
            initial={{ y: "0%" }}
            animate={{ y: isLifting ? "-100%" : "0%" }}
            transition={{
              duration: 1.02,
              delay: isLifting ? 0.14 : 0,
              ease: CURTAIN_EASE,
            }}
            className="pointer-events-none fixed inset-0 z-[58] border-b-2 border-[#0A0A0A] bg-white will-change-transform"
          />

          {/* Main Top Curtain (z-[59]): 100% solid Obsidian */}
          <motion.div
            aria-hidden="true"
            initial={{ y: "0%" }}
            animate={{ y: isLifting ? "-100%" : "0%" }}
            transition={{
              duration: 0.95,
              delay: 0,
              ease: CURTAIN_EASE,
            }}
            className="pointer-events-none fixed inset-0 z-[59] bg-[#0A0A0A] will-change-transform"
          />

          {/* Centered Flying Logo (z-[60]) matching Navbar slot aspect ratio */}
          <motion.div
            ref={logoRef}
            aria-hidden="true"
            initial={{ scale: 0.84, opacity: 0, x: 0, y: 0 }}
            animate={
              phase === "splash"
                ? { scale: 1, opacity: 1, x: 0, y: 0 }
                : phase === "flying"
                  ? {
                      x: flight.dx,
                      y: flight.dy,
                      scale: flight.scale,
                      opacity: 1,
                    }
                  : {
                      x: flight.dx,
                      y: flight.dy,
                      scale: flight.scale,
                      opacity: 0,
                    }
            }
            transition={
              phase === "splash"
                ? { duration: 0.65, delay: 0.08, ease: SPLASH_EASE }
                : phase === "flying"
                  ? { duration: 1.05, delay: 0.1, ease: FLIGHT_EASE }
                  : { duration: 0.18, ease: "easeOut" }
            }
            className="pointer-events-none fixed left-1/2 top-1/2 z-[60] -ml-[117px] -mt-[40.5px] h-[81px] w-[234px] rounded-xl bg-[#0A0A0A] will-change-transform lg:-ml-[165px] lg:-mt-[57.5px] lg:h-[115px] lg:w-[330px]"
          >
            {/* Outer Architectural Frame fading out during flight */}
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: phase === "splash" ? 1 : 0 }}
              transition={{
                duration: 0.45,
                delay: phase === "splash" ? 0 : 0.08,
                ease: "easeOut",
              }}
              className="pointer-events-none absolute -inset-4 rounded-2xl border-[1.5px] border-[#333333] shadow-[0_20px_50px_rgba(0,0,0,0.65)] sm:-inset-5"
            />

            <div className="relative h-full w-full overflow-hidden rounded-xl">
              <Image
                src="/images/mdc/logo-mdc-white.png"
                alt="GKPB MDC Jakarta"
                fill
                priority
                sizes="(max-width: 1024px) 234px, 330px"
                className="object-contain"
              />
            </div>
          </motion.div>
        </MotionConfig>
      )}
    </IntroContext.Provider>
  );
}
