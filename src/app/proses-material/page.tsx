import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PreFooterCTA } from "@/components/PreFooterCTA";

export const metadata: Metadata = {
  title: "Proses Produksi & Material GRC | PT Adiya Cahaya Gemilang",
  description:
    "Mengenal komposisi material GRC (Glassfiber Reinforced Concrete) dan tahapan produksi hingga pemasangan di PT Adiya Cahaya Gemilang, Cibinong, Bogor.",
  alternates: { canonical: "/proses-material" },
};

const STEPS = [
  {
    step: "01",
    title: "Konsultasi & Gambar Kerja",
    desc: "Pembahasan kebutuhan desain, ukuran, kondisi struktur rangka, serta pembacaan gambar kerja arsitek atau sketsa awal dari DKM/pemilik proyek.",
  },
  {
    step: "02",
    title: "Pembuatan Master Cetakan",
    desc: "Pembuatan cetakan (molding) custom di workshop Cibinong sesuai profil, motif kaligrafi, krawangan, atau segmen kubah yang disepakati.",
  },
  {
    step: "03",
    title: "Pencetakan Panel GRC",
    desc: "Pengecoran campuran semen, agregat halus, dan serat kaca tahan alkali untuk menghasilkan panel yang kuat, ringan, dan presisi.",
  },
  {
    step: "04",
    title: "Pengiriman & Pemasangan",
    desc: "Mobilisasi panel ke lokasi proyek di seluruh Indonesia, pemasangan pada rangka, perapian sambungan, hingga siap finishing cat.",
  },
];

export default function ProsesMaterialPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "Proses & Material" }]} />

        <header className="mb-12 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass)]">
            Standar Kerja
          </p>
          <h1 className="mt-2 text-4xl font-medium text-[var(--color-navy)] sm:text-5xl">
            Proses Produksi &amp; Material GRC
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
            Glassfiber Reinforced Concrete (GRC) adalah material komposit berbasis semen yang diperkuat dengan serat kaca tahan alkali. Material ini dirancang untuk menghasilkan elemen arsitektural yang lebih ringan dibanding beton konvensional, namun tetap kokoh dan tahan terhadap perubahan cuaca tropis.
          </p>
        </header>

        <section className="mb-14 grid gap-8 border border-[var(--color-border)] bg-white p-7 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-medium text-[var(--color-navy)] sm:text-3xl">
              Mengapa Memilih Material GRC?
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[var(--color-ink)]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brass)]" aria-hidden="true" />
                <span>Bobot lebih ringan dibanding cor beton konvensional sehingga mengurangi beban struktur atap dan rangka.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brass)]" aria-hidden="true" />
                <span>Presisi tinggi untuk bentuk lengkung kubah, profil lisplank, kaligrafi, dan pola krawangan berlubang.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brass)]" aria-hidden="true" />
                <span>Tahan terhadap panas matahari, hujan, dan kelembapan, serta tidak lapuk atau berkarat.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brass)]" aria-hidden="true" />
                <span>Diproduksi di workshop sehingga kualitas lebih terkontrol dan pekerjaan di lokasi lebih cepat.</span>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-5">
            <img
              src="/images/photos/material/material-01.jpg"
              alt="Material dan panel GRC di workshop PT Adiya Cahaya Gemilang"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-8 text-3xl font-medium text-[var(--color-navy)]">
            Tahapan Pengerjaan
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item) => (
              <div key={item.step} className="border border-[var(--color-border)] bg-white p-6">
                <span className="font-[var(--font-serif)] text-3xl font-medium text-[var(--color-brass)]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-xl font-medium text-[var(--color-navy)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/koleksi/proses-pemasangan"
            className="inline-flex items-center gap-2 bg-[var(--color-navy)] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[var(--color-navy-dark)]"
          >
            Lihat Dokumentasi Pemasangan <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/kontak"
            className="inline-flex items-center gap-2 border border-[var(--color-border)] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-navy)] hover:border-[var(--color-navy)]"
          >
            Konsultasi Proyek
          </Link>
        </div>
      </div>

      <PreFooterCTA />
    </>
  );
}
