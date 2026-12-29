import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Globe, ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { getSeoMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { buildOrganizationSchema } from "@/lib/schema";

const seo = getSeoMeta("/tentang");

export const metadata: Metadata = {
  title: seo?.title,
  description: seo?.description,
  alternates: { canonical: "/tentang/" },
};

export default function TentangPage() {
  return (
    <>
      <JsonLd data={buildOrganizationSchema()} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "Tentang Perusahaan" }]} />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
              Profil Perusahaan
            </p>
            <h1 className="mt-2 text-4xl font-medium text-[var(--color-navy)] sm:text-5xl">
              {seo?.h1 ?? COMPANY.name}
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--color-muted)]">
              <p>
                {COMPANY.name} adalah perusahaan kontraktor dan produsen elemen arsitektural berbahan Glassfiber Reinforced Concrete (GRC). Berbasis di Cibinong, Bogor. Melayani pengiriman dan pemasangan ke seluruh Indonesia.
              </p>
              <p>
                Kami berfokus pada pengerjaan kubah masjid GRC, menara masjid, panel kaligrafi dan krawangan, lisplank, selubung kolom, cladding fasad, serta ornamen interior dan eksterior secara custom sesuai kebutuhan proyek.
              </p>
              <p>
                Dengan workshop produksi mandiri di Cibinong, kami melayani konsultasi desain, pembuatan cetakan, produksi panel, pengiriman, hingga pemasangan di lokasi proyek untuk arsitek, kontraktor, pengurus DKM, yayasan, pondok pesantren, dan pemilik bangunan di seluruh Indonesia.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border border-[var(--color-border)] bg-white p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)]">
                  <MapPin className="h-4 w-4 text-[var(--color-brass)]" aria-hidden="true" />
                  Alamat Workshop
                </div>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{COMPANY.address.full}</p>
              </div>
              <div className="border border-[var(--color-border)] bg-white p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)]">
                  <Globe className="h-4 w-4 text-[var(--color-brass)]" aria-hidden="true" />
                  Area Layanan
                </div>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{COMPANY.serviceArea}</p>
              </div>
            </div>

            {COMPANY.placeholders.showProjectStats && COMPANY.placeholders.projectCount && (
              <div className="mt-8">{/* Akan ditampilkan jika data riil tersedia */}</div>
            )}
            {COMPANY.placeholders.showTestimonials && COMPANY.placeholders.testimonials.length > 0 && (
              <div className="mt-8">{/* Akan ditampilkan jika data testimoni riil tersedia */}</div>
            )}

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/layanan"
                className="inline-flex items-center gap-2 bg-[var(--color-navy)] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[var(--color-navy-dark)]"
              >
                Lihat Layanan Kami <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/kontak"
                className="inline-flex items-center gap-2 border border-[var(--color-border)] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)] hover:border-[var(--color-navy)]"
              >
                Hubungi Kami
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-[var(--color-border)] bg-white p-2 shadow-xs">
              <img
                src="/images/photos/masjid-lengkap/masjid-lengkap-05.jpg"
                alt="Masjid dengan kubah dan menara GRC oleh PT Adiya Cahaya Gemilang"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <PreFooterCTA />
    </>
  );
}
