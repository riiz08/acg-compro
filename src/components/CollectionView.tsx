import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  getGalleryByCategory,
  getCategoryMeta,
} from "@/data/gallery";
import { Breadcrumb } from "@/components/Breadcrumb";
import { MasonryGallery } from "@/components/MasonryGallery";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/data/company";

export const ITEMS_PER_PAGE = 15;

interface CollectionViewProps {
  categorySlug?: string;
  currentPage: number;
}

export function CollectionView({ categorySlug, currentPage }: CollectionViewProps) {
  const categoryMeta = categorySlug ? getCategoryMeta(categorySlug) : undefined;
  const allItems = getGalleryByCategory(categorySlug);
  const totalPages = Math.max(1, Math.ceil(allItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = allItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const basePath = categorySlug ? `/proyek/${categorySlug}` : "/proyek";
  const pageUrl = (page: number) => (page <= 1 ? basePath : `${basePath}/halaman/${page}`);
  const currentUrl = `${SITE_URL}${pageUrl(safePage)}/`;

  const imageGalleryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: categoryMeta ? categoryMeta.h1 : "Galeri Proyek GRC Kami",
    url: currentUrl,
    image: paginatedItems.map((item) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE_URL}${item.src}`,
      description: item.caption,
    })),
  };

  const breadcrumbItems = categoryMeta
    ? [{ label: "Proyek", href: "/proyek" }, { label: categoryMeta.label }]
    : [{ label: "Proyek" }];

  return (
    <>
      <JsonLd data={imageGalleryJsonLd} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumb items={breadcrumbItems} />

        <header className="mb-8 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
            Proyek
          </p>
          <h1 className="mt-2 text-4xl font-medium text-[var(--color-navy)] sm:text-5xl">
            {categoryMeta ? categoryMeta.h1 : "Galeri Proyek GRC Kami"}
          </h1>

          {categoryMeta ? (
            <div className="mt-4 space-y-3 text-base leading-relaxed text-[var(--color-muted)]">
              {categoryMeta.introParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
              Kumpulan hasil kerja kubah, menara, kaligrafi, krawangan, dan ornamen. Pilih kategori untuk melihat lebih fokus.
            </p>
          )}

          {categoryMeta?.relatedServiceSlug && (
            <Link
              href={`/layanan/${categoryMeta.relatedServiceSlug}`}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)] hover:text-[var(--color-brass)]"
            >
              Lihat Detail Layanan {categoryMeta.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </header>

        {/* Filter Kategori */}
        <nav aria-label="Filter kategori proyek" className="mb-10 flex flex-wrap gap-2">
          <Link
            href="/proyek"
            className={`px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
              !categorySlug
                ? "bg-[var(--color-navy)] text-white"
                : "border border-[var(--color-border)] bg-white text-[var(--color-navy)] hover:border-[var(--color-navy)]"
            }`}
          >
            Semua
          </Link>
          {GALLERY_CATEGORIES.map((cat) => {
            const isActive = categorySlug === cat.slug;
            return (
              <Link
                key={cat.slug}
                href={`/proyek/${cat.slug}`}
                className={`px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                  isActive
                    ? "bg-[var(--color-navy)] text-white"
                    : "border border-[var(--color-border)] bg-white text-[var(--color-navy)] hover:border-[var(--color-navy)]"
                }`}
              >
                {cat.label}
              </Link>
            );
          })}
        </nav>

        {/* Masonry Grid + Lightbox */}
        <MasonryGallery items={paginatedItems} />

        {/* Paginasi URL Nyata */}
        {totalPages > 1 && (
          <nav
            aria-label="Paginasi koleksi"
            className="mt-12 flex items-center justify-center gap-2 border-t border-[var(--color-border)] pt-8"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Link
                key={page}
                href={pageUrl(page)}
                aria-current={page === safePage ? "page" : undefined}
                className={`px-3.5 py-2 text-xs font-semibold ${
                  page === safePage
                    ? "bg-[var(--color-navy)] text-white"
                    : "border border-[var(--color-border)] bg-white text-[var(--color-navy)] hover:border-[var(--color-navy)]"
                }`}
              >
                {page}
              </Link>
            ))}

            {safePage < totalPages && (
              <Link
                href={pageUrl(safePage + 1)}
                className="border border-[var(--color-border)] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)] hover:border-[var(--color-navy)]"
              >
                Berikutnya &rarr;
              </Link>
            )}
          </nav>
        )}
      </div>

      <PreFooterCTA />
    </>
  );
}
