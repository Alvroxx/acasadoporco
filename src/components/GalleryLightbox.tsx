"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { SiteDictionary } from "@/data/content";
import { assetPath } from "@/lib/asset";
import { Reveal } from "./Reveal";

interface GalleryLightboxProps {
  atmosphere: SiteDictionary["atmosphere"];
}

export function GalleryLightbox({ atmosphere }: GalleryLightboxProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const photos = atmosphere.photos;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, photos.length]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      id="galeria"
      className="relative bg-[#14100E] py-24 sm:py-32 border-t border-[#C5A059]/12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C5A059]">
                {atmosphere.eyebrow}
              </p>
              <h2 className="mt-4 font-editorial text-4xl font-light leading-[1.08] text-[#F4EFE6] sm:text-5xl">
                {atmosphere.title}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F4EFE6]/70 sm:text-[15px]">
              {atmosphere.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Editorial Asymmetric Magazine Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Feature Wide Photo */}
          {photos[0] && (
            <Reveal className="md:col-span-8">
              <button
                type="button"
                onClick={() => setSelectedIndex(0)}
                className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#F4EFE6]/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <Image
                  src={assetPath(photos[0].src)}
                  alt={photos[0].title}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0B]/88 via-[#0E0C0B]/20 to-transparent" />
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE6]/25 bg-[#0E0C0B]/60 text-[#F4EFE6] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <h3 className="font-editorial text-2xl font-normal text-[#F4EFE6] sm:text-3xl">
                    {photos[0].title}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#F4EFE6]/75 sm:text-sm">
                    {photos[0].caption}
                  </p>
                </div>
              </button>
            </Reveal>
          )}

          {/* Right Vertical Portrait */}
          {photos[3] && (
            <Reveal delayMs={100} className="md:col-span-4">
              <button
                type="button"
                onClick={() => setSelectedIndex(3)}
                className="group relative block aspect-[4/5] md:aspect-auto md:h-full w-full cursor-pointer overflow-hidden rounded-2xl border border-[#F4EFE6]/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                <Image
                  src={assetPath(photos[3].src)}
                  alt={photos[3].title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0B]/88 via-[#0E0C0B]/20 to-transparent" />
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE6]/25 bg-[#0E0C0B]/60 text-[#F4EFE6] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-editorial text-2xl font-normal text-[#F4EFE6]">
                    {photos[3].title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#F4EFE6]/75">
                    {photos[3].caption}
                  </p>
                </div>
              </button>
            </Reveal>
          )}

          {/* Second Row: 3 curated editorial cards */}
          {[1, 2, 4].map((photoIdx, i) => {
            const photo = photos[photoIdx];
            if (!photo) return null;
            return (
              <Reveal key={photo.src} delayMs={i * 90} className="md:col-span-4">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(photoIdx)}
                  className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#F4EFE6]/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <Image
                    src={assetPath(photo.src)}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0B]/88 via-[#0E0C0B]/20 to-transparent" />
                  <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F4EFE6]/25 bg-[#0E0C0B]/60 text-[#F4EFE6] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-editorial text-xl font-normal text-[#F4EFE6] sm:text-2xl">
                      {photo.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#F4EFE6]/75">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0A0807]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Fechar imagem"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/20 bg-[#0E0C0B]/80 text-[#F4EFE6] transition-colors hover:border-[#C5A059] hover:text-[#DFBE7F]"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Foto anterior"
            className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/20 bg-[#0E0C0B]/80 text-[#F4EFE6] transition-colors hover:border-[#C5A059] hover:text-[#DFBE7F] sm:left-8"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % photos.length);
            }}
            aria-label="Próxima foto"
            className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F4EFE6]/20 bg-[#0E0C0B]/80 text-[#F4EFE6] transition-colors hover:border-[#C5A059] hover:text-[#DFBE7F] sm:right-8"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#C5A059]/25 bg-[#0E0C0B]">
              <Image
                src={assetPath(activePhoto.src)}
                alt={activePhoto.title}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>
            <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-editorial text-2xl text-[#F4EFE6]">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-sm text-[#F4EFE6]/70">
                  {activePhoto.caption}
                </p>
              </div>
              <span className="text-xs tracking-[0.22em] text-[#C5A059]">
                0{selectedIndex + 1} / 0{photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
