export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SatelliteSchedule {
  label: string;
  time: string;
  services: string[];
  note?: string;
}

export interface SatelliteFaq {
  question: string;
  answer: string;
}

export interface SatelliteInfo {
  slug: "wisma-76" | "bekasi" | "serpong";
  name: string;
  regionBadge: string;
  shortName: string;
  area: string;
  venue: string;
  address: string;
  addressCardLines: string[];
  phones: string[];
  hasWhatsappOnly?: boolean;
  image: string;
  homeTimeLine: string;
  lokasiTimeLine: string;
  summaryTime: string;
  serviceTags: string[];
  schedules: SatelliteSchedule[];
  onlineStreamNote?: string;
  mapsEmbedUrl: string;
  mapsExternalUrl: string;
  visitorNote: string;
  faqs: SatelliteFaq[];
}

export interface FirstTimeGuideItem {
  title: string;
  description: string;
  href?: string;
}

export interface PmvItem {
  eyebrow: string;
  description: string;
}

export interface HistoryMilestone {
  year: string;
  description: string;
}

export interface ChiefValue {
  title: string;
  description: string;
}

export interface ElderInfo {
  name: string;
  role: string;
  image: string;
}

export interface FaithStatement {
  title: string;
  description: string;
}

export interface DiscipleshipStage {
  step: string;
  title: string;
  previewDescription: string;
  description: string;
  defaultClassOption: string;
}

export interface MinistryInfo {
  slug: string;
  name: string;
  segment: string;
  image: string;
  description: string;
}

export interface ChurchEventItem {
  id: string;
  title: string;
  category: string;
  satelliteSlug: "all" | "wisma-76" | "bekasi" | "serpong";
  locationLabel: string;
  scheduleLabel: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface BankAccountInfo {
  title: string;
  category: string;
  accountNumber: string;
  bankName: string;
  accountHolder: string;
  purpose: string;
}

export interface WhatsOnSlide {
  id: string;
  badge: string;
  title: string;
  image: string;
  lead: string;
  bullets: string[];
  primaryCta: { label: string; href: string; external?: boolean };
  secondaryCta?: { label: string; href: string; external?: boolean };
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Lokasi & Jadwal", href: "/lokasi" },
  { label: "Pemuridan", href: "/pemuridan" },
  { label: "Pelayanan & KESAN", href: "/pelayanan" },
  { label: "Acara", href: "/acara" },
  { label: "Persembahan", href: "/persembahan" },
];

export const SECRETARIAT_INFO = {
  churchName: "GKPB Fajar Kemuliaan (Keluarga MDC Jakarta)",
  shortName: "GKPB MDC Jakarta",
  address: "Wisma 76, Lt. 25, Jl. S. Parman Kav. 76, Slipi, Jakarta Barat 11410",
  phones: ["+62 21 536 900 33", "+62 21 536 900 55"],
  whatsappNumberDisplay: "+62 878 911 911 76",
  whatsappUrl:
    "https://wa.me/6287891191176?text=Halo%20MDC%20Jakarta%2C%20saya%20ingin%20bertanya.",
  whatsappNote: "(Mohon sertakan nama pengirim)",
  hours: [
    { day: "Selasa - Jumat", time: "09.00 - 17.00 WIB" },
    { day: "Sabtu", time: "09.00 - 14.00 WIB" },
    { day: "Minggu", time: "Sesuai Jam Ibadah" },
    { day: "Senin", time: "Tutup" },
  ],
  socials: {
    instagram: "https://www.instagram.com/mdcjakarta",
    starkidzInstagram: "https://www.instagram.com/starkidzmdc",
    youtube: "https://www.youtube.com/@MDCJAKARTA",
    facebook: "https://www.facebook.com/mdc.jakarta",
    ibadahHarian: "https://ibadahharian.net/",
  },
};

export const SATELLITES: SatelliteInfo[] = [
  {
    slug: "wisma-76",
    name: "Satelit Wisma 76",
    regionBadge: "SATELIT JAKARTA BARAT",
    shortName: "Wisma 76",
    area: "Jakarta Barat",
    venue: "MDC Hall Jakarta",
    address:
      "MDC Hall Jakarta, Wisma 76 Lt. 26, Jl. Letjen S. Parman Kav. 76, Slipi, Jakarta Barat",
    addressCardLines: [
      "MDC Hall Jakarta, Wisma 76 Lt. 26",
      "Jl. S. Parman Kav. 76, Slipi, Jakarta Barat",
    ],
    phones: ["+62 21 536 900 33", "+62 21 536 900 55"],
    image: "/images/mdc/ibadah-wisma76.jpg",
    homeTimeLine: "Ibadah 1: 10.00 WIB",
    lokasiTimeLine: "Minggu 10.00 WIB",
    summaryTime: "Minggu 10.00 WIB",
    serviceTags: ["Ibadah Umum", "Starkidz", "Teens gabung Umum"],
    schedules: [
      {
        label: "Ibadah 1",
        time: "10.00 WIB",
        services: ["Ibadah Umum", "Ibadah Starkidz (anak 1-12 tahun)"],
        note: "Tersedia Ibadah Umum dan Ibadah Starkidz (anak 1-12 tahun). Untuk Ibadah Teens, remaja bergabung dengan Ibadah Umum.",
      },
    ],
    onlineStreamNote: "Tersedia siaran langsung di kanal YouTube @MDCJAKARTA.",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Wisma+76+Slipi+Jakarta+Barat&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapsExternalUrl:
      "https://www.google.com/maps/search/?api=1&query=MDC%20Hall%20Jakarta%2C%20Wisma%2076%2C%20Jl.%20Letjen%20S.%20Parman%20Kav.%2076%2C%20Slipi%2C%20Jakarta%20Barat",
    visitorNote:
      "Masuk melalui lobi utama Wisma 76, gunakan lift menuju Lantai 26 (MDC Hall). Tim penyambut kami siap membantu check-in anak ke kelas Starkidz.",
    faqs: [
      {
        question: "1. Apakah ibadah terbuka untuk umum?",
        answer:
          "Ya, seluruh ibadah di Satelit Wisma 76 terbuka untuk umum. Anda dan keluarga dipersilakan hadir tanpa perlu pendaftaran terlebih dahulu.",
      },
      {
        question: "2. Jam berapa Ibadah Minggu di Satelit Wisma 76?",
        answer:
          "Ibadah Minggu di Satelit Wisma 76 dilaksanakan pukul 10.00 WIB di MDC Hall, Wisma 76 Lantai 26, Jl. Letjen S. Parman Kav. 76, Slipi, Jakarta Barat.",
      },
      {
        question: "3. Apakah tersedia ibadah untuk anak dan remaja?",
        answer:
          "Tersedia kelas Ibadah Starkidz untuk anak usia 1-12 tahun pada pukul 10.00 WIB. Untuk remaja (Teens), ibadah bergabung bersama Ibadah Umum di MDC Hall.",
      },
      {
        question: "4. Apakah saya bisa menonton ibadah secara online?",
        answer:
          "Ya, Ibadah Minggu pukul 10.00 WIB dari MDC Hall Wisma 76 juga disiarkan secara langsung melalui kanal resmi YouTube @MDCJAKARTA.",
      },
      {
        question: "5. Bagaimana cara bergabung dalam komunitas kecil (KESAN)?",
        answer:
          "Anda dapat mendaftar melalui menu Formulir & Kontak pada tab Daftar KESAN atau menghubungi WhatsApp Call Center di +62 878 911 911 76.",
      },
    ],
  },
  {
    slug: "bekasi",
    name: "Satelit Bekasi",
    regionBadge: "SATELIT BEKASI TIMUR",
    shortName: "Bekasi",
    area: "Bekasi Timur",
    venue: "Graha MDC Bekasi",
    address:
      "Graha MDC Bekasi, Ruko Bekasi Jaya Plaza Blok A No. 9, Jl. Ir. H. Juanda, Bekasi Timur",
    addressCardLines: [
      "Graha MDC Bekasi, Ruko Bekasi Jaya Plaza Blok A No. 9, Jl. Ir. H. Juanda",
    ],
    phones: ["+62 21 88 00 791", "+62 21 8800 541"],
    image: "/images/mdc/ibadah-bekasi.jpg",
    homeTimeLine: "Ibadah 1: 07.30 WIB  |  Ibadah 2: 10.00 WIB",
    lokasiTimeLine: "Minggu 07.30 & 10.00 WIB",
    summaryTime: "Minggu 07.30 & 10.00 WIB",
    serviceTags: ["Ibadah Umum", "Teens (10.00)", "Starkidz (10.00)"],
    schedules: [
      {
        label: "Ibadah 1",
        time: "07.30 WIB",
        services: ["Ibadah Umum"],
      },
      {
        label: "Ibadah 2",
        time: "10.00 WIB",
        services: [
          "Ibadah Umum",
          "Ibadah Teens (SMP & SMA)",
          "Ibadah Starkidz (anak 1-12 tahun)",
        ],
        note: "Tersedia Ibadah Umum di kedua sesi. Kelas Ibadah Teens (SMP & SMA) dan Starkidz (anak 1-12 tahun) dibuka pada Ibadah 2 pukul 10.00 WIB.",
      },
    ],
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Ruko+Bekasi+Jaya+Plaza+Jl.+Ir.+H.+Juanda+Bekasi+Timur&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapsExternalUrl:
      "https://www.google.com/maps/search/?api=1&query=Graha+MDC+Bekasi+Ruko+Bekasi+Jaya+Plaza+Blok+A+No+9+Bekasi+Timur",
    visitorNote:
      "Tersedia area parkir di kawasan Ruko Bekasi Jaya Plaza. Jika membawa anak atau remaja, hadirilah sesi Ibadah 2 pukul 10.00 WIB agar seluruh keluarga dapat beribadah sesuai kelas usia.",
    faqs: [
      {
        question: "1. Apakah ibadah terbuka untuk umum?",
        answer:
          "Ya, Ibadah Minggu di Graha MDC Bekasi terbuka untuk umum bagi seluruh jemaat dan tamu baru.",
      },
      {
        question: "2. Jam berapa Ibadah Minggu di Satelit Bekasi?",
        answer:
          "Tersedia dua sesi ibadah setiap hari Minggu: Ibadah 1 pukul 07.30 WIB dan Ibadah 2 pukul 10.00 WIB.",
      },
      {
        question: "3. Apakah tersedia ibadah untuk anak dan remaja?",
        answer:
          "Ya, Ibadah Starkidz (anak usia 1-12 tahun) dan Ibadah Teens (remaja SMP & SMA) tersedia pada sesi Ibadah 2 pukul 10.00 WIB.",
      },
      {
        question: "4. Apakah saya bisa menonton ibadah secara online?",
        answer:
          "Anda dapat menyaksikan siaran langsung Ibadah Minggu MDC Jakarta setiap pukul 10.00 WIB melalui kanal YouTube @MDCJAKARTA.",
      },
      {
        question: "5. Bagaimana cara bergabung dalam komunitas kecil (KESAN)?",
        answer:
          "Silakan isi formulir pada halaman Formulir & Kontak tab Daftar KESAN untuk terhubung dengan kelompok sel terdekat di wilayah Bekasi.",
      },
    ],
  },
  {
    slug: "serpong",
    name: "Satelit Serpong",
    regionBadge: "SATELIT BSD SERPONG",
    shortName: "Serpong",
    area: "BSD, Tangerang Selatan",
    venue: "Casa Gracia BSD",
    address:
      "Casa Gracia BSD, Jl. Taman Kota Barat Lot III No. 6A, Bumi Serpong Damai",
    addressCardLines: [
      "Casa Gracia BSD, Jl. Taman Kota Barat Lot III No. 6A, Bumi Serpong Damai",
    ],
    phones: [],
    hasWhatsappOnly: true,
    image: "/images/mdc/ibadah-serpong.jpg",
    homeTimeLine: "Ibadah 1: 07.30 WIB  |  Ibadah 2: 10.00 WIB",
    lokasiTimeLine: "Minggu 07.30 & 10.00 WIB",
    summaryTime: "Minggu 07.30 & 10.00 WIB",
    serviceTags: ["Ibadah Umum", "Teens (10.00)", "Starkidz (10.00)"],
    schedules: [
      {
        label: "Ibadah 1",
        time: "07.30 WIB",
        services: ["Ibadah Umum"],
      },
      {
        label: "Ibadah 2",
        time: "10.00 WIB",
        services: [
          "Ibadah Umum",
          "Ibadah Teens (SMP & SMA)",
          "Ibadah Starkidz (anak 1-12 tahun)",
        ],
        note: "Ibadah 1 melayani Ibadah Umum pukul 07.30 WIB. Kelas Ibadah Teens (SMP & SMA) dan Starkidz (anak 1-12 tahun) dibuka pada Ibadah 2 pukul 10.00 WIB.",
      },
    ],
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Casa+Gracia+BSD+Taman+Kota+Barat+Serpong&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapsExternalUrl:
      "https://www.google.com/maps/search/?api=1&query=Casa+Gracia+BSD+Jl.+Taman+Kota+Barat+Lot+III+No.+6A+BSD",
    visitorNote:
      "Beribadah di Casa Gracia BSD dengan suasana keluarga yang hangat. Tim penyambut kami siap membantu Anda dan mendaftarkan anak ke kelas Starkidz pada sesi 10.00 WIB.",
    faqs: [
      {
        question: "1. Apakah ibadah terbuka untuk umum?",
        answer:
          "Ya, ibadah di Satelit Serpong terbuka bagi siapa saja yang ingin bersekutu dan bertumbuh bersama.",
      },
      {
        question: "2. Jam berapa Ibadah Minggu di Satelit Serpong?",
        answer:
          "Ibadah Minggu di Casa Gracia BSD dilaksanakan dua kali: Ibadah 1 pukul 07.30 WIB dan Ibadah 2 pukul 10.00 WIB.",
      },
      {
        question: "3. Apakah tersedia ibadah untuk anak dan remaja?",
        answer:
          "Ya, kelas Ibadah Starkidz (anak usia 1-12 tahun) dan Ibadah Teens (SMP & SMA) tersedia pada Ibadah 2 pukul 10.00 WIB.",
      },
      {
        question: "4. Apakah saya bisa menonton ibadah secara online?",
        answer:
          "Ibadah online MDC Jakarta disiarkan setiap Minggu pukul 10.00 WIB melalui kanal resmi YouTube @MDCJAKARTA.",
      },
      {
        question: "5. Bagaimana cara bergabung dalam komunitas kecil (KESAN)?",
        answer:
          "Anda dapat mendaftar melalui Formulir & Kontak tab Daftar KESAN atau menghubungi Call Center WhatsApp +62 878 911 911 76.",
      },
    ],
  },
];

export const FIRST_TIME_GUIDE: FirstTimeGuideItem[] = [
  {
    title: "Akses Gedung & Parkir",
    description:
      "Tersedia area parkir di Wisma 76, Ruko Bekasi Jaya Plaza, dan Casa Gracia BSD. Tim usher siap mengarahkan Anda ke ruang ibadah.",
  },
  {
    title: "Kelas Anak Starkidz & Teens",
    description:
      "Anak usia 1-12 tahun dilayani di kelas Starkidz. Remaja SMP-SMA bergabung di Ibadah Teens (10.00 WIB).",
  },
  {
    title: "Suasana Ibadah & Pakaian",
    description:
      "Anda bebas mengenakan pakaian rapi dan sopan (kasual atau semi-formal).",
  },
  {
    title: "Bantuan Call Center WA",
    description:
      "Butuh informasi sebelum datang? Hubungi +62 878 911 911 76 melalui WhatsApp.",
    href: "https://wa.me/6287891191176",
  },
];

export const PMV_CARDS: PmvItem[] = [
  {
    eyebrow: "PURPOSE",
    description:
      "Membangun kehidupan kristiani yang bermakna dalam diri semua orang.",
  },
  {
    eyebrow: "MISSION",
    description:
      "Memuridkan semua orang agar menjadi serupa dengan Kristus (Berdamai, Bertumbuh, Berdampak).",
  },
  {
    eyebrow: "VISION",
    description: "Terbentuknya jemaat Kristus yang memberkati semua bangsa.",
  },
];

export const HISTORY_TIMELINE: HistoryMilestone[] = [
  {
    year: "1988",
    description:
      "Dimulai oleh Alm. Pdt. Jerimia Rim sebagai perintisan pelayanan di Jakarta.",
  },
  {
    year: "11 Juni 1989",
    description:
      "Ibadah perdana GKPB Fajar Kemuliaan dihadiri sekitar 150 jemaat.",
  },
  {
    year: "2007",
    description:
      "Bertransformasi menjadi Keluarga MDC Jakarta dan merintis gereja di Jabodetabek.",
  },
  {
    year: "2026",
    description:
      "Melayani di 3 Satelit (Wisma 76, Bekasi, Serpong) bersama 5 Penatua jemaat.",
  },
];

export const CHIEF_VALUES: ChiefValue[] = [
  {
    title: "C - Christ-centered",
    description: "Kristus sebagai pusat hidup",
  },
  {
    title: "H - Humility",
    description: "Kerendahan hati melayani",
  },
  {
    title: "I - Integrity",
    description: "Kejujuran dan ketulusan",
  },
  {
    title: "E - Excellence",
    description: "Memberi yang terbaik",
  },
  {
    title: "F - Family",
    description: "Keluarga rohani yang hangat",
  },
];

export const ELDERS: ElderInfo[] = [
  {
    name: "Pdt. S. Lukito Budihardjo",
    role: "Penatua",
    image: "/images/mdc/penatua-lb.png",
  },
  {
    name: "Pdt. Tonny Swardi",
    role: "Penatua",
    image: "/images/mdc/penatua-ts.png",
  },
  {
    name: "Pdt. Tommy Simanjuntak",
    role: "Penatua",
    image: "/images/mdc/penatua-teas.png",
  },
  {
    name: "Pdt. Yosef Mario",
    role: "Penatua",
    image: "/images/mdc/penatua-ym.png",
  },
  {
    name: "Pdt. Edward Nikijuluw",
    role: "Penatua",
    image: "/images/mdc/penatua-en.png",
  },
];

export const FAITH_STATEMENTS: FaithStatement[] = [
  {
    title: "1. Allah Tritunggal",
    description:
      "Percaya kepada Allah yang Esa dalam tiga pribadi: Bapa, Putra, dan Roh Kudus.",
  },
  {
    title: "2. Yesus Kristus",
    description:
      "Anak Allah yang tunggal, lahir dari perawan Maria, wafat di salib, bangkit, dan naik ke surga.",
  },
  {
    title: "3. Roh Kudus",
    description:
      "Pribadi Allah yang menyertai, memperbarui, dan memperlengkapi orang percaya.",
  },
  {
    title: "4. Alkitab",
    description:
      "Firman Allah yang diilhamkan sepenuhnya dan menjadi otoritas tertinggi iman dan hidup.",
  },
  {
    title: "5. Gereja",
    description:
      "Tubuh Kristus yang kudus dan am, dipanggil untuk bersekutu dan memberitakan Injil.",
  },
  {
    title: "6. Kebangkitan & Hidup Kekal",
    description:
      "Pengharapan akan kedatangan Kristus kembali dan kehidupan kekal bersama Allah.",
  },
];

export const DISCIPLESHIP_STAGES: DiscipleshipStage[] = [
  {
    step: "01. BERDAMAI",
    title: "Kelas Lebih Dari Pemenang (LDP)",
    previewDescription:
      "Mengalami pemulihan dan kepastian keselamatan di dalam Kristus sebagai fondasi iman.",
    description:
      "Langkah awal mengenal kasih Tuhan, mengalami pemulihan, dan membangun dasar iman yang kuat.",
    defaultClassOption: "Lebih Dari Pemenang (LDP)",
  },
  {
    step: "02. BERTUMBUH",
    title: "Dasar Kekristenan (DK) & Hidup Berjemaat (HB)",
    previewDescription:
      "Memahami kebenaran Firman Tuhan dan bertumbuh bersama keluarga rohani di KESAN.",
    description:
      "Memahami pengajaran Alkitab serta bertumbuh dalam persekutuan keluarga rohani KESAN.",
    defaultClassOption: "Dasar Kekristenan (DK)",
  },
  {
    step: "03. BERDAMPAK",
    title: "Amanat Agung & Core Values Training (CVT)",
    previewDescription:
      "Memperlengkapi jemaat untuk melayani dan menjadi berkat bagi kota dan bangsa.",
    description:
      "Diperlengkapi melayani Tuhan dan menjadi berkat nyata di tengah keluarga, pekerjaan, dan masyarakat.",
    defaultClassOption: "Amanat Agung",
  },
];

export const DISCIPLESHIP_CLASS_OPTIONS: string[] = [
  "Lebih Dari Pemenang (LDP)",
  "Dasar Kekristenan (DK)",
  "Hidup Berjemaat (HB)",
  "Amanat Agung",
  "Core Values Training (CVT)",
];

export const MINISTRIES: MinistryInfo[] = [
  {
    slug: "starkidz",
    name: "Starkidz",
    segment: "Anak Usia 1-12 Tahun",
    image: "/images/mdc/ministry-starkidz.jpg",
    description:
      "Pelayanan anak meliputi Nursery-KG (Baby, Pre-school, K1-K2) dan Primary (usia 7-12 tahun).",
  },
  {
    slug: "mdc-youth",
    name: "MDC Youth",
    segment: "Remaja SMP & SMA",
    image: "/images/mdc/ministry-youth.jpg",
    description:
      "Wadah pembinaan remaja melalui ibadah kreatif, olahraga/futsal/dance, serta orientasi jurusan kuliah.",
  },
  {
    slug: "sahabat-setia",
    name: "Sahabat Setia",
    segment: "Senior Usia >55 Tahun",
    image: "/images/mdc/ministry-sahabatsetia.jpg",
    description:
      "Persekutuan khusus jemaat senior dengan ibadah bulanan yang hangat dan membangun.",
  },
  {
    slug: "vmm",
    name: "VMM (Vibrant Men's)",
    segment: "Pelayanan Kaum Pria",
    image: "/images/mdc/ministry-vmm.jpg",
    description:
      "Membangun karakter pria Kristen yang bertanggung jawab berdasarkan 7 komitmen utama.",
  },
  {
    slug: "shine",
    name: "SHINE",
    segment: "Pelayanan Kaum Wanita",
    image: "/images/mdc/ministry-shine.jpg",
    description:
      "Sweet-Humble-Industrious-Noble-Excellent: komunitas wanita untuk berbagi dan saling menguatkan.",
  },
  {
    slug: "ring",
    name: "RING",
    segment: "Pelayanan Keluarga",
    image: "/images/mdc/ministry-ring.jpg",
    description:
      "Responsible, Intimate, Noble and Godly bagi pasangan pasca-nikah, termasuk Retreat INTIMATE (>5 thn menikah).",
  },
];

export const FEATURED_NATAL_EVENT = {
  badge: "MINGGU, 13 DESEMBER 2026",
  title: "Perayaan Natal MDC Jakarta: Jesus For Everyone",
  image: "/images/mdc/natal-2026.jpg",
  sessions: [
    {
      slug: "wisma-76" as const,
      line: "Wisma 76 Lt. 26: 15.00 & 18.30 WIB",
    },
    {
      slug: "bekasi" as const,
      line: "Graha MDC Bekasi Lt. 1: 09.00, 12.00 & 15.00 WIB",
    },
    {
      slug: "serpong" as const,
      line: "Casa Gracia Serpong Lt. 3: 16.00 WIB",
    },
  ],
};

export const WHATS_ON_SLIDES: WhatsOnSlide[] = [
  {
    id: "natal-2026",
    badge: "MINGGU, 13 DESEMBER 2026",
    title: "Perayaan Natal MDC Jakarta: Jesus For Everyone",
    image: "/images/mdc/natal-2026.jpg",
    lead: "Jadwal Perayaan Natal di 3 Satelit:",
    bullets: [
      "Wisma 76 Lt. 26: 15.00 & 18.30 WIB",
      "Graha MDC Bekasi Lt. 1: 09.00, 12.00 & 15.00 WIB",
      "Casa Gracia Serpong Lt. 3: 16.00 WIB",
    ],
    primaryCta: { label: "Info Lengkap Acara", href: "/acara" },
    secondaryCta: {
      label: "Ibadah Online YouTube",
      href: SECRETARIAT_INFO.socials.youtube,
      external: true,
    },
  },
  {
    id: "kesan-keluarga",
    badge: "KOMUNITAS KELUARGA ROHANI",
    title: "KESAN: Kelompok Saling Membangun",
    image: "/images/mdc/ibadah-wisma76.jpg",
    lead: "3 Pilar Komunitas Sel Keluarga MDC Jakarta:",
    bullets: [
      "Saling membangun dalam kasih dan doa bersama",
      "Mengembangkan karunia rohani dalam keluarga kecil",
      "Menjangkau keluar membawa terang Kristus",
    ],
    primaryCta: { label: "Daftar Bergabung KESAN", href: "/formulir?tab=kesan" },
    secondaryCta: { label: "Pelayanan & KESAN", href: "/pelayanan#kesan" },
  },
  {
    id: "ibadah-minggu-satelit",
    badge: "SETIAP MINGGU · 3 SATELIT",
    title: "Ibadah Raya Minggu & Siaran Online",
    image: "/images/mdc/ibadah-serpong.jpg",
    lead: "Satu keluarga rohani yang beribadah di tiga lokasi:",
    bullets: [
      "Satelit Wisma 76 (Slipi): Minggu 10.00 WIB",
      "Satelit Bekasi Timur: Minggu 07.30 & 10.00 WIB",
      "Satelit Serpong (BSD): Minggu 07.30 & 10.00 WIB",
    ],
    primaryCta: { label: "Jadwal & Peta Lokasi", href: "/lokasi" },
    secondaryCta: {
      label: "Tonton di YouTube",
      href: SECRETARIAT_INFO.socials.youtube,
      external: true,
    },
  },
];

export const BANK_ACCOUNTS: BankAccountInfo[] = [
  {
    title: "Rekening Persembahan",
    category: "Persembahan",
    accountNumber: "084-6655-888",
    bankName: "BCA Cab. Wisma Asia",
    accountHolder: "Gereja Kristen Perjanjian Baru",
    purpose: "Persembahan umum dan ucapan syukur jemaat.",
  },
  {
    title: "Rekening Perpuluhan",
    category: "Perpuluhan",
    accountNumber: "178-300-8002",
    bankName: "BCA Cab. Wisma Asia",
    accountHolder: "Gereja Kristen Perjanjian Baru",
    purpose: "Perpuluhan jemaat untuk mendukung pelayanan gereja.",
  },
  {
    title: "Rekening Diakonia",
    category: "Diakonia",
    accountNumber: "084-9115-911",
    bankName: "BCA Cab. Wisma Asia",
    accountHolder: "Gereja Kristen Perjanjian Baru",
    purpose: "Pelayanan kasih dan bantuan sosial bagi yang membutuhkan.",
  },
  {
    title: "Rekening Misi",
    category: "Misi",
    accountNumber: "084-5511-999",
    bankName: "BCA Cab. Wisma Asia",
    accountHolder: "Gereja Kristen Perjanjian Baru",
    purpose: "Dukungan pengutusan dan perintisan pelayanan misi.",
  },
];

export const QRIS_INFO = {
  merchantName: "GKPB MDC Jakarta",
  image: "/images/mdc/qris-mdc.jpg",
  supportedApps: ["OVO", "GoPay", "LinkAja", "DANA"],
};
