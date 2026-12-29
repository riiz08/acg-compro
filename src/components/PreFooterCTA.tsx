"use client";

import Link from "next/link";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { trackEvent } from "@/lib/analytics";

export function PreFooterCTA() {
  return (
    <section className="bg-[#17181c] py-14 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-brass-light)]">
            Minta Penawaran
          </p>
          <h2 className="mt-2 font-[var(--font-serif)] text-3xl font-medium leading-tight text-white sm:text-4xl">
            Punya rencana kubah atau ornamen GRC?
          </h2>
          <p className="mt-2 text-sm text-white/70">
            Kirim gambar atau ide Anda, kami bantu wujudkan.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={getWhatsAppUrl("Halo PT Adiya Cahaya Gemilang, saya ingin konsultasi rencana proyek GRC.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("klik_whatsapp", { location: "prefooter_cta" })}
            className="inline-flex items-center justify-center rounded-none bg-[var(--color-brass)] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#a37e39]"
          >
            Chat WhatsApp ({COMPANY.contact.whatsappPrimaryDisplay})
          </a>
          <Link
            href="/kontak"
            className="inline-flex items-center justify-center rounded-none border border-white/30 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white/10"
          >
            Kirim Gambar Kerja
          </Link>
        </div>
      </div>
    </section>
  );
}
