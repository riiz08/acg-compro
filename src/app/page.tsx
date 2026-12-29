import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { SERVICES } from "@/data/services";
import { getFeaturedGalleryItems } from "@/data/gallery";
import { QuoteForm } from "@/components/QuoteForm";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { getSeoMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { buildOrganizationSchema, buildWebsiteSchema } from "@/lib/schema";

const seo = getSeoMeta("/");

export const metadata: Metadata = {
  title: seo?.title,
  description: seo?.description,
  alternates: { canonical: "/" },
};

const SERVICE_TAGS: Record<string, string> = {
  "kubah-grc": "EXTERIOR",
  "menara-masjid": "EXTERIOR",
  "kaligrafi-krawangan": "EXTERIOR Â· INTERIOR",
  "lisplank-kolom-cladding": "EXTERIOR",
  "ornamen-interior": "INTERIOR",
};

const PROCESS_STEPS = [
  { num: "01", title: "Konsultasi & desain", desc: "Diskusi kebutuhan dan motif." },
  { num: "02", title: "Rangka & cetakan", desc: "Rangka dan moulding disiapkan." },
  { num: "03", title: "Pencetakan", desc: "Dilepas dari cetakan terkontrol." },
  { num: "04", title: "Pematangan & finishing", desc: "Dimatangkan dan dirapikan." },
  { num: "05", title: "Kirim & pasang", desc: "Tiap komponen diberi kode." },
];

export default function HomePage() {
  const featuredPhotos = getFeaturedGalleryItems(8);

  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <JsonLd data={buildWebsiteSchema()} />
      {/* Hero Section */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-cream)] py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
              Kontraktor GRC Â· Cibinong, Bogor
            </p>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-tight text-[var(--color-navy)] sm:text-5xl lg:text-[54px]">
              {seo?.h1 ?? "Kubah & ornamen GRC, dicetak presisi."}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[var(--color-muted)]">
              Spesialis kubah, menara, kaligrafi, krawangan, lisplank, dan ornamen untuk eksterior dan interior. Berbasis di Cibinong, Bogor. Melayani pengiriman dan pemasangan ke seluruh Indonesia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="#form-penawaran"
                className="inline-flex items-center justify-center bg-[var(--color-navy)] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[var(--color-navy-dark)]"
              >
                Minta Penawaran
              </a>
              <Link
                href="/proyek"
                className="inline-flex items-center justify-center border border-[var(--color-navy)]/30 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)] transition-colors hover:border-[var(--color-navy)]"
              >
                Lihat Proyek
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 hidden h-full w-full border border-[var(--color-brass)]/40 sm:block"
              />
              <img
                src="/images/photos/masjid-lengkap/masjid-lengkap-01.png"
                alt="Masjid dengan kubah dan menara GRC oleh PT Adiya Cahaya Gemilang"
                width={1124}
                height={1200}
                fetchPriority="high"
                className="relative aspect-[4/3] w-full object-cover shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Strip Highlights */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-cream)] py-6">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 text-center sm:px-6 md:grid-cols-4 lg:px-8">
          <div>
            <p className="font-[var(--font-serif)] text-xl font-semibold text-[var(--color-navy)]">
              Custom
            </p>
            <p className="mt-0.5 text-xs text-[var(--color-muted)]">motif &amp; kaligrafi</p>
          </div>
          <div>
            <p className="font-[var(--font-serif)] text-xl font-semibold text-[var(--color-navy)]">
              Exterior + Interior
            </p>
            <p className="mt-0.5 text-xs text-[var(--color-muted)]">kubah, fasad &amp; mihrab</p>
          </div>
          <div>
            <p className="font-[var(--font-serif)] text-xl font-semibold text-[var(--color-navy)]">
              Design &amp; Building
            </p>
            <p className="mt-0.5 text-xs text-[var(--color-muted)]">produksi hingga pasang</p>
          </div>
          <div>
            <p className="font-[var(--font-serif)] text-xl font-semibold text-[var(--color-navy)]">
              Seluruh Indonesia
            </p>
            <p className="mt-0.5 text-xs text-[var(--color-muted)]">workshop Cibinong, Bogor</p>
          </div>
        </div>
      </section>

      {/* Lingkup Pekerjaan GRC (3x2 Grid) */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-cream)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
            Layanan
          </p>
          <h2 className="mt-1.5 text-3xl font-medium text-[var(--color-navy)] sm:text-4xl">
            Lingkup pekerjaan GRC
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <article
                key={service.slug}
                className="flex flex-col border border-[var(--color-border)] bg-white"
              >
                <div className="aspect-[16/10] overflow-hidden bg-neutral-100">
                  <img
                    src={service.heroImage}
                    alt={service.heroAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-brass)]">
                      {SERVICE_TAGS[service.slug] ?? "GRC CUSTOM"}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-medium text-[var(--color-navy)]">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                      {service.summary}
                    </p>
                  </div>
                  <Link
                    href={`/layanan/${service.slug}`}
                    className="mt-5 inline-block text-xs font-semibold text-[var(--color-navy)] underline-offset-4 hover:text-[var(--color-brass)] hover:underline"
                  >
                    Lihat layanan &rarr;
                  </Link>
                </div>
              </article>
            ))}

            {/* 6th Card: Design & Building */}
            <article className="flex flex-col justify-between bg-[#17181c] p-8 text-white">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-brass-light)]">
                  Layanan
                </p>
                <h3 className="mt-2 text-2xl font-medium text-white">
                  Design &amp; Building
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Renovasi atau bangun baru, dari perencanaan desain hingga produksi dan pemasangan di lokasi.
                </p>
              </div>
              <Link
                href="/kontak"
                className="mt-6 inline-block text-xs font-semibold text-[var(--color-brass-light)] underline-offset-4 hover:underline"
              >
                Konsultasikan &rarr;
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Hasil Kerja yang Bicara (Masonry) */}
      <section className="border-b border-[var(--color-border)] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
                Proyek Pilihan
              </p>
              <h2 className="mt-1.5 text-3xl font-medium text-[var(--color-navy)] sm:text-4xl">
                Hasil kerja yang bicara
              </h2>
            </div>
            <Link
              href="/proyek"
              className="inline-flex items-center justify-center border border-[var(--color-navy)]/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)] transition-colors hover:border-[var(--color-navy)]"
            >
              Lihat Semua Proyek
            </Link>
          </div>

          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {featuredPhotos.map((item) => (
              <Link
                key={item.id}
                href={`/proyek/${item.category}`}
                className="group mb-5 block break-inside-avoid"
              >
                <div className="overflow-hidden bg-neutral-100">
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                  {item.category.replace("-", " ")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dua Jalur Audiens */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-cream)] py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
              Untuk Arsitek &amp; Desainer
            </p>
            <h2 className="mt-2 text-2xl font-medium text-[var(--color-navy)] sm:text-3xl">
              Kami produksi dari gambar kerja Anda
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              Spesifikasi, proses fabrikasi, dan kemampuan custom motif sebagai referensi desain proyek Anda.
            </p>
            <Link
              href="/kontak"
              className="mt-5 inline-block text-xs font-semibold text-[var(--color-navy)] underline-offset-4 hover:text-[var(--color-brass)] hover:underline"
            >
              Kirim gambar kerja &rarr;
            </Link>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
              Untuk Pemilik Proyek
            </p>
            <h2 className="mt-2 text-2xl font-medium text-[var(--color-navy)] sm:text-3xl">
              Dari ide sampai terpasang
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
              Masjid, ponpes, yayasan, rumah, atau ruko klasik: konsultasi cepat dan estimasi awal melalui WhatsApp.
            </p>
            <a
              href={getWhatsAppUrl("Halo PT Adiya Cahaya Gemilang, saya dari DKM/pemilik proyek ingin konsultasi.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-xs font-semibold text-[var(--color-navy)] underline-offset-4 hover:text-[var(--color-brass)] hover:underline"
            >
              Chat WhatsApp ({COMPANY.contact.whatsappPrimaryDisplay}) &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Proses Kerja (Navy 5-Step) */}
      <section className="bg-[var(--color-navy)] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass-light)]">
            Proses Kerja
          </p>
          <h2 className="mt-1.5 text-3xl font-medium text-white sm:text-4xl">
            Dari cetakan hingga terpasang
          </h2>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((s) => (
              <div key={s.num} className="border-t border-white/20 pt-5">
                <span className="font-[var(--font-serif)] text-2xl font-medium text-[var(--color-brass-light)]">
                  {s.num}
                </span>
                <h3 className="mt-3 text-lg font-medium text-white">{s.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/70">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Footer CTA */}
      <PreFooterCTA />

      {/* Form Penawaran */}
      <section id="form-penawaran" className="bg-[var(--color-cream)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
              Konsultasi &amp; Penawaran
            </p>
            <h2 className="mt-1.5 text-3xl font-medium text-[var(--color-navy)] sm:text-4xl">
              Ajukan Permintaan Penawaran
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
              Isi ringkasan kebutuhan proyek Anda di bawah ini. Pesan akan langsung diteruskan ke WhatsApp tim kami ({COMPANY.contact.whatsappPrimaryDisplay}) atau email resmi perusahaan.
            </p>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
