"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";

interface MasonryGalleryProps {
  items: GalleryItem[];
}

export function MasonryGallery({ items }: MasonryGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const close = useCallback(() => setSelectedIndex(null), []);
  const prev = useCallback(() => {
    setSelectedIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
  }, [items.length]);
  const next = useCallback(() => {
    setSelectedIndex((i) => (i === null ? null : (i + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, close, prev, next]);

  if (items.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-[var(--color-muted)]">
        Belum ada foto pada kategori ini.
      </p>
    );
  }

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((item, idx) => (
          <figure key={item.id} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative block w-full overflow-hidden bg-neutral-100 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brass)]"
              aria-label={`Perbesar foto: ${item.caption}`}
            >
              <img
                src={item.src}
                alt={item.caption}
                width={item.width ?? undefined}
                height={item.height ?? undefined}
                loading={idx < 4 ? "eager" : "lazy"}
                className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 top-3 rounded-full bg-[var(--color-navy)]/80 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100"
              >
                <ZoomIn className="h-4 w-4" />
              </span>
            </button>
            <figcaption className="pt-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">
                {item.category.replace("-", " ")}
              </p>
              {(item.projectName || item.location) && (
                <p className="mt-0.5 text-xs text-[var(--color-navy)]">
                  {[item.projectName, item.location].filter(Boolean).join(" — ")}
                </p>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Tutup lightbox"
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 sm:left-6"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 sm:right-6"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="max-h-[90vh] max-w-4xl overflow-hidden bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.src}
              alt={activeItem.caption}
              className="mx-auto max-h-[76vh] w-auto max-w-full bg-neutral-900 object-contain"
            />
            <div className="px-5 py-3.5">
              <p className="font-medium text-[var(--color-navy)]">{activeItem.caption}</p>
              {(activeItem.projectName || activeItem.location) && (
                <p className="mt-0.5 text-sm text-[var(--color-muted)]">
                  {[activeItem.projectName, activeItem.location].filter(Boolean).join(" — ")}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
