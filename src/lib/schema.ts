import { COMPANY, SITE_URL } from "@/data/company";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": ORGANIZATION_ID,
    name: COMPANY.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/favicon/android-chrome-512x512.png`,
    description: COMPANY.description,
    telephone: `+${COMPANY.contact.whatsappPrimary}`,
    email: COMPANY.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.province,
      postalCode: COMPANY.address.postalCode,
      addressCountry: "ID",
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia",
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: COMPANY.name,
    url: `${SITE_URL}/`,
    publisher: {
      "@id": ORGANIZATION_ID,
    },
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    url: params.url,
    provider: {
      "@id": ORGANIZATION_ID,
    },
    areaServed: {
      "@type": "Country",
      name: "Indonesia",
    },
  };
}
