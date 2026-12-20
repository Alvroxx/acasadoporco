"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import {
  RESTAURANT_LINKS,
  type Locale,
  type SiteDictionary,
} from "@/data/content";
import { BrandMark } from "./BrandMark";

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  dict: SiteDictionary["nav"];
}

const LOCALES: { code: Locale; label: string }[] = [
  { code: "pt", label: "PT" },
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
];

export function Navbar({ locale, onLocaleChange, dict }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const links = [
    { href: "#historia", label: dict.story },
    { href: "#cardapio", label: dict.menu },
    { href: "#galeria", label: dict.gallery },
    { href: "#visite", label: dict.visit },
    { href: "#ecossistema", label: dict.ecosystem },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0E0C0B]/92 backdrop-blur-md border-b border-[#C5A059]/18 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "bg-gradient-to-b from-[#0E0C0B]/90 via-[#0E0C0B]/45 to-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#inicio"
            aria-label="A Casa do Porco Bar — Início"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
          >
            <BrandMark compact />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 xl:flex"
          >
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F4EFE6]/82 transition-colors duration-200 hover:text-[#DFBE7F] focus-visible:outline-none focus-visible:text-[#DFBE7F]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={RESTAURANT_LINKS.ifoodDelivery}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#DFBE7F] transition-colors hover:text-[#F4EFE6]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{dict.delivery}</span>
            </a>
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <div
              role="group"
              aria-label="Selecionar idioma"
              className="flex items-center rounded-full border border-[#F4EFE6]/15 bg-[#0E0C0B]/55 p-0.5"
            >
              {LOCALES.map((item) => {
                const active = locale === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onLocaleChange(item.code)}
                    className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] transition-all ${
                      active
                        ? "bg-[#C5A059] text-[#0E0C0B]"
                        : "text-[#F4EFE6]/65 hover:text-[#F4EFE6]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <a
              href={RESTAURANT_LINKS.tagmeReservation}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#C5A059] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0E0C0B] transition-all duration-300 hover:bg-[#DFBE7F] hover:shadow-[0_0_28px_rgba(197,160,89,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EFE6]"
            >
              <span>{dict.reserve}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-3 lg:hidden">
            <div className="flex items-center rounded-full border border-[#F4EFE6]/15 bg-[#0E0C0B]/60 p-0.5">
              {LOCALES.map((item) => {
                const active = locale === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => onLocaleChange(item.code)}
                    className={`cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] transition-all ${
                      active
                        ? "bg-[#C5A059] text-[#0E0C0B]"
                        : "text-[#F4EFE6]/65"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A059]/35 bg-[#0E0C0B]/70 text-[#F4EFE6]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#0E0C0B] px-6 py-6 lg:hidden">
          <div className="flex items-center justify-between">
            <BrandMark compact />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A059]/35 text-[#F4EFE6]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-5 py-6">
            {links.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-baseline gap-4 border-b border-[#F4EFE6]/10 pb-3.5"
              >
                <span className="text-xs tracking-[0.2em] text-[#C5A059]">
                  0{idx + 1}
                </span>
                <span className="font-editorial text-4xl font-light text-[#F4EFE6] transition-colors group-hover:text-[#DFBE7F]">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-[#F4EFE6]/10 pt-5">
            <a
              href={RESTAURANT_LINKS.tagmeReservation}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C5A059] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#0E0C0B]"
            >
              <span>{dict.reserve}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={RESTAURANT_LINKS.ifoodDelivery}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C5A059]/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#DFBE7F]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{dict.delivery} · iFood</span>
            </a>
            <p className="text-center text-xs tracking-[0.12em] text-[#F4EFE6]/55">
              R. Araújo, 124 · República · São Paulo · (11) 3258-2578
            </p>
          </div>
        </div>
      )}
    </>
  );
}
