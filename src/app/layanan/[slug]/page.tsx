import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { ALL_GALLERY_ITEMS } from "@/data/gallery";
import { COMPANY } from "@/data/company";
import { Breadcrumb } from "@/components/Breadcrumb";
import { QuoteForm } from "@/components/QuoteForm";
import { getSeoMeta } from "@/lib/seo";

const SEO_PATH_MAP: Record<string, string> = {
  "kubah-grc": "/layanan/kubah-grc",
  "menara-masjid": "/layanan/menara-masjid-grc",
  "kaligrafi-krawangan": "/layanan/kaligrafi-krawangan-grc",
  "lisplank-kolom-cladding": "/layanan/lisplank-kolom-cladding-grc",
  "ornamen-interior": "/layanan/ornamen-interior-grc",
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const seo = getSeoMeta(SEO_PATH_MAP[slug] ?? `/layanan/${slug}`);

  return {
    title: seo?.title ?? service.seoTitle,
    description: seo?.description ?? service.metaDescription,
    alternates: { canonical: `/layanan/${service.slug}` },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  const seo = getSeoMeta(SEO_PATH_MAP[slug] ?? `/layanan/${slug}`);

  const relatedPhotos = ALL_GALLERY_ITEMS.filter((item) =>
    service.galleryCategories.includes(item.category)
  ).slice(0, 6);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@type": "GeneralContractor",
      name: COMPANY.name,
      url: COMPANY.domain,
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia",
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <Breadcrumb
        items={[
          { label: "Layanan", href: "/layanan" },
          { label: service.shortTitle },
        ]}
      />

      <div className="grid items-start gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
            Layanan GRC Custom
          </p>
          <h1 className="mt-2 text-4xl font-medium text-[var(--color-navy)] sm:text-5xl">
            {seo?.h1 ?? service.h1}
          </h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-muted)]">
            {service.introParagraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-8 border border-[var(--color-border)] bg-white p-6">
            <h2 className="text-xl font-medium text-[var(--color-navy)]">
              Cakupan Aplikasi Pekerjaan
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-ink)]">
              {service.applications.map((app) => (
                <li key={app} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brass)]" aria-hidden="true" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden border border-[var(--color-border)] bg-white p-2 shadow-xs">
            <img
              src={service.heroImage}
              alt={service.heroAlt}
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </div>

      {relatedPhotos.length > 0 && (
        <section className="mt-16 border-t border-[var(--color-border)] pt-12">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-medium text-[var(--color-navy)]">
                Dokumentasi {service.shortTitle}
              </h2>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Contoh hasil pekerjaan terkait dari portofolio kami.
              </p>
            </div>
            <Link
              href={`/koleksi/${service.galleryCategories[0]}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)] hover:text-[var(--color-brass)]"
            >
              Lihat Semua di Koleksi <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPhotos.map((item) => (
              <figure key={item.id} className="border border-[var(--color-border)] bg-white">
                <img
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <section className="mt-16 border-t border-[var(--color-border)] pt-12">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <h2 className="text-3xl font-medium text-[var(--color-navy)]">
            Konsultasikan Kebutuhan {service.shortTitle} Anda
          </h2>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            Kirimkan perkiraan ukuran atau lokasi proyek untuk mendapatkan estimasi penawaran.
          </p>
        </div>
        <QuoteForm defaultService={service.title} />
      </section>
    </div>
  );
}
