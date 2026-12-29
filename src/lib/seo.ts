import seoMeta from "../../seo/seo-meta.json";

export interface SeoMetaEntry {
  path: string;
  title: string;
  description: string;
  h1: string;
}

const SEO_ENTRIES = seoMeta as SeoMetaEntry[];

export function getSeoMeta(path: string): SeoMetaEntry | undefined {
  return SEO_ENTRIES.find((entry) => entry.path === path);
}
