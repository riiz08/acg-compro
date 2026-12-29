import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_GALLERY_ITEMS } from "@/data/gallery";
import { CollectionView, ITEMS_PER_PAGE } from "@/components/CollectionView";

interface PageProps {
  params: Promise<{ page: string }>;
}

export function generateStaticParams() {
  const totalPages = Math.max(1, Math.ceil(ALL_GALLERY_ITEMS.length / ITEMS_PER_PAGE));
  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, i) => ({
    page: String(i + 2),
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Koleksi Proyek GRC - Halaman ${page} | PT Adiya Cahaya Gemilang`,
    description: `Dokumentasi hasil pekerjaan GRC PT Adiya Cahaya Gemilang halaman ${page}.`,
    alternates: { canonical: `/proyek/halaman/${page}/` },
  };
}

export default async function KoleksiPaginatedPage({ params }: PageProps) {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 1) notFound();

  return <CollectionView currentPage={pageNum} />;
}
