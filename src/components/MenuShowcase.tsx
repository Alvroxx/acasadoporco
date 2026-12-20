"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ExternalLink,
  Flame,
  Info,
  Sparkles,
  UtensilsCrossed,
  Wine,
} from "lucide-react";
import {
  RESTAURANT_LINKS,
  type MenuCategory,
  type SiteDictionary,
} from "@/data/content";
import { assetPath } from "@/lib/asset";
import { Reveal } from "./Reveal";

interface MenuShowcaseProps {
  menu: SiteDictionary["menuSection"];
}

const CATEGORY_MEDIA: Record<
  MenuCategory["id"],
  { src: string; alt: string; icon: React.ComponentType<{ className?: string }> }
> = {
  tasting: {
    src: "/images/official/real-50best-3.jpg",
    alt: "Docinhos + Café do Menu Degustação Porco D.O.C. — A Casa do Porco",
    icon: Sparkles,
  },
  classics: {
    src: "/images/official/real-w50-03.jpg",
    alt: "Sushi de Papada com Tucupi Negro — À La Carte A Casa do Porco",
    icon: Flame,
  },
  executive: {
    src: "/images/official/real-50best-1.jpg",
    alt: "Porco Sanzé assado lentamente e acompanhamentos da horta — A Casa do Porco",
    icon: UtensilsCrossed,
  },
  bar: {
    src: "/images/official/real-w50-01.jpg",
    alt: "Balcão e Carta de Bebidas com Cachaça da Lage — A Casa do Porco",
    icon: Wine,
  },
};

export function MenuShowcase({ menu }: MenuShowcaseProps) {
  const [activeId, setActiveId] = useState<MenuCategory["id"]>("tasting");

  const activeCategory =
    menu.categories.find((c) => c.id === activeId) ?? menu.categories[0];
  const media = CATEGORY_MEDIA[activeCategory.id];
  const CategoryIcon = media.icon;

  return (
    <section
      id="cardapio"
      className="relative overflow-hidden bg-[#0E0C0B] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#B84A27]/12 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C5A059]">
                {menu.eyebrow}
              </p>
              <h2 className="mt-4 font-editorial text-4xl font-light leading-[1.08] text-[#F4EFE6] sm:text-5xl lg:text-[3.4rem]">
                {menu.title}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#F4EFE6]/70 sm:text-[15px]">
              {menu.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Category Tabs + Direct Wine List Shortcut */}
        <Reveal delayMs={100}>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#F4EFE6]/12 pb-5">
            <div
              role="tablist"
              aria-label="Categorias do Cardápio"
              className="flex flex-wrap gap-2 sm:gap-3"
            >
              {menu.categories.map((cat) => {
                const selected = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveId(cat.id)}
                    className={`cursor-pointer rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                      selected
                        ? "bg-[#C5A059] text-[#0E0C0B] font-semibold shadow-[0_0_24px_rgba(197,160,89,0.28)]"
                        : "border border-[#F4EFE6]/15 bg-[#171311]/70 text-[#F4EFE6]/75 hover:border-[#C5A059]/45 hover:text-[#F4EFE6]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <a
              href={RESTAURANT_LINKS.qrMenuWines}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/35 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#DFBE7F] transition-colors hover:border-[#C5A059] hover:bg-[#C5A059]/10"
            >
              <Wine className="h-3.5 w-3.5" />
              <span>{menu.ctaWineList}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </Reveal>

        {/* Two-column Editorial Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky visual card */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 overflow-hidden rounded-2xl border border-[#C5A059]/20 bg-[#171311]">
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  key={media.src}
                  src={assetPath(media.src)}
                  alt={media.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0B] via-[#0E0C0B]/20 to-transparent" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-[#C5A059]/35 bg-[#0E0C0B]/75 px-3.5 py-1.5 backdrop-blur-md">
                  <CategoryIcon className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F4EFE6]">
                    {activeCategory.label}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-editorial text-2xl font-normal leading-snug text-[#F4EFE6]">
                  {activeCategory.subtitle}
                </p>

                {activeCategory.highlightPrice && (
                  <div className="mt-6 rounded-xl border border-[#C5A059]/25 bg-[#0E0C0B]/75 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFBE7F]">
                      {activeCategory.highlightPrice}
                    </p>
                    {activeCategory.highlightDetail && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#F4EFE6]/70">
                        {activeCategory.highlightDetail}
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={RESTAURANT_LINKS.tagmeReservation}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#C5A059] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0E0C0B] transition-all duration-300 hover:bg-[#DFBE7F]"
                  >
                    <span>{menu.ctaReserveTable}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href={activeCategory.officialQrLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-[#F4EFE6]/20 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F4EFE6]/82 transition-colors hover:border-[#C5A059] hover:text-[#DFBE7F]"
                  >
                    <span>{activeCategory.officialQrLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right structured official menu with real prices */}
          <div className="lg:col-span-7 space-y-10">
            {activeCategory.groups.map((group) => (
              <div key={`${activeCategory.id}-${group.groupTitle}`}>
                <div className="mb-4 flex flex-col gap-1 border-b border-[#C5A059]/25 pb-3">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-[#C5A059]">
                    {group.groupTitle}
                  </h3>
                  {group.groupNote && (
                    <p className="text-xs italic text-[#F4EFE6]/60">
                      {group.groupNote}
                    </p>
                  )}
                </div>

                <div className="divide-y divide-[#F4EFE6]/10">
                  {group.items.map((item) => (
                    <article
                      key={`${group.groupTitle}-${item.name}`}
                      className="group py-4 transition-colors first:pt-1"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h4 className="font-editorial text-2xl font-normal text-[#F4EFE6] transition-colors group-hover:text-[#DFBE7F]">
                            {item.name}
                          </h4>
                          {item.tag && (
                            <span className="rounded-full border border-[#C5A059]/30 bg-[#C5A059]/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#DFBE7F]">
                              {item.tag}
                            </span>
                          )}
                        </div>

                        {item.price && (
                          <span className="shrink-0 text-sm font-semibold tracking-wide text-[#DFBE7F] sm:text-[15px]">
                            {item.price}
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 text-sm leading-relaxed text-[#F4EFE6]/68">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            ))}

            {/* Window Sandwiches Real Note + Full QR Menu Hub */}
            <div className="rounded-xl border border-[#F4EFE6]/12 bg-[#171311]/75 p-5">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                <div className="space-y-2 text-xs leading-relaxed text-[#F4EFE6]/72">
                  <p>{menu.windowSandwichesNote}</p>
                  <p className="text-[#F4EFE6]/50">{menu.seasonalNote}</p>
                  <a
                    href={RESTAURANT_LINKS.qrMenuHub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pt-1 font-semibold uppercase tracking-[0.16em] text-[#DFBE7F] hover:underline"
                  >
                    <span>{menu.ctaFullQrMenu} (qrmenu.net.br)</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
