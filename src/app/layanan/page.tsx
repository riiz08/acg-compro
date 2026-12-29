import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { getSeoMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { buildServiceSchema } from "@/lib/schema";
import { SITE_URL } from "@/data/company";

const seo = getSeoMeta("/layanan");

export const metadata: Metadata = {
  title: seo?.title,
  description: seo?.description,
  alternates: { canonical: "/layanan/" },
};

const SERVICE_TAGS: Record<string, string> = {
  "kubah-grc": "EXTERIOR",
  "menara-masjid": "EXTERIOR",
  "kaligrafi-krawangan": "EXTERIOR · INTERIOR",
  "lisplank-kolom-cladding": "EXTERIOR",
  "ornamen-interior": "INTERIOR",
};

export default function LayananIndexPage() {
  const serviceSchema = buildServiceSchema({
    name: seo?.h1 ?? "Layanan GRC Exterior & Interior",
    description: seo?.description ?? "",
    url: `${SITE_URL}/layanan/`,
  });

  return (
    <>
      <JsonLd data={serviceSchema} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "Layanan" }]} />

        <header className="mb-14 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
            Layanan
          </p>
          <h1 className="mt-2 text-4xl font-medium text-[var(--color-navy)] sm:text-5xl">
            {seo?.h1 ?? "Layanan GRC untuk exterior & interior"}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
            Dari kubah masjid hingga ornamen interior, semua dibuat custom sesuai desain dan dikirim dalam modul siap pasang.
          </p>
        </header>

        <div className="space-y-16">
          {SERVICES.map((service, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <article
                key={service.slug}
                className="grid items-center gap-8 border-b border-[var(--color-border)] pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`lg:col-span-6 ${imageFirst ? "lg:order-1" : "lg:order-2"}`}>
                  <div className="overflow-hidden bg-neutral-100">
                    <img
                      src={service.heroImage}
                      alt={service.heroAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${imageFirst ? "lg:order-2" : "lg:order-1"}`}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-brass)]">
                    {SERVICE_TAGS[service.slug] ?? "GRC CUSTOM"}
                  </p>
                  <h2 className="mt-2 text-3xl font-medium text-[var(--color-navy)]">
                    {service.shortTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
                    {service.summary}
                  </p>
                  <Link
                    href={`/layanan/${service.slug}`}
                    className="mt-6 inline-flex items-center justify-center border border-[var(--color-navy)]/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)] transition-colors hover:border-[var(--color-navy)]"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Navy Design & Building Banner */}
      <section className="bg-[var(--color-navy)] py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass-light)]">
              Layanan
            </p>
            <h2 className="mt-1.5 text-3xl font-medium text-white">
              Design &amp; Building
            </h2>
            <p className="mt-2 text-sm text-white/75">
              Selain produksi GRC, kami menerima renovasi dan bangun baru, dari perencanaan sampai pemasangan.
            </p>
          </div>
          <Link
            href="/kontak"
            className="inline-flex items-center justify-center bg-[var(--color-brass)] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#a37e39]"
          >
            Konsultasikan Proyek
          </Link>
        </div>
      </section>

      <PreFooterCTA />
    </>
  );
}
