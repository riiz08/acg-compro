import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GALLERY_CATEGORIES, getCategoryMeta } from "@/data/gallery";
import { CollectionView } from "@/components/CollectionView";

interface PageProps {
  params: Promise<{ kategori: string }>;
}

export function generateStaticParams() {
  return GALLERY_CATEGORIES.map((c) => ({ kategori: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { kategori } = await params;
  const meta = getCategoryMeta(kategori);
  if (!meta) return {};

  return {
    title: meta.seoTitle,
    description: meta.metaDescription,
    alternates: { canonical: `/proyek/${meta.slug}/` },
  };
}

export default async function KoleksiKategoriPage({ params }: PageProps) {
  const { kategori } = await params;
  const meta = getCategoryMeta(kategori);
  if (!meta) notFound();

  return <CollectionView categorySlug={kategori} currentPage={1} />;
}
