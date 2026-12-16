"use client";

import { useState } from "react";
import Image from "next/image";
import { FEATURED_NATAL_EVENT, SECRETARIAT_INFO } from "@/lib/data/mdc-data";

type FilterSlug = "all" | "wisma-76" | "bekasi" | "serpong";

const FILTER_OPTIONS: { value: FilterSlug; label: string }[] = [
  { value: "all", label: "Semua Lokasi" },
  { value: "wisma-76", label: "Wisma 76" },
  { value: "bekasi", label: "Bekasi" },
  { value: "serpong", label: "Serpong" },
];

export function AcaraFilterClient() {
  const [selected, setSelected] = useState<FilterSlug>("all");

  const visibleSessions =
    selected === "all"
      ? FEATURED_NATAL_EVENT.sessions
      : FEATURED_NATAL_EVENT.sessions.filter((s) => s.slug === selected);

  return (
    <div>
      {/* Obsidian Header Band with Filter Chips */}
      <section className="dark-surface bg-[#0A0A0A] pb-28 pt-12 text-white sm:pb-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
            WHAT&apos;S ON
          </span>
          <h1 className="mt-3.5 font-serif text-3xl leading-[1.15] font-bold text-white sm:text-[44px]">
            Acara, Ibadah Online & Komunitas
          </h1>

          {/* Filter Chips matching Figma 42:152 */}
          <div
            role="group"
            aria-label="Filter acara berdasarkan lokasi satelit"
            className="mt-4 flex flex-wrap items-center gap-[10px]"
          >
            {FILTER_OPTIONS.map((opt) => {
              const isActive = selected === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSelected(opt.value)}
                  aria-pressed={isActive}
                  className={`btn-press inline-flex items-center justify-center leading-none font-bold ${
                    isActive
                      ? "h-[43px] rounded-[8px] bg-white px-[24px] text-[15px] text-[#0A0A0A]"
                      : "rounded-[6px] border border-[#525252] bg-[#141414] px-[12px] py-[8px] text-[13px] text-white hover:border-white"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Z-Axis Bridging Featured Event Card */}
      <div className="relative z-10 -mt-[76px] pb-10 sm:-mt-[84px]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <article className="shadow-bridge rounded-[14px] border-[1.5px] border-[#DCDCDC] bg-white p-6 lg:p-[28px]">
            <div className="flex flex-col items-center gap-7 lg:flex-row lg:gap-[32px]">
              <div className="relative h-[220px] w-full shrink-0 overflow-hidden rounded-[10px] bg-[#141414] sm:h-[260px] lg:w-[460px]">
                <Image
                  src={FEATURED_NATAL_EVENT.image}
                  alt={FEATURED_NATAL_EVENT.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 460px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col items-start gap-[12px]">
                <span className="inline-block rounded-[6px] bg-[#0A0A0A] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                  {FEATURED_NATAL_EVENT.badge}
                </span>
                <h2 className="font-serif text-[24px] leading-[1.35] font-bold text-[#0A0A0A] sm:text-[28px]">
                  {FEATURED_NATAL_EVENT.title}
                </h2>
                <div className="space-y-0.5 text-[16px] leading-[1.5] text-[#404040]">
                  {visibleSessions.map((session) => (
                    <p key={session.slug}>{session.line}</p>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* 3 Equal-Height Media & IG Cards */}
      <section className="bg-white pb-16 pt-2">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 items-stretch gap-[24px] md:grid-cols-3">
            <article className="flex h-full flex-col gap-[12px] rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white p-[24px]">
              <div>
                <span className="inline-block rounded-[6px] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                  YOUTUBE @MDCJAKARTA
                </span>
              </div>
              <h3 className="font-serif text-[22px] leading-[1.35] font-bold text-[#0A0A0A]">
                Ibadah Online YouTube
              </h3>
              <p className="flex-1 text-[15px] leading-[1.5] text-[#404040]">
                Saksikan siaran ulang dan live streaming Ibadah Minggu MDC
                Jakarta secara langsung melalui kanal resmi YouTube.
              </p>
              <div className="mt-auto pt-1">
                <a
                  href={SECRETARIAT_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex h-[43px] w-fit items-center justify-center rounded-[8px] bg-[#0A0A0A] px-[24px] text-[15px] leading-none font-bold text-white hover:bg-[#262626]"
                >
                  Tonton di YouTube
                </a>
              </div>
            </article>

            <article className="flex h-full flex-col gap-[12px] rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white p-[24px]">
              <div>
                <span className="inline-block rounded-[6px] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                  IBADAHHARIAN.NET
                </span>
              </div>
              <h3 className="font-serif text-[22px] leading-[1.35] font-bold text-[#0A0A0A]">
                Renungan Ibadah Harian
              </h3>
              <p className="flex-1 text-[15px] leading-[1.5] text-[#404040]">
                Bacaan renungan harian untuk saat teduh keluarga, tersedia di
                website dan aplikasi App Store / Google Play.
              </p>
              <div className="mt-auto pt-1">
                <a
                  href={SECRETARIAT_INFO.socials.ibadahHarian}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex h-[43px] w-fit items-center justify-center rounded-[8px] bg-[#0A0A0A] px-[24px] text-[15px] leading-none font-bold text-white hover:bg-[#262626]"
                >
                  Buka Ibadah Harian
                </a>
              </div>
            </article>

            <article className="flex h-full flex-col gap-[12px] rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white p-[24px]">
              <div>
                <span className="inline-block rounded-[6px] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                  @MDCJAKARTA & @STARKIDZMDC
                </span>
              </div>
              <h3 className="font-serif text-[22px] leading-[1.35] font-bold text-[#0A0A0A]">
                Instagram Resmi
              </h3>
              <p className="flex-1 text-[15px] leading-[1.5] text-[#404040]">
                Dokumentasi ibadah, pelayanan anak Starkidz, dan informasi
                kegiatan sepekan.
              </p>
              <div className="mt-auto pt-1">
                <a
                  href={SECRETARIAT_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex h-[43px] w-fit items-center justify-center rounded-[8px] bg-[#0A0A0A] px-[24px] text-[15px] leading-none font-bold text-white hover:bg-[#262626]"
                >
                  Buka Instagram
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
