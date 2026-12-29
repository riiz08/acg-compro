import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { GALLERY_CATEGORIES } from "@/data/gallery";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/layanan",
    "/koleksi",
    "/proses-material",
    "/tentang",
    "/kontak",
  ].map((route) => ({
    url: `${baseUrl}${route}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${baseUrl}/layanan/${s.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const collectionRoutes = GALLERY_CATEGORIES.map((c) => ({
    url: `${baseUrl}/koleksi/${c.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...collectionRoutes];
}
