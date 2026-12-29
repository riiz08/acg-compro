import type { Metadata } from "next";
import { CollectionView } from "@/components/CollectionView";

export const metadata: Metadata = {
  title: "Koleksi Proyek & Galeri GRC | PT Adiya Cahaya Gemilang",
  description:
    "Galeri foto hasil pekerjaan GRC PT Adiya Cahaya Gemilang: kubah masjid, menara, kaligrafi, krawangan, lisplank, kolom, dan ornamen interior.",
  alternates: { canonical: "/koleksi" },
};

export default function KoleksiPage() {
  return <CollectionView currentPage={1} />;
}
