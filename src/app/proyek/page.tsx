import type { Metadata } from "next";
import { CollectionView } from "@/components/CollectionView";
import { getSeoMeta } from "@/lib/seo";

const seo = getSeoMeta("/proyek");

export const metadata: Metadata = {
  title: seo?.title,
  description: seo?.description,
  alternates: { canonical: "/proyek/" },
};

export default function KoleksiPage() {
  return <CollectionView currentPage={1} />;
}
