"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Flame, Sparkles, UtensilsCrossed, Wine } from "lucide-react";
import {
  RESTAURANT_LINKS,
  type MenuCategory,
  type SiteDictionary,
} from "@/data/content";
import { Reveal } from "./Reveal";

interface MenuShowcaseProps {
  menu: SiteDictionary["menuSection"];
}

const CATEGORY_MEDIA: Record<
  MenuCategory["id"],
  { src: string; alt: string; icon: React.ComponentType<{ className?: string }> }
> = {
  tasting: {
    src: "/images/dish-sushi-papada.jpg",
    alt: "Sushi de Papada de Porco com Tucupi Negro — Menu Degustação A Casa do Porco",
    icon: Sparkles,
  },
  classics: {
    src: "/images/dish-panceta-goiabada.jpg",
    alt: "Panceta Pururuca com Goiabada Picante — Clássicos À La Carte A Casa do Porco",
    icon: Flame,
  },
  executive: {
    src: "/images/hero-porco-san-ze.jpg",
    alt: "Porco San Zé assado lentamente na brasa — PF Executivo A Casa do Porco",
    icon: UtensilsCrossed,
  },
  bar: {
    src: "/images/bar-coquetelaria.jpg",
    alt: "Coquetelaria Autoral Brasileira e Cachaças de Alambique — Bar A Casa do Porco",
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
      {/* Subtle warm radial ember glow */}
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

        {/* Category Tabs */}
        <Reveal delayMs={100}>
          <div
            role="tablist"
            aria-label="Categorias do Cardápio"
            className="mt-12 flex flex-wrap gap-2 border-b border-[#F4EFE6]/12 pb-5 sm:gap-3"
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
        </Reveal>

        {/* Two-column Editorial Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky visual card */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 overflow-hidden rounded-2xl border border-[#C5A059]/20 bg-[#171311]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  key={media.src}
                  src={media.src}
                  alt={media.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0B] via-[#0E0C0B]/25 to-transparent" />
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
                  <div className="mt-6 rounded-xl border border-[#C5A059]/22 bg-[#0E0C0B]/70 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFBE7F]">
                      {activeCategory.highlightPrice}
                    </p>
                    {activeCategory.highlightDetail && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#F4EFE6]/68">
                        {activeCategory.highlightDetail}
                      </p>
                    )}
                  </div>
                )}

                <a
                  href={RESTAURANT_LINKS.tagmeReservation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-[#C5A059]/50 bg-transparent px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBE7F] transition-all duration-300 hover:bg-[#C5A059] hover:text-[#0E0C0B]"
                >
                  <span>{menu.ctaReserveTable}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right curated menu list */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#F4EFE6]/10 border-t border-b border-[#F4EFE6]/10">
              {activeCategory.items.map((item, idx) => (
                <article
                  key={`${activeCategory.id}-${item.name}`}
                  className="group py-7 transition-colors first:pt-4 last:pb-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-3.5">
                      <span className="text-[11px] font-medium tracking-[0.2em] text-[#C5A059]/75">
                        0{idx + 1}
                      </span>
                      <h3 className="font-editorial text-2xl font-normal text-[#F4EFE6] transition-colors group-hover:text-[#DFBE7F] sm:text-[1.75rem]">
                        {item.name}
                      </h3>
                    </div>

                    {item.tag && (
                      <span className="rounded-full border border-[#C5A059]/30 bg-[#C5A059]/8 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#DFBE7F]">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 pl-8 text-sm leading-relaxed text-[#F4EFE6]/72 sm:text-[15px]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[#F4EFE6]/48">
              * {menu.seasonalNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
