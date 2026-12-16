import Link from "next/link";
import Image from "next/image";
import { BANK_ACCOUNTS, SATELLITES, SECRETARIAT_INFO } from "@/lib/data/mdc-data";

export function Footer() {
  return (
    <footer className="dark-surface border-t border-[#2A2A2A] bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-14 sm:px-8 lg:px-16 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Sekretariat GKPB MDC Jakarta */}
          <div>
            <Link
              href="/"
              className="inline-block w-fit rounded-md focus-visible:outline-2 focus-visible:outline-white"
            >
              <Image
                src="/images/mdc/logo-mdc-white.png"
                alt="GKPB MDC Jakarta"
                width={140}
                height={56}
                className="h-[56px] w-[140px] object-contain object-left"
              />
            </Link>
            <h2 className="mt-3 text-[16px] font-bold leading-[1.5] text-white">
              Sekretariat GKPB MDC Jakarta
            </h2>
            <p className="mt-2 text-[14px] leading-[1.5] text-[#B3B3B3]">
              {SECRETARIAT_INFO.address}
            </p>
            <p className="mt-0.5 text-[14px] leading-[1.5] text-[#B3B3B3]">
              Telp:{" "}
              {SECRETARIAT_INFO.phones.map((phone, idx) => (
                <span key={phone}>
                  <a
                    href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                    className="hover:text-white"
                  >
                    {phone}
                  </a>
                  {idx < SECRETARIAT_INFO.phones.length - 1 ? " / " : ""}
                </span>
              ))}
            </p>
          </div>

          {/* Column 2: Crisis Center & Jam Operasional */}
          <div>
            <h2 className="text-[16px] font-bold leading-[1.5] text-white">
              Crisis Center & Jam Operasional
            </h2>
            <div className="mt-2.5 space-y-0.5 text-[14px] leading-[1.5] text-[#B3B3B3]">
              <p>
                Crisis Center (WA/SMS):{" "}
                <a
                  href={SECRETARIAT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {SECRETARIAT_INFO.whatsappNumberDisplay}
                </a>
              </p>
              <p>Selasa - Jumat: 09.00 - 17.00 WIB</p>
              <p>Sabtu: 09.00 - 14.00 WIB</p>
              <p>Minggu: Sesuai Jam Ibadah | Senin: Tutup</p>
            </div>
          </div>

          {/* Column 3: Rekening BCA Cab. Wisma Asia */}
          <div>
            <h2 className="text-[16px] font-bold leading-[1.5] text-white">
              Rekening BCA Cab. Wisma Asia
            </h2>
            <div className="mt-2.5 space-y-0.5 text-[14px] leading-[1.5] text-[#B3B3B3]">
              <p>a.n. Gereja Kristen Perjanjian Baru</p>
              <p>Persembahan: {BANK_ACCOUNTS[0].accountNumber}</p>
              <p>Perpuluhan: {BANK_ACCOUNTS[1].accountNumber}</p>
              <p>
                Diakonia: {BANK_ACCOUNTS[2].accountNumber} | Misi:{" "}
                {BANK_ACCOUNTS[3].accountNumber}
              </p>
            </div>
          </div>

          {/* Column 4: Tautan Cepat */}
          <div>
            <h2 className="text-[16px] font-bold leading-[1.5] text-white">
              Tautan Cepat
            </h2>
            <ul className="mt-2.5 space-y-0.5 text-[14px] leading-[1.5] text-[#B3B3B3]">
              {SATELLITES.map((sat) => (
                <li key={sat.slug}>
                  <Link href={`/lokasi/${sat.slug}`} className="hover:text-white">
                    {sat.name}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SECRETARIAT_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Instagram @mdcjakarta
                </a>
              </li>
              <li>
                <a
                  href={SECRETARIAT_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  YouTube @MDCJAKARTA
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#2A2A2A] pt-6 text-[14px] leading-[1.5] sm:flex-row sm:items-center">
          <p className="text-[#B3B3B3]">
            Copyright &copy; 2026 GKPB MDC Jakarta. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-2 font-semibold text-white">
            <a
              href={SECRETARIAT_INFO.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D4D4D4]"
            >
              Facebook
            </a>
            <span className="text-[#525252]">|</span>
            <a
              href={SECRETARIAT_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D4D4D4]"
            >
              Instagram
            </a>
            <span className="text-[#525252]">|</span>
            <a
              href={SECRETARIAT_INFO.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D4D4D4]"
            >
              YouTube
            </a>
            <span className="text-[#525252]">|</span>
            <a
              href={SECRETARIAT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D4D4D4]"
            >
              WhatsApp Call Center
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
