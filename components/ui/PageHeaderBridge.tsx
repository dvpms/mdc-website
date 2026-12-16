import type { ReactNode } from "react";
import { HeroItem, HeroStagger } from "@/components/ui/MotionPrimitives";

interface PageHeaderBridgeProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  headerExtra?: ReactNode;
  children: ReactNode;
}

/**
 * Architectural Z-Axis Horizon Bridging wrapper matching the Figma templates:
 * Solid #0A0A0A header band with dark bordered badge, Lora Bold title, and
 * foreground cards bridging across the #0A0A0A -> #FFFFFF horizon.
 */
export function PageHeaderBridge({
  eyebrow,
  title,
  subtitle,
  headerExtra,
  children,
}: PageHeaderBridgeProps) {
  return (
    <div>
      <section className="dark-surface bg-[#0A0A0A] pb-28 pt-12 text-white sm:pb-32 sm:pt-14">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <HeroStagger>
            <HeroItem>
              <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                {eyebrow}
              </span>
            </HeroItem>
            <HeroItem>
              <h1 className="mt-3.5 max-w-[960px] font-serif text-3xl font-bold leading-[1.15] text-white sm:text-[44px]">
                {title}
              </h1>
            </HeroItem>
            {subtitle && (
              <HeroItem>
                <p className="mt-3.5 max-w-[860px] text-[17px] leading-[1.5] text-[#A3A3A3] sm:text-[18px]">
                  {subtitle}
                </p>
              </HeroItem>
            )}
            {headerExtra && (
              <HeroItem>
                <div className="mt-4">{headerExtra}</div>
              </HeroItem>
            )}
          </HeroStagger>
        </div>
      </section>

      <div className="relative z-10 -mt-[76px] pb-14 sm:-mt-[88px] sm:pb-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          {children}
        </div>
      </div>
    </div>
  );
}
