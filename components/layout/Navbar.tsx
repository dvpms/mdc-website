"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SECRETARIAT_INFO } from "@/lib/data/mdc-data";

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavbarInteractive() {
  const pathname = usePathname() || "/";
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
          <Image
            src="/images/mdc/logo-mdc-white.png"
            alt="GKPB MDC Jakarta"
            width={132}
            height={46}
            className="h-[36px] w-[104px] object-contain lg:h-[46px] lg:w-[132px]"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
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
                className={`text-[15px] leading-none font-bold transition-colors whitespace-nowrap ${
                  active ? "text-white" : "text-[#A3A3A3] hover:text-white"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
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

          {/* Mobile Hamburger Menu Button (44x44px) */}
          <button
            type="button"
            onClick={() =>
              setOpenPathname((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="btn-press inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-[#404040] bg-[#141414] text-white hover:border-white lg:hidden"
          >
            {mobileOpen ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6L18 18" />
                <path d="M18 6L6 18" />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 6H20" />
                <path d="M4 12H20" />
                <path d="M4 18H20" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Solid Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#2A2A2A] bg-[#0A0A0A] px-5 pb-6 pt-4 lg:hidden"
        >
          <nav aria-label="Navigasi Seluler" className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active = isLinkActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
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
      )}
    </>
  );
}

function NavbarFallback() {
  return (
    <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[84px] lg:px-16">
      <Link href="/" className="flex shrink-0 items-center py-1">
        <Image
          src="/images/mdc/logo-mdc-white.png"
          alt="GKPB MDC Jakarta"
          width={132}
          height={46}
          className="h-[36px] w-[104px] object-contain lg:h-[46px] lg:w-[132px]"
          priority
        />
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
    </header>
  );
}
