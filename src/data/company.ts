export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://adiyacahayagemilang.web.id";

export const COMPANY = {
  name: "PT Adiya Cahaya Gemilang",
  shortName: "ACG GRC",
  tagline: "Kontraktor & Produsen GRC Arsitektural",
  description:
    "Spesialis produksi dan pemasangan GRC (Glassfiber Reinforced Concrete) untuk kubah masjid, menara, kaligrafi, krawangan, lisplank, kolom, cladding, dan ornamen interior-eksterior.",
  address: {
    street: "Jl. Raya Jakarta Bogor KM 41 RT.04/04, Kel. Pabuaran, Kec. Cibinong",
    city: "Kab. Bogor",
    province: "Jawa Barat",
    postalCode: "16916",
    full: "Jl. Raya Jakarta Bogor KM 41 RT.04/04, Kel. Pabuaran, Kec. Cibinong, Kab. Bogor 16916",
  },
  contact: {
    whatsappPrimary: "6281514165875",
    whatsappPrimaryDisplay: "0815 1416 5875",
    whatsappSecondary: "6281383533007",
    whatsappSecondaryDisplay: "0813 8353 3007",
    email: "adiyacahayagemilanggrc@gmail.com",
  },
  serviceArea: "Seluruh Indonesia",
  domain: SITE_URL,
  logo: {
    png: "/images/logo/logo.png",
    webp: "/images/logo/logo.webp",
    alt: "Logo PT Adiya Cahaya Gemilang - Kontraktor GRC",
  },
  placeholders: {
    showTestimonials: false,
    showProjectStats: false,
    showCatalogDownload: false,
    testimonials: [] as Array<{ name: string; role: string; quote: string }>,
    projectCount: null as number | null,
    catalogPdfUrl: null as string | null,
  },
} as const;

export function getWhatsAppUrl(message: string, useSecondary = false): string {
  const number = useSecondary
    ? COMPANY.contact.whatsappSecondary
    : COMPANY.contact.whatsappPrimary;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
