"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { COMPANY } from "@/data/company";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan" },
  { href: "/koleksi", label: "Proyek" },
  { href: "/proses-material", label: "Proses & Material" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-cream)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <img
            src={COMPANY.logo.webp}
            alt={COMPANY.logo.alt}
            width={40}
            height={40}
            className="h-9 w-auto object-contain sm:h-10"
          />
          <span className="font-[var(--font-serif)] text-lg font-semibold tracking-tight text-[var(--color-navy)] sm:text-xl">
            {COMPANY.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b-2 py-1 text-sm font-medium transition-colors ${
                  active
                    ? "border-[var(--color-brass)] text-[var(--color-navy)]"
                    : "border-transparent text-[var(--color-ink)] hover:text-[var(--color-brass)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/kontak"
            className="inline-flex items-center justify-center rounded-none bg-[var(--color-navy)] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[var(--color-navy-dark)]"
          >
            Minta Penawaran
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex items-center justify-center p-2 text-[var(--color-navy)] lg:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi mobile"
          className="border-t border-[var(--color-border)] bg-[var(--color-cream)] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-1.5 text-base font-medium ${
                  isActive(link.href)
                    ? "text-[var(--color-brass)]"
                    : "text-[var(--color-ink)] hover:text-[var(--color-brass)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/kontak"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center bg-[var(--color-navy)] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Minta Penawaran
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
