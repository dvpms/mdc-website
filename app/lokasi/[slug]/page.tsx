import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  FadeInView,
  HeroItem,
  HeroPhotoMotion,
  HeroStagger,
  StaggerCard,
  StaggerGrid,
} from "@/components/ui/MotionPrimitives";
import { GsapHeroParallax } from "@/components/ui/GsapStorytelling";
import { SATELLITES, SECRETARIAT_INFO } from "@/lib/data/mdc-data";

export function generateStaticParams() {
  return SATELLITES.map((sat) => ({ slug: sat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const satellite = SATELLITES.find((s) => s.slug === slug);
  if (!satellite) {
    return { title: "Lokasi Tidak Ditemukan" };
  }
  return {
    title: `${satellite.name} - ${satellite.venue}`,
    description: `Jadwal Ibadah Minggu (${satellite.summaryTime}), alamat ${satellite.address}, peta Google Maps, dan informasi ${satellite.name}.`,
  };
}

export default async function SatelliteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const satellite = SATELLITES.find((s) => s.slug === slug);

  if (!satellite) {
    notFound();
  }

  const otherSatellites = SATELLITES.filter((s) => s.slug !== satellite.slug);

  return (
    <div className="bg-white text-[#0A0A0A]">
      {/* Satellite Hero Backdrop with GSAP Parallax + Framer Motion Entrance */}
      <GsapHeroParallax>
        <section className="dark-surface relative overflow-hidden bg-[#0A0A0A] pb-28 pt-12 text-white sm:pb-32 sm:pt-16">
          <div data-gsap-hero-media className="absolute inset-0">
            <HeroPhotoMotion className="relative h-full w-full">
              <Image
                src={satellite.image}
                alt={`${satellite.name} - ${satellite.venue}`}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </HeroPhotoMotion>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#0A0A0A]/80"
          />

          <div
            data-gsap-hero-copy
            className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16"
          >
          <HeroStagger>
            <HeroItem>
              <span className="inline-block rounded-[6px] border border-[#525252] bg-[#262626] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                {satellite.regionBadge}
              </span>
            </HeroItem>
            <HeroItem>
              <h1 className="mt-4 max-w-[920px] font-serif text-3xl leading-[1.15] font-bold text-white sm:text-[44px]">
                GKPB MDC Jakarta - {satellite.name}
              </h1>
            </HeroItem>
            <HeroItem>
              <p className="mt-3 max-w-[820px] text-[16px] leading-[1.5] text-[#B3B3B3] sm:text-[18px]">
                {satellite.address}
              </p>
            </HeroItem>

            <HeroItem>
              <div className="mt-5 flex flex-wrap gap-[14px]">
                <a
                  href={satellite.mapsExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex h-[43px] items-center justify-center rounded-[8px] bg-white px-[24px] text-[15px] leading-none font-bold text-[#0A0A0A] hover:bg-[#E5E5E5]"
                >
                  Petunjuk Arah
                </a>
                <a
                  href={SECRETARIAT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex h-[43px] items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] px-[24px] text-[15px] leading-none font-bold text-white hover:border-white"
                >
                  Chat WhatsApp
                </a>
                <a
                  href={SECRETARIAT_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex h-[43px] items-center justify-center rounded-[8px] border-[1.5px] border-[#525252] bg-[#141414] px-[24px] text-[15px] leading-none font-bold text-white hover:border-white"
                >
                  Ibadah Online YouTube
                </a>
              </div>
            </HeroItem>
          </HeroStagger>
          </div>
        </section>
      </GsapHeroParallax>

      {/* Z-Axis Bridging 2 Equal-Height Cards: Jadwal & Lokasi */}
      <section className="relative z-10 -mt-[76px] pb-12 sm:-mt-[84px]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <StaggerGrid className="grid grid-cols-1 items-stretch gap-[32px] lg:grid-cols-2">
            {/* Left White Card: Jadwal Ibadah Minggu */}
            <StaggerCard className="h-full" hoverLift>
              <article className="card-hover-light shadow-bridge flex h-full flex-col gap-[16px] rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-white p-[28px]">
                <div>
                  <span className="inline-block rounded-[6px] bg-[#0A0A0A] px-[12px] py-[6px] text-[13px] leading-none font-bold text-white uppercase">
                    ANDA BUKAN ORANG ASING DI SINI
                  </span>
                </div>
                <h2 className="font-serif text-[28px] leading-[1.35] font-bold text-[#0A0A0A]">
                  Jadwal Ibadah Minggu
                </h2>

                <div className="space-y-3">
                  {satellite.schedules.map((sch) => (
                    <div key={sch.label}>
                      <p className="text-[20px] leading-[1.5] font-bold text-[#0A0A0A]">
                        {sch.label}: {sch.time}
                      </p>
                      <p className="mt-1 text-[16px] leading-[1.5] text-[#404040]">
                        {sch.note ?? sch.services.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-1">
                  <h3 className="text-[17px] leading-[1.5] font-bold text-[#0A0A0A]">
                    Baru Pertama Kali Hadir?
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.5] text-[#404040]">
                    {satellite.visitorNote}
                  </p>
                </div>
              </article>
            </StaggerCard>

            {/* Right #F6F6F6 Card: Lokasi & Peta */}
            <StaggerCard className="h-full" hoverLift>
              <article className="card-hover-light shadow-bridge flex h-full flex-col gap-[16px] rounded-[12px] border-[1.5px] border-[#DCDCDC] bg-[#F6F6F6] p-[28px]">
                <h2 className="font-serif text-[28px] leading-[1.35] font-bold text-[#0A0A0A]">
                  Lokasi & Peta
                </h2>

                <div className="overflow-hidden rounded-[10px] border-[1.5px] border-[#DCDCDC] bg-white">
                  <iframe
                    title={`Peta Lokasi ${satellite.name}`}
                    src={satellite.mapsEmbedUrl}
                    className="h-[210px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {satellite.phones.length > 0 ? (
                  <p className="text-[15px] leading-[1.5] font-semibold text-[#0A0A0A]">
                    Telp Kantor: {satellite.phones.join(" / ")}
                  </p>
                ) : (
                  <p className="text-[15px] leading-[1.5] font-semibold text-[#0A0A0A]">
                    WhatsApp Call Center:{" "}
                    {SECRETARIAT_INFO.whatsappNumberDisplay}
                  </p>
                )}

                <div className="mt-auto">
                  <a
                    href={satellite.mapsExternalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex h-[43px] w-fit items-center justify-center rounded-[8px] bg-[#0A0A0A] px-[24px] text-[15px] leading-none font-bold text-white hover:bg-[#262626]"
                  >
                    Buka di Google Maps
                  </a>
                </div>
              </article>
            </StaggerCard>
          </StaggerGrid>
        </div>
      </section>

      {/* Pertanyaan Umum (5-Item FAQ Accordion) */}
      <section className="bg-white pb-14 pt-6">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
          <FadeInView>
            <h2 className="font-serif text-[28px] leading-[1.4] font-bold text-[#0A0A0A]">
              Pertanyaan Umum
            </h2>
            <div className="mt-5">
              <FaqAccordion items={satellite.faqs} />
            </div>
          </FadeInView>

          {/* Compact Cross-links */}
          <FadeInView delay={0.08}>
            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-[#DCDCDC] pt-6">
              <span className="text-[14px] font-bold text-[#404040]">
                Lokasi Satelit Lainnya:
              </span>
              {otherSatellites.map((other) => (
                <Link
                  key={other.slug}
                  href={`/lokasi/${other.slug}`}
                  className="btn-press inline-flex h-10 items-center justify-center rounded-[8px] border-[1.5px] border-[#0A0A0A] bg-white px-4 text-[14px] font-bold text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
                >
                  {other.name} ({other.lokasiTimeLine})
                </Link>
              ))}
            </div>
          </FadeInView>
        </div>
      </section>
    </div>
  );
}
