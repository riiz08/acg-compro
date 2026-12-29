import type { Metadata } from "next";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { Breadcrumb } from "@/components/Breadcrumb";
import { QuoteForm } from "@/components/QuoteForm";
import { getSeoMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { buildOrganizationSchema } from "@/lib/schema";

const seo = getSeoMeta("/kontak");

export const metadata: Metadata = {
  title: seo?.title,
  description: seo?.description,
  alternates: { canonical: "/kontak/" },
};

export default function KontakPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <JsonLd data={buildOrganizationSchema()} />
      <Breadcrumb items={[{ label: "Kontak" }]} />

      <header className="mb-12 max-w-3xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
          Hubungi Kami
        </p>
        <h1 className="mt-2 text-4xl font-medium text-[var(--color-navy)] sm:text-5xl">
          {seo?.h1 ?? "Konsultasi & Permintaan Penawaran"}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
          Berbasis di Cibinong, Bogor. Melayani pengiriman dan pemasangan ke seluruh Indonesia. Silakan hubungi tim kami melalui WhatsApp, email, atau formulir penawaran di bawah ini untuk mendiskusikan kebutuhan proyek GRC Anda.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div className="border border-[var(--color-border)] bg-white p-6">
            <h2 className="text-xl font-medium text-[var(--color-navy)]">
              Informasi Kontak
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-[var(--color-ink)]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brass)]" aria-hidden="true" />
                <div>
                  <span className="block font-medium text-[var(--color-navy)]">Alamat Workshop</span>
                  <span className="text-[var(--color-muted)]">{COMPANY.address.full}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brass)]" aria-hidden="true" />
                <div>
                  <span className="block font-medium text-[var(--color-navy)]">Telepon / WhatsApp</span>
                  <div className="mt-1 flex flex-col gap-1">
                    <a
                      href={getWhatsAppUrl("Halo PT Adiya Cahaya Gemilang, saya ingin konsultasi proyek GRC.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-navy)] hover:text-[var(--color-brass)] hover:underline"
                    >
                      {COMPANY.contact.whatsappPrimaryDisplay} (Utama)
                    </a>
                    <a
                      href={getWhatsAppUrl("Halo PT Adiya Cahaya Gemilang, saya ingin konsultasi proyek GRC.", true)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-muted)] hover:text-[var(--color-navy)] hover:underline"
                    >
                      {COMPANY.contact.whatsappSecondaryDisplay}
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brass)]" aria-hidden="true" />
                <div>
                  <span className="block font-medium text-[var(--color-navy)]">Email</span>
                  <a
                    href={`mailto:${COMPANY.contact.email}`}
                    className="break-all text-[var(--color-muted)] hover:text-[var(--color-navy)] hover:underline"
                  >
                    {COMPANY.contact.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brass)]" aria-hidden="true" />
                <div>
                  <span className="block font-medium text-[var(--color-navy)]">Area Layanan</span>
                  <span className="text-[var(--color-muted)]">{COMPANY.serviceArea}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <QuoteForm compact />
        </div>
      </div>
    </div>
  );
}
