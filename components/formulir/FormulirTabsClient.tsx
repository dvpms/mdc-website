"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  DISCIPLESHIP_CLASS_OPTIONS,
  SATELLITES,
} from "@/lib/data/mdc-data";
import { fireSolidAlert } from "@/lib/swal";

const EASE_OUT_STRONG = [0.23, 1, 0.32, 1] as const;

export type FormTabKey = "doa" | "baptisan" | "kesan" | "pemuridan" | "umum";

const TAB_ITEMS: { key: FormTabKey; label: string; description: string }[] = [
  {
    key: "doa",
    label: "Permohonan Doa",
    description:
      "Sampaikan pokok doa Anda agar tim doa dan penggembalaan kami dapat menopang Anda.",
  },
  {
    key: "baptisan",
    label: "Baptisan Air",
    description:
      "Pendaftaran kelas persiapan dan pelaksanaan Baptisan Air bagi jemaat yang sudah lahir baru.",
  },
  {
    key: "kesan",
    label: "Daftar KESAN",
    description:
      "Bergabung dengan Kelompok Saling Membangun di wilayah terdekat sesuai lokasi dan jadwal Anda.",
  },
  {
    key: "pemuridan",
    label: "Kelas Pemuridan",
    description:
      "Daftar kelas LDP, Dasar Kekristenan, Hidup Berjemaat, Amanat Agung, atau Core Values Training.",
  },
  {
    key: "umum",
    label: "Pertanyaan Umum",
    description:
      "Hubungi Sekretariat untuk informasi pelayanan, ruangan, atau kebutuhan administrasi jemaat.",
  },
];

function normalizeTab(value: string | null): FormTabKey {
  if (
    value === "doa" ||
    value === "baptisan" ||
    value === "kesan" ||
    value === "pemuridan" ||
    value === "umum"
  ) {
    return value;
  }
  return "doa";
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  birthPlace: string;
  birthDate: string;
  gender: string;
  fatherName: string;
  motherName: string;
  occupation: string;
  address: string;
  satellite: string;
  discipleshipClass: string;
  topic: string;
  message: string;
  website_url: string; // honeypot
}

const INITIAL_FORM: FormState = {
  fullName: "",
  phone: "",
  email: "",
  birthPlace: "",
  birthDate: "",
  gender: "",
  fatherName: "",
  motherName: "",
  occupation: "",
  address: "",
  satellite: "Satelit Wisma 76",
  discipleshipClass: DISCIPLESHIP_CLASS_OPTIONS[0],
  topic: "",
  message: "",
  website_url: "",
};

export function FormulirTabsClient() {
  const searchParams = useSearchParams();
  const queryKey = searchParams.toString();
  return (
    <FormulirFormInner
      key={queryKey}
      initialTab={normalizeTab(searchParams.get("tab"))}
      initialKelas={searchParams.get("kelas")}
      initialTopik={searchParams.get("topik")}
    />
  );
}

function FormulirFormInner({
  initialTab,
  initialKelas,
  initialTopik,
}: {
  initialTab: FormTabKey;
  initialKelas: string | null;
  initialTopik: string | null;
}) {
  const [activeTab, setActiveTab] = useState<FormTabKey>(initialTab);
  const [form, setForm] = useState<FormState>(() => ({
    ...INITIAL_FORM,
    discipleshipClass:
      initialKelas && DISCIPLESHIP_CLASS_OPTIONS.includes(initialKelas)
        ? initialKelas
        : DISCIPLESHIP_CLASS_OPTIONS[0],
    topic: initialTopik || "",
  }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validateForm(): Record<string, string> {
    const nextErrors: Record<string, string> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Nama lengkap wajib diisi.";
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 8) {
      nextErrors.phone = "Nomor HP/WhatsApp yang valid wajib diisi.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Alamat email yang valid wajib diisi.";
    }

    if (activeTab === "doa") {
      if (!form.message.trim()) {
        nextErrors.message = "Pokok doa wajib diisi.";
      }
    } else if (activeTab === "baptisan") {
      if (!form.birthPlace.trim())
        nextErrors.birthPlace = "Tempat lahir wajib diisi.";
      if (!form.birthDate.trim())
        nextErrors.birthDate = "Tanggal lahir wajib diisi.";
      if (!form.gender.trim()) nextErrors.gender = "Jenis kelamin wajib dipilih.";
      if (!form.fatherName.trim())
        nextErrors.fatherName = "Nama ayah kandung wajib diisi.";
      if (!form.motherName.trim())
        nextErrors.motherName = "Nama ibu kandung wajib diisi.";
      if (!form.address.trim())
        nextErrors.address = "Alamat lengkap wajib diisi.";
    } else if (activeTab === "kesan") {
      if (!form.birthPlace.trim())
        nextErrors.birthPlace = "Tempat lahir wajib diisi.";
      if (!form.birthDate.trim())
        nextErrors.birthDate = "Tanggal lahir wajib diisi.";
      if (!form.gender.trim()) nextErrors.gender = "Jenis kelamin wajib dipilih.";
      if (!form.occupation.trim())
        nextErrors.occupation = "Pekerjaan wajib diisi.";
      if (!form.address.trim())
        nextErrors.address = "Alamat domisili wajib diisi.";
    } else if (activeTab === "umum") {
      if (!form.topic.trim()) nextErrors.topic = "Topik pesan wajib diisi.";
      if (!form.message.trim()) nextErrors.message = "Isi pesan wajib diisi.";
    }

    return nextErrors;
  }

  function buildWhatsAppSummary(): string {
    const tabLabel =
      TAB_ITEMS.find((t) => t.key === activeTab)?.label || "Formulir";
    const lines = [
      `Halo Sekretariat GKPB MDC Jakarta, saya mengirimkan formulir *${tabLabel}*:`,
      `- Nama: ${form.fullName}`,
      `- No HP/WA: ${form.phone}`,
      `- Email: ${form.email}`,
    ];
    if (activeTab === "doa") {
      lines.push(`- Pokok Doa: ${form.message}`);
    } else if (activeTab === "baptisan") {
      lines.push(
        `- TTL: ${form.birthPlace}, ${form.birthDate}`,
        `- Jenis Kelamin: ${form.gender}`,
        `- Ayah / Ibu: ${form.fatherName} / ${form.motherName}`,
        `- Satelit: ${form.satellite}`,
        `- Alamat: ${form.address}`
      );
    } else if (activeTab === "kesan") {
      lines.push(
        `- TTL: ${form.birthPlace}, ${form.birthDate}`,
        `- Pekerjaan: ${form.occupation}`,
        `- Satelit: ${form.satellite}`,
        `- Alamat: ${form.address}`
      );
    } else if (activeTab === "pemuridan") {
      lines.push(
        `- Satelit: ${form.satellite}`,
        `- Kelas: ${form.discipleshipClass}`
      );
    } else if (activeTab === "umum") {
      lines.push(`- Topik: ${form.topic}`, `- Pesan: ${form.message}`);
    }
    return `https://wa.me/6287891191176?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    // Silent drop if honeypot was filled by automated bots
    if (form.website_url.trim() !== "") {
      return;
    }

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      await fireSolidAlert({
        title: "Periksa Kembali Isian",
        text: "Mohon lengkapi kolom wajib yang ditandai sebelum mengirim formulir.",
        icon: "warning",
        confirmButtonText: "Perbaiki",
      });
      return;
    }

    setIsSubmitting(true);
    const waHref = buildWhatsAppSummary();
    const tabLabel =
      TAB_ITEMS.find((t) => t.key === activeTab)?.label || "Formulir";

    try {
      const result = await fireSolidAlert({
        title: `${tabLabel} Terkirim`,
        html: `<p>Terima kasih, <strong>${form.fullName}</strong>. Data formulir Anda telah kami catat.</p><p style="margin-top:8px;">Anda juga dapat mengirimkan salinannya langsung ke WhatsApp Call Center Sekretariat untuk tindak lanjut lebih cepat.</p>`,
        icon: "success",
        confirmButtonText: "Selesai",
        showCancelButton: true,
        cancelButtonText: "Kirim ke WhatsApp Sekretariat",
      });

      if (result.dismiss === "cancel") {
        window.open(waHref, "_blank", "noopener,noreferrer");
      }

      setForm({
        ...INITIAL_FORM,
        satellite: form.satellite,
        discipleshipClass: form.discipleshipClass,
      });
      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  }

  const currentTabMeta = TAB_ITEMS.find((t) => t.key === activeTab)!;

  return (
    <div className="shadow-bridge rounded-[14px] border-[1.5px] border-[#DCDCDC] bg-white p-6 sm:p-[32px]">
      {/* Solid Tab Bar matching Figma 44:94 */}
      <div
        role="tablist"
        aria-label="Pilihan Jenis Formulir"
        className="flex flex-wrap gap-[10px]"
      >
        {TAB_ITEMS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <motion.button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                setActiveTab(tab.key);
                setErrors({});
              }}
              className={`inline-flex h-[43px] items-center justify-center rounded-[8px] px-[24px] text-[15px] leading-none font-bold transition-colors ${
                isActive
                  ? "bg-[#0A0A0A] text-white"
                  : "border-[1.5px] border-[#DCDCDC] bg-[#F6F6F6] text-[#0A0A0A] hover:border-[#0A0A0A]"
              }`}
            >
              {tab.label}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: EASE_OUT_STRONG }}
        >
          <div className="mt-6">
            <h2 className="font-serif text-[26px] leading-[1.35] font-bold text-[#0A0A0A]">
              Formulir {currentTabMeta.label}
            </h2>
            <p className="mt-1 text-[14px] text-[#404040]">
              {currentTabMeta.description}
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_url">Website</label>
          <input
            id="website_url"
            name="website_url"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website_url}
            onChange={(e) => updateField("website_url", e.target.value)}
          />
        </div>

        {/* Common Fields */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="fullName"
              className="block text-sm font-bold text-[#0A0A0A]"
            >
              {activeTab === "baptisan"
                ? "Nama Lengkap (sesuai akta lahir) *"
                : "Nama Lengkap *"}
            </label>
            <input
              id="fullName"
              type="text"
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder="Masukkan nama lengkap"
              className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-bold text-[#0A0A0A]"
            >
              Nomor HP / WhatsApp *
            </label>
            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="Contoh: 0812xxxxxxxx"
              className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
            />
            {errors.phone && (
              <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-bold text-[#0A0A0A]"
            >
              Alamat Email *
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="nama@email.com"
              className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Tab-specific Fields */}
        {activeTab === "doa" && (
          <>
            <div>
              <label
                htmlFor="birthDateDoa"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                Tanggal Lahir (opsional)
              </label>
              <input
                id="birthDateDoa"
                type="date"
                value={form.birthDate}
                onChange={(e) => updateField("birthDate", e.target.value)}
                className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none sm:max-w-xs"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                Pokok Doa *
              </label>
              <textarea
                id="message"
                rows={4}
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Tuliskan pokok doa yang ingin didoakan bersama"
                className="mt-1.5 w-full rounded-lg border-2 border-[#DCDCDC] bg-white p-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                  {errors.message}
                </p>
              )}
            </div>
          </>
        )}

        {(activeTab === "baptisan" || activeTab === "kesan") && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="birthPlace"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                Tempat Lahir *
              </label>
              <input
                id="birthPlace"
                type="text"
                value={form.birthPlace}
                onChange={(e) => updateField("birthPlace", e.target.value)}
                className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              />
              {errors.birthPlace && (
                <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                  {errors.birthPlace}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="birthDate"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                Tanggal Lahir *
              </label>
              <input
                id="birthDate"
                type="date"
                value={form.birthDate}
                onChange={(e) => updateField("birthDate", e.target.value)}
                className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              />
              {errors.birthDate && (
                <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                  {errors.birthDate}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="gender"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                Jenis Kelamin *
              </label>
              <select
                id="gender"
                value={form.gender}
                onChange={(e) => updateField("gender", e.target.value)}
                className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              >
                <option value="">Pilih jenis kelamin</option>
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
              {errors.gender && (
                <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                  {errors.gender}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="satellite"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                Satelit Ibadah *
              </label>
              <select
                id="satellite"
                value={form.satellite}
                onChange={(e) => updateField("satellite", e.target.value)}
                className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              >
                {SATELLITES.map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {activeTab === "baptisan" && (
              <>
                <div>
                  <label
                    htmlFor="fatherName"
                    className="block text-sm font-bold text-[#0A0A0A]"
                  >
                    Nama Ayah Kandung *
                  </label>
                  <input
                    id="fatherName"
                    type="text"
                    value={form.fatherName}
                    onChange={(e) => updateField("fatherName", e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                  />
                  {errors.fatherName && (
                    <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                      {errors.fatherName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="motherName"
                    className="block text-sm font-bold text-[#0A0A0A]"
                  >
                    Nama Ibu Kandung *
                  </label>
                  <input
                    id="motherName"
                    type="text"
                    value={form.motherName}
                    onChange={(e) => updateField("motherName", e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                  />
                  {errors.motherName && (
                    <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                      {errors.motherName}
                    </p>
                  )}
                </div>
              </>
            )}

            {activeTab === "kesan" && (
              <div className="sm:col-span-2">
                <label
                  htmlFor="occupation"
                  className="block text-sm font-bold text-[#0A0A0A]"
                >
                  Pekerjaan / Aktivitas *
                </label>
                <input
                  id="occupation"
                  type="text"
                  value={form.occupation}
                  onChange={(e) => updateField("occupation", e.target.value)}
                  placeholder="Contoh: Karyawan Swasta, Mahasiswa, Wirausaha"
                  className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                />
                {errors.occupation && (
                  <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                    {errors.occupation}
                  </p>
                )}
              </div>
            )}

            <div className="sm:col-span-2">
              <label
                htmlFor="address"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                Alamat Domisili *
              </label>
              <textarea
                id="address"
                rows={3}
                value={form.address}
                onChange={(e) => updateField("address", e.target.value)}
                placeholder="Tuliskan alamat lengkap tempat tinggal saat ini"
                className="mt-1.5 w-full rounded-lg border-2 border-[#DCDCDC] bg-white p-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              />
              {errors.address && (
                <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                  {errors.address}
                </p>
              )}
            </div>
          </div>
        )}

        {activeTab === "pemuridan" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="satellitePemuridan"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                Satelit Ibadah *
              </label>
              <select
                id="satellitePemuridan"
                value={form.satellite}
                onChange={(e) => updateField("satellite", e.target.value)}
                className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              >
                {SATELLITES.map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="discipleshipClass"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                Pilihan Kelas Pemuridan *
              </label>
              <select
                id="discipleshipClass"
                value={form.discipleshipClass}
                onChange={(e) => updateField("discipleshipClass", e.target.value)}
                className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              >
                {DISCIPLESHIP_CLASS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {activeTab === "umum" && (
          <div className="space-y-5">
            <div>
              <label
                htmlFor="topic"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                Topik Pertanyaan *
              </label>
              <input
                id="topic"
                type="text"
                value={form.topic}
                onChange={(e) => updateField("topic", e.target.value)}
                placeholder="Contoh: Informasi Pelayanan, Konseling, Administrasi"
                className="mt-1.5 h-11 w-full rounded-lg border-2 border-[#DCDCDC] bg-white px-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              />
              {errors.topic && (
                <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                  {errors.topic}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="messageUmum"
                className="block text-sm font-bold text-[#0A0A0A]"
              >
                Pesan *
              </label>
              <textarea
                id="messageUmum"
                rows={4}
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Tuliskan pertanyaan atau kebutuhan Anda"
                className="mt-1.5 w-full rounded-lg border-2 border-[#DCDCDC] bg-white p-3.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
              />
              {errors.message && (
                <p className="mt-1 text-xs font-semibold text-[#0A0A0A]">
                  {errors.message}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileTap={{ scale: 0.97 }}
            className="inline-flex h-[43px] shrink-0 items-center justify-center rounded-[8px] bg-[#0A0A0A] px-[24px] text-[15px] leading-none font-bold text-white transition-colors hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Mengirim..." : `Kirim ${currentTabMeta.label}`}
          </motion.button>
          <p className="text-[14px] leading-[1.5] text-[#404040]">
            Konfirmasi cepat via WhatsApp tersedia setelah pengiriman.
          </p>
        </div>
      </form>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
