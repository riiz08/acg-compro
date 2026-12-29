"use client";

import { MessageCircle } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/data/company";
import { trackEvent } from "@/lib/analytics";

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl("Halo PT Adiya Cahaya Gemilang, saya ingin konsultasi / minta penawaran pekerjaan GRC.")}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("klik_whatsapp", { location: "floating_button" })}
      aria-label={`Chat WhatsApp ${COMPANY.name} (${COMPANY.contact.whatsappPrimaryDisplay})`}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-[#1a7f4c] px-4 py-3 text-sm font-medium text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#15693f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brass)]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden sm:inline">Konsultasi WA</span>
    </a>
  );
}
