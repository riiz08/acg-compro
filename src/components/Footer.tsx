import Link from "next/link";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { SERVICES } from "@/data/services";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#17181c] text-white/90">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <span className="block font-[var(--font-serif)] text-xl font-semibold text-white">
              {COMPANY.name}
            </span>
            <p className="text-xs leading-relaxed text-white/65">
              {COMPANY.description}
            </p>
          </div>

          <div>
            <h3 className="mb-3 font-[var(--font-serif)] text-base font-semibold text-white">
              Layanan GRC
            </h3>
            <ul className="space-y-2 text-xs text-white/70">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/layanan/${s.slug}`} className="hover:text-[var(--color-brass-light)]">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-[var(--font-serif)] text-base font-semibold text-white">
              Informasi
            </h3>
            <ul className="space-y-2 text-xs text-white/70">
              <li>
                <Link href="/proyek" className="hover:text-[var(--color-brass-light)]">
                  Koleksi Proyek
                </Link>
              </li>
              <li>
                <Link href="/proses-material" className="hover:text-[var(--color-brass-light)]">
                  Proses &amp; Material
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="hover:text-[var(--color-brass-light)]">
                  Tentang Perusahaan
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-[var(--color-brass-light)]">
                  Kontak &amp; Penawaran
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-[var(--font-serif)] text-base font-semibold text-white">
              Workshop &amp; Kontak
            </h3>
            <ul className="space-y-2.5 text-xs text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-brass-light)]" aria-hidden="true" />
                <span>{COMPANY.address.full}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-brass-light)]" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <a
                    href={getWhatsAppUrl("Halo PT Adiya Cahaya Gemilang, saya ingin konsultasi proyek GRC.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--color-brass-light)]"
                  >
                    {COMPANY.contact.whatsappPrimaryDisplay} (Utama)
                  </a>
                  <a
                    href={getWhatsAppUrl("Halo PT Adiya Cahaya Gemilang, saya ingin konsultasi proyek GRC.", true)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--color-brass-light)]"
                  >
                    {COMPANY.contact.whatsappSecondaryDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--color-brass-light)]" aria-hidden="true" />
                <a href={`mailto:${COMPANY.contact.email}`} className="break-all hover:text-[var(--color-brass-light)]">
                  {COMPANY.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--color-brass-light)]" aria-hidden="true" />
                <span>Area Layanan: {COMPANY.serviceArea}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>&copy; {currentYear} {COMPANY.name} Â· Cibinong, Bogor</p>
          <p className="mt-1 sm:mt-0">
            {COMPANY.contact.whatsappPrimaryDisplay} Â· {COMPANY.contact.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
