import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  GALLERY_CATEGORIES,
  getCategoryMeta,
  getGalleryByCategory,
} from "@/data/gallery";
import { CollectionView, ITEMS_PER_PAGE } from "@/components/CollectionView";

interface PageProps {
  params: Promise<{ kategori: string; page: string }>;
}

export function generateStaticParams() {
  const params: Array<{ kategori: string; page: string }> = [];
  for (const cat of GALLERY_CATEGORIES) {
    const items = getGalleryByCategory(cat.slug);
    const totalPages = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE));
    for (let p = 1; p <= totalPages; p++) {
      params.push({ kategori: cat.slug, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { kategori, page } = await params;
  const meta = getCategoryMeta(kategori);
  if (!meta) return {};

  return {
    title: `${meta.label} - Halaman ${page} | PT Adiya Cahaya Gemilang`,
    description: `${meta.metaDescription} (Halaman ${page})`,
    alternates: { canonical: `/koleksi/${meta.slug}/halaman/${page}` },
  };
}

export default async function KoleksiKategoriPaginatedPage({ params }: PageProps) {
  const { kategori, page } = await params;
  const meta = getCategoryMeta(kategori);
  const pageNum = Number(page);
  if (!meta || !Number.isInteger(pageNum) || pageNum < 1) notFound();

  return <CollectionView categorySlug={kategori} currentPage={pageNum} />;
}
