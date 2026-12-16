"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";
import { useIntroTransition } from "@/components/ui/IntroScreenTransition";

const EASE_OUT_STRONG = [0.23, 1, 0.32, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.38, ease: EASE_OUT_STRONG }}
    >
      {children}
    </MotionConfig>
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: EASE_OUT_STRONG }}
    >
      {children}
    </motion.div>
  );
}

export function HeroPhotoMotion({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { isSplashHolding } = useIntroTransition();
  return (
    <motion.div
      initial={{ scale: 1.045 }}
      animate={{ scale: isSplashHolding ? 1.045 : 1 }}
      transition={{
        duration: 1.1,
        delay: isSplashHolding ? 0 : 0.15,
        ease: EASE_OUT_STRONG,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroStagger({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { isSplashHolding } = useIntroTransition();
  return (
    <motion.div
      initial="hidden"
      animate={isSplashHolding ? "hidden" : "show"}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.075,
            delayChildren: 0.18,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeroItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: EASE_OUT_STRONG },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeInView({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14, margin: "0px 0px -36px 0px" }}
      transition={{ duration: 0.44, delay, ease: EASE_OUT_STRONG }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.08, margin: "0px 0px -32px 0px" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.065,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({
  children,
  className = "",
  hoverLift = false,
}: {
  children: ReactNode;
  className?: string;
  hoverLift?: boolean;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.42, ease: EASE_OUT_STRONG },
        },
      }}
      whileHover={
        hoverLift
          ? { y: -4, transition: { duration: 0.2, ease: EASE_OUT_STRONG } }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
