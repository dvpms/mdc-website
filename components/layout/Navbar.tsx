"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SECRETARIAT_INFO } from "@/lib/data/mdc-data";
import { useIntroTransition } from "@/components/ui/IntroScreenTransition";
import { GsapScrollProgress } from "@/components/ui/GsapStorytelling";

const EASE_DRAWER = [0.32, 0.72, 0, 1] as const;

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavbarInteractive() {
  const pathname = usePathname() || "/";
  const { isIntroCovering } = useIntroTransition();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[84px] lg:px-16">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-md py-1 focus-visible:outline-2 focus-visible:outline-white"
          aria-label="Beranda GKPB MDC Jakarta"
        >
          <div
            data-navbar-logo-slot="true"
            className={`relative h-[36px] w-[104px] transition-opacity duration-150 lg:h-[46px] lg:w-[132px] ${
              isIntroCovering ? "opacity-0" : "opacity-100"
            }`}
          >
            <Image
              src="/images/mdc/logo-mdc-white.png"
              alt="GKPB MDC Jakarta"
              fill
              sizes="(max-width: 1024px) 104px, 132px"
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation with shared Framer Motion layoutId underline */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-[24px] lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-[15px] leading-none font-bold transition-colors whitespace-nowrap ${
                  active ? "text-white" : "text-[#A3A3A3] hover:text-white"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="navbar-active-underline"
                    className="absolute inset-x-0 -bottom-1 h-[2px] bg-white"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/formulir"
            className={`btn-press hidden items-center justify-center rounded-[8px] px-[24px] py-[14px] text-[15px] leading-none font-bold whitespace-nowrap lg:inline-flex ${
              isLinkActive(pathname, "/formulir")
                ? "bg-[#E5E5E5] text-[#0A0A0A]"
                : "bg-white text-[#0A0A0A] hover:bg-[#E5E5E5]"
            }`}
          >
            Formulir & Kontak
          </Link>

          {/* Mobile Hamburger Menu Button (44x44px) with morphing bars */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              setOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-[#404040] bg-[#141414] text-white transition-colors hover:border-white lg:hidden"
          >
            <span className="relative flex h-[18px] w-[20px] flex-col items-center justify-center">
              <motion.span
                animate={
                  mobileOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -6 }
                }
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="absolute h-[2px] w-[20px] rounded-full bg-white"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { opacity: 0, scaleX: 0.4 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="absolute h-[2px] w-[20px] rounded-full bg-white"
              />
              <motion.span
                animate={
                  mobileOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 6 }
                }
                transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                className="absolute h-[2px] w-[20px] rounded-full bg-white"
              />
            </span>
          </motion.button>
        </div>
      </div>

      {/* Mobile Solid Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_DRAWER }}
            className="overflow-hidden border-t border-[#2A2A2A] bg-[#0A0A0A] lg:hidden"
          >
            <div className="px-5 pb-6 pt-4">
              <nav
                aria-label="Navigasi Seluler"
                className="flex flex-col gap-1.5"
              >
                {NAV_LINKS.map((item, idx) => {
                  const active = isLinkActive(pathname, item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.2,
                        delay: idx * 0.03,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpenPathname(null)}
                        className={`flex items-center justify-between rounded-[8px] px-4 py-3 text-[15px] font-bold transition-colors ${
                          active
                            ? "bg-[#262626] text-white"
                            : "bg-[#141414] text-[#D4D4D4] hover:bg-[#1F1F1F] hover:text-white"
                        }`}
                        aria-current={active ? "page" : undefined}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="rounded bg-white px-2 py-0.5 text-[11px] font-bold text-[#0A0A0A]">
                            Aktif
                          </span>
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-4 flex flex-col gap-2.5 border-t border-[#2A2A2A] pt-4">
                <Link
                  href="/formulir"
                  onClick={() => setOpenPathname(null)}
                  className="btn-press inline-flex h-[48px] items-center justify-center rounded-[8px] bg-white px-5 text-[15px] font-bold text-[#0A0A0A] hover:bg-[#E5E5E5]"
                >
                  Formulir & Kontak
                </Link>
                <a
                  href={SECRETARIAT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex h-[48px] items-center justify-center rounded-[8px] border-[1.5px] border-[#404040] bg-[#141414] px-5 text-[15px] font-bold text-white hover:border-white"
                >
                  WhatsApp: {SECRETARIAT_INFO.whatsappNumberDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavbarFallback() {
  const { isIntroCovering } = useIntroTransition();
  return (
    <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[84px] lg:px-16">
      <Link href="/" className="flex shrink-0 items-center py-1">
        <div
          data-navbar-logo-slot="true"
          className={`relative h-[36px] w-[104px] lg:h-[46px] lg:w-[132px] ${
            isIntroCovering ? "opacity-0" : "opacity-100"
          }`}
        >
          <Image
            src="/images/mdc/logo-mdc-white.png"
            alt="GKPB MDC Jakarta"
            fill
            sizes="(max-width: 1024px) 104px, 132px"
            className="object-contain"
            priority
          />
        </div>
      </Link>
      <div className="hidden items-center gap-[24px] lg:flex">
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-[15px] leading-none font-bold text-[#A3A3A3]"
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/formulir"
          className="rounded-[8px] bg-white px-[24px] py-[14px] text-[15px] leading-none font-bold text-[#0A0A0A]"
        >
          Formulir & Kontak
        </Link>
      </div>
      <div className="h-[44px] w-[44px] rounded-[8px] border-[1.5px] border-[#404040] bg-[#141414] lg:hidden" />
    </div>
  );
}

export function Navbar() {
  return (
    <header className="dark-surface sticky top-0 z-50 border-b border-[#2A2A2A] bg-[#0A0A0A] text-white">
      <Suspense fallback={<NavbarFallback />}>
        <NavbarInteractive />
      </Suspense>
      <GsapScrollProgress />
    </header>
  );
}
