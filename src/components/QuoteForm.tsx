"use client";

import { useState, FormEvent } from "react";
import { Send, Mail, CheckCircle2 } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { trackEvent } from "@/lib/analytics";

interface QuoteFormProps {
  defaultService?: string;
  compact?: boolean;
}

const SERVICE_OPTIONS = [
  "Kubah GRC",
  "Menara Masjid GRC",
  "Kaligrafi & Krawangan GRC",
  "Lisplank, Kolom & Cladding GRC",
  "Ornamen Interior / Eksterior GRC",
  "Paket Masjid Lengkap",
  "Lainnya / Custom",
];

export function QuoteForm({ defaultService = "Kubah GRC", compact = false }: QuoteFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("Pemilik Proyek / DKM / Yayasan");
  const [service, setService] = useState(defaultService);
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const buildMessage = () => {
    const lines = [
      `Halo ${COMPANY.name}, saya ingin meminta penawaran pekerjaan GRC:`,
      `- Nama: ${name}`,
      `- No. HP/WA: ${phone}`,
      `- Peran: ${role}`,
      `- Jenis Pekerjaan: ${service}`,
      location ? `- Lokasi Proyek: ${location}` : null,
      notes ? `- Catatan/Ukuran: ${notes}` : null,
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (honeypot.trim() !== "") return;

    const message = buildMessage();
    trackEvent("submit_form", { service, role });
    trackEvent("klik_whatsapp", { location: "quote_form", service });
    setSubmitted(true);
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const handleEmailFallback = () => {
    if (honeypot.trim() !== "") return;
    const subject = encodeURIComponent(`Permintaan Penawaran ${service} - ${name || "Proyek Baru"}`);
    const body = encodeURIComponent(buildMessage());
    trackEvent("submit_form", { service, role, channel: "email" });
    window.location.href = `mailto:${COMPANY.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`border border-[var(--color-border)] bg-white p-6 shadow-xs sm:p-8 ${
        compact ? "" : "mx-auto max-w-2xl"
      }`}
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Jangan isi kolom ini</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="q-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)]">
            Nama Lengkap <span className="text-red-600">*</span>
          </label>
          <input
            id="q-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Bpk. Ahmad / Studio Arsitektur"
            className="w-full border border-[var(--color-border)] bg-[var(--color-cream)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/60 focus:border-[var(--color-navy)] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="q-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)]">
            Nomor WhatsApp <span className="text-red-600">*</span>
          </label>
          <input
            id="q-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="08xx xxxx xxxx"
            className="w-full border border-[var(--color-border)] bg-[var(--color-cream)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/60 focus:border-[var(--color-navy)] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="q-role" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)]">
            Peran Anda
          </label>
          <select
            id="q-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border border-[var(--color-border)] bg-[var(--color-cream)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-navy)] focus:outline-none"
          >
            <option value="Pemilik Proyek / DKM / Yayasan">Pemilik Proyek / DKM / Yayasan</option>
            <option value="Arsitek / Desainer Interior">Arsitek / Desainer Interior</option>
            <option value="Kontraktor / Pelaksana">Kontraktor / Pelaksana</option>
          </select>
        </div>

        <div>
          <label htmlFor="q-service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)]">
            Jenis Pekerjaan GRC
          </label>
          <select
            id="q-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full border border-[var(--color-border)] bg-[var(--color-cream)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-navy)] focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="q-location" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)]">
            Lokasi Proyek (Kota / Kabupaten)
          </label>
          <input
            id="q-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Contoh: Cibinong, Kab. Bogor"
            className="w-full border border-[var(--color-border)] bg-[var(--color-cream)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/60 focus:border-[var(--color-navy)] focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="q-notes" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)]">
            Keterangan / Perkiraan Ukuran (Opsional)
          </label>
          <textarea
            id="q-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ceritakan kebutuhan desain, diameter kubah, tinggi menara, atau lampirkan info gambar kerja saat chat."
            className="w-full border border-[var(--color-border)] bg-[var(--color-cream)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/60 focus:border-[var(--color-navy)] focus:outline-none"
          />
        </div>
      </div>

      {submitted && (
        <div className="mt-4 flex items-center gap-2 bg-emerald-50 p-3 text-sm text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Pesan penawaran telah disiapkan dan diarahkan ke WhatsApp kami.</span>
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 bg-[var(--color-navy)] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[var(--color-navy-dark)]"
        >
          <Send className="h-4 w-4 text-[var(--color-brass-light)]" aria-hidden="true" />
          Kirim via WhatsApp
        </button>
        <button
          type="button"
          onClick={handleEmailFallback}
          className="inline-flex items-center justify-center gap-2 border border-[var(--color-border)] bg-[var(--color-cream)] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)] transition-colors hover:bg-[var(--color-cream-dark)]"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Kirim via Email
        </button>
      </div>
    </form>
  );
}
