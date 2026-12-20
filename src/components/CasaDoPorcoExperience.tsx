"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  CalendarCheck,
  Check,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Sparkles,
  TrainFront,
  Users,
} from "lucide-react";
import {
  RESTAURANT_LINKS,
  SITE_CONTENT,
  type Locale,
} from "@/data/content";
import { BrandMark } from "./BrandMark";
import { GalleryLightbox } from "./GalleryLightbox";
import { MenuShowcase } from "./MenuShowcase";
import { Navbar } from "./Navbar";
import { Reveal } from "./Reveal";

function getSaoPauloOpenStatus(locale: Locale): {
  isOpen: boolean;
  label: string;
} {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Sao_Paulo",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
    const isSunday = weekday === "Sun";
    const closeHour = isSunday ? 17 : 24;
    const isOpen = hour >= 12 && hour < closeHour;

    if (locale === "en") {
      return {
        isOpen,
        label: isOpen
          ? `Open now · until ${isSunday ? "5:00 PM" : "12:00 AM"}`
          : "Opens daily at 12:00 PM (BRT)",
      };
    }
    if (locale === "es") {
      return {
        isOpen,
        label: isOpen
          ? `Abierto ahora · hasta las ${isSunday ? "17h" : "00h"}`
          : "Abre todos los días a las 12h",
      };
    }
    return {
      isOpen,
      label: isOpen
        ? `Aberto agora · até ${isSunday ? "17h" : "00h"}`
        : "Abre hoje às 12h · Lista presencial às 11h",
    };
  } catch {
    return {
      isOpen: true,
      label: "Seg–Sáb 12h–00h · Dom 12h–17h",
    };
  }
}

export function CasaDoPorcoExperience() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [liveStatus, setLiveStatus] = useState<{
    isOpen: boolean;
    label: string;
  } | null>(null);

  const dict = SITE_CONTENT[locale];

  useEffect(() => {
    setLiveStatus(getSaoPauloOpenStatus(locale));
    document.documentElement.lang =
      locale === "pt" ? "pt-BR" : locale === "es" ? "es" : "en";
  }, [locale]);

  return (
    <div id="inicio" className="relative min-h-screen bg-[#0E0C0B] text-[#F4EFE6]">
      <Navbar locale={locale} onLocaleChange={setLocale} dict={dict.nav} />

      {/* =================================================================== */}
      {/* 1. CINEMATIC EDITORIAL HERO                                         */}
      {/* =================================================================== */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-porco-san-ze.jpg"
            alt="Porco San Zé — A Casa do Porco Bar, São Paulo"
            fill
            priority
            sizes="100vw"
            className="animate-hero-zoom object-cover object-center"
          />
          {/* Calibrated editorial chiaroscuro gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E0C0B]/92 via-[#0E0C0B]/62 to-[#0E0C0B]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0B] via-transparent to-[#0E0C0B]/60" />
        </div>

        {/* Spacer for fixed navbar */}
        <div className="h-24 sm:h-28" />

        {/* Centerpiece Typography */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-[#C5A059]/35 bg-[#0E0C0B]/65 px-4 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#DFBE7F] sm:text-[11px]">
                {dict.hero.eyebrow}
              </span>
            </div>

            <h1 className="animate-fade-up-delay-1 mt-7 font-editorial text-6xl font-light leading-[0.95] tracking-[-0.015em] text-[#F4EFE6] sm:text-7xl lg:text-[6.2rem]">
              <span className="block">{dict.hero.headlineLine1}</span>
              <span className="block italic text-[#DFBE7F]">
                {dict.hero.headlineLine2}
              </span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-7 max-w-xl text-base font-light leading-relaxed text-[#F4EFE6]/82 sm:text-lg">
              {dict.hero.subtitle}
            </p>

            <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <a
                href={RESTAURANT_LINKS.tagmeReservation}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#C5A059] px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#0E0C0B] shadow-[0_12px_40px_rgba(197,160,89,0.28)] transition-all duration-300 hover:bg-[#DFBE7F] hover:scale-[1.01] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EFE6]"
              >
                <span>{dict.hero.ctaReserve}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#cardapio"
                className="inline-flex items-center gap-2.5 rounded-full border border-[#F4EFE6]/30 bg-[#0E0C0B]/45 px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#F4EFE6] backdrop-blur-sm transition-all duration-300 hover:border-[#C5A059] hover:text-[#DFBE7F]"
              >
                <span>{dict.hero.ctaMenu}</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Info Strip */}
        <div className="relative z-10 border-t border-[#F4EFE6]/12 bg-[#0E0C0B]/70 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#F4EFE6]/78">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                <span>{dict.hero.locationLabel}</span>
              </span>
              <span className="hidden h-3 w-px bg-[#F4EFE6]/20 sm:inline-block" />
              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#C5A059]" />
                <span>{dict.hero.hoursLabel}</span>
              </span>
            </div>

            {liveStatus && (
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#DFBE7F]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    liveStatus.isOpen
                      ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
                      : "bg-[#C5A059]"
                  }`}
                />
                <span>{liveStatus.label}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. INTERNATIONAL ACCOLADES RIBBON                                   */}
      {/* =================================================================== */}
      <section className="relative bg-[#14100E] py-14 sm:py-16 border-b border-[#C5A059]/15">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="mb-8 flex items-center gap-4">
              <Award className="h-4 w-4 text-[#C5A059]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#C5A059]">
                {dict.accolades.label}
              </p>
              <div className="hairline-brass flex-1 opacity-50" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {dict.accolades.items.map((award) => (
                <div
                  key={`${award.year}-${award.rank}`}
                  className="group rounded-xl border border-[#F4EFE6]/8 bg-[#0E0C0B]/60 p-6 transition-all duration-300 hover:border-[#C5A059]/40"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C5A059]">
                    {award.year}
                  </p>
                  <p className="mt-2 font-editorial text-3xl font-normal text-[#F4EFE6]">
                    {award.rank}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#F4EFE6]/80">
                    {award.organization}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#F4EFE6]/50">
                    {award.title}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. PHILOSOPHY & ORIGIN (WARM PARCHMENT EDITORIAL CONTRAST)          */}
      {/* =================================================================== */}
      <section
        id="historia"
        className="relative bg-[#F4EFE6] py-24 text-[#1A1512] sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Still-Life Image */}
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(26,21,18,0.18)]">
                  <Image
                    src="/images/sitio-rueda-terroir.jpg"
                    alt="Ingredientes caipiras do Sítio Rueda — A Casa do Porco Bar"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>

                {/* Floating Provenance Caption Card */}
                <div className="mt-4 rounded-xl border border-[#1A1512]/10 bg-[#EAE2D4]/90 p-5 backdrop-blur-sm sm:absolute sm:-bottom-7 sm:-right-7 sm:mt-0 sm:max-w-[270px] sm:shadow-xl">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B84A27]">
                    Sítio Rueda · SP
                  </p>
                  <p className="mt-1.5 font-editorial text-xl font-medium leading-snug text-[#1A1512]">
                    São José do Rio Pardo → República
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C5046]">
                    {dict.story.provenanceCaption}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Editorial Narrative */}
            <Reveal delayMs={120} className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#B84A27]">
                {dict.story.eyebrow}
              </p>

              <h2 className="mt-4 font-editorial text-4xl font-normal leading-[1.08] text-[#1A1512] sm:text-5xl lg:text-[3.35rem]">
                {dict.story.title}
              </h2>

              <p className="mt-6 font-editorial text-2xl font-normal leading-snug text-[#3A2F27]">
                {dict.story.lead}
              </p>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#5C5046]">
                {dict.story.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <blockquote className="mt-8 border-l-2 border-[#B84A27] pl-6">
                <p className="font-editorial text-2xl italic leading-snug text-[#1A1512]">
                  {dict.story.quote}
                </p>
                <footer className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8B6B2E]">
                  {dict.story.quoteAuthor}
                </footer>
              </blockquote>
            </Reveal>
          </div>

          {/* 3 Editorial Pillars */}
          <div className="mt-24 pt-12">
            <div className="hairline-dark mb-12" />
            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              {dict.story.pillars.map((pillar, i) => (
                <Reveal key={pillar.number} delayMs={i * 90}>
                  <div>
                    <span className="font-editorial text-4xl font-light text-[#B84A27]">
                      {pillar.number}
                    </span>
                    <h3 className="mt-3 font-editorial text-2xl font-medium text-[#1A1512]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C5046]">
                      {pillar.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. INTERACTIVE MENU SHOWCASE                                        */}
      {/* =================================================================== */}
      <MenuShowcase menu={dict.menuSection} />

      {/* =================================================================== */}
      {/* 5. ATMOSPHERE & EDITORIAL GALLERY WITH LIGHTBOX                     */}
      {/* =================================================================== */}
      <GalleryLightbox atmosphere={dict.atmosphere} />

      {/* =================================================================== */}
      {/* 6. VISIT, RESERVATIONS & WALK-IN GUIDE (PARCHMENT)                  */}
      {/* =================================================================== */}
      <section
        id="visite"
        className="relative bg-[#F4EFE6] py-24 text-[#1A1512] sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#B84A27]">
                {dict.visit.eyebrow}
              </p>
              <h2 className="mt-4 font-editorial text-4xl font-normal leading-[1.08] text-[#1A1512] sm:text-5xl">
                {dict.visit.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#5C5046]">
                {dict.visit.subtitle}
              </p>
            </div>
          </Reveal>

          {/* Two Pathways: Advance Booking vs Walk-In */}
          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {/* Dark Luxury Card: Online Tagme Booking */}
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#C5A059]/30 bg-[#0E0C0B] p-8 text-[#F4EFE6] shadow-[0_24px_55px_rgba(26,21,18,0.16)] sm:p-10">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/35 bg-[#C5A059]/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#DFBE7F]">
                    <CalendarCheck className="h-3.5 w-3.5" />
                    <span>{dict.visit.reservationCard.badge}</span>
                  </div>

                  <h3 className="mt-5 font-editorial text-3xl font-light text-[#F4EFE6] sm:text-4xl">
                    {dict.visit.reservationCard.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#F4EFE6]/74 sm:text-[15px]">
                    {dict.visit.reservationCard.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {dict.visit.reservationCard.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-[#F4EFE6]/85"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={RESTAURANT_LINKS.tagmeReservation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-9 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#C5A059] px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#0E0C0B] transition-all duration-300 hover:bg-[#DFBE7F]"
                >
                  <span>{dict.visit.reservationCard.cta}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>

            {/* Warm Architectural Card: Walk-In & Golden Tip */}
            <Reveal delayMs={100}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#1A1512]/12 bg-[#EAE2D4]/75 p-8 sm:p-10">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#B84A27]/30 bg-[#B84A27]/10 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B84A27]">
                    <Users className="h-3.5 w-3.5" />
                    <span>{dict.visit.walkInCard.badge}</span>
                  </div>

                  <h3 className="mt-5 font-editorial text-3xl font-normal text-[#1A1512] sm:text-4xl">
                    {dict.visit.walkInCard.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#5C5046] sm:text-[15px]">
                    {dict.visit.walkInCard.description}
                  </p>

                  {/* Insider Tip Box */}
                  <div className="mt-6 rounded-xl border border-[#B84A27]/22 bg-[#F4EFE6] p-5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B84A27]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{dict.visit.walkInCard.tipTitle}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3A2F27]">
                      {dict.visit.walkInCard.tipBody}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {dict.visit.walkInCard.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-[#3A2F27]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B84A27]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Hours + Address + Embedded Map */}
          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12">
            <Reveal className="lg:col-span-5 flex flex-col gap-7">
              {/* Opening Hours */}
              <div className="rounded-2xl border border-[#1A1512]/10 bg-[#FAF7F2] p-7">
                <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8B6B2E]">
                  <Clock className="h-4 w-4" />
                  <span>{dict.visit.hoursTitle}</span>
                </div>

                <dl className="mt-5 divide-y divide-[#1A1512]/10">
                  {dict.visit.schedule.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <dt className="text-sm font-medium text-[#1A1512]">
                        {row.days}
                      </dt>
                      <dd className="text-sm font-semibold text-[#B84A27]">
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Address + Metro + Events */}
              <div className="rounded-2xl border border-[#1A1512]/10 bg-[#FAF7F2] p-7">
                <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8B6B2E]">
                  <MapPin className="h-4 w-4" />
                  <span>{dict.visit.addressTitle}</span>
                </div>

                <address className="mt-4 not-italic">
                  {dict.visit.addressLines.map((line, i) => (
                    <p
                      key={line}
                      className={
                        i === 0
                          ? "font-editorial text-2xl font-medium text-[#1A1512]"
                          : "mt-0.5 text-sm text-[#5C5046]"
                      }
                    >
                      {line}
                    </p>
                  ))}
                </address>

                <div className="mt-4 flex items-start gap-2.5 rounded-lg bg-[#EAE2D4]/70 px-3.5 py-2.5 text-xs text-[#3A2F27]">
                  <TrainFront className="mt-0.5 h-4 w-4 shrink-0 text-[#B84A27]" />
                  <span>{dict.visit.metroNote}</span>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={RESTAURANT_LINKS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1A1512] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F4EFE6] transition-colors hover:bg-[#B84A27]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>{dict.visit.mapCta}</span>
                  </a>
                  <a
                    href={RESTAURANT_LINKS.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[#1A1512]/20 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1512] transition-colors hover:border-[#B84A27] hover:text-[#B84A27]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{RESTAURANT_LINKS.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Interactive Map + Events Banner */}
            <Reveal delayMs={100} className="lg:col-span-7 flex flex-col gap-7">
              <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-2xl border border-[#1A1512]/12 bg-[#1A1512]">
                <iframe
                  title="Mapa — A Casa do Porco Bar, Rua Araújo 124, República, São Paulo"
                  src={RESTAURANT_LINKS.googleMapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[320px] w-full grayscale-[25%] contrast-[1.05]"
                />
              </div>

              <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#1A1512]/10 bg-[#EAE2D4]/85 p-7 sm:flex-row sm:items-center">
                <div className="max-w-md">
                  <p className="font-editorial text-2xl font-medium text-[#1A1512]">
                    {dict.visit.eventsTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C5046] sm:text-sm">
                    {dict.visit.eventsBody}
                  </p>
                </div>

                <a
                  href={`mailto:${RESTAURANT_LINKS.eventsEmail}`}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#1A1512] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1A1512] transition-colors hover:bg-[#1A1512] hover:text-[#F4EFE6]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{dict.visit.eventsCta}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. DOWNTOWN SÃO PAULO ECOSYSTEM                                     */}
      {/* =================================================================== */}
      <section
        id="ecossistema"
        className="relative bg-[#14100E] py-24 sm:py-28 border-t border-[#C5A059]/15"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-[#C5A059]">
                  {dict.ecosystem.eyebrow}
                </p>
                <h2 className="mt-4 font-editorial text-4xl font-light leading-[1.08] text-[#F4EFE6] sm:text-5xl">
                  {dict.ecosystem.title}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#F4EFE6]/68 sm:text-[15px]">
                {dict.ecosystem.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.ecosystem.places.map((place, i) => (
              <Reveal key={place.name} delayMs={i * 80}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#F4EFE6]/10 bg-[#0E0C0B]/80 p-7 transition-all duration-300 hover:border-[#C5A059]/40">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C5A059]">
                      {place.role}
                    </p>
                    <h3 className="mt-3 font-editorial text-2xl font-normal text-[#F4EFE6]">
                      {place.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#F4EFE6]/68">
                      {place.description}
                    </p>
                  </div>
                  <p className="mt-6 flex items-center gap-1.5 border-t border-[#F4EFE6]/10 pt-4 text-[11px] tracking-[0.12em] text-[#DFBE7F]/80">
                    <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                    <span>{place.location}</span>
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 8. EDITORIAL FOOTER                                                 */}
      {/* =================================================================== */}
      <footer className="bg-[#0A0807] pb-24 pt-16 text-[#F4EFE6] border-t border-[#C5A059]/15 lg:pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <BrandMark />
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F4EFE6]/62">
                {dict.footer.tagline}
              </p>
              <a
                href={RESTAURANT_LINKS.tagmeReservation}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#C5A059]/45 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFBE7F] transition-all hover:bg-[#C5A059] hover:text-[#0E0C0B]"
              >
                <span>{dict.nav.reserve}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="lg:col-span-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C5A059]">
                {dict.footer.colVisit}
              </p>
              <div className="mt-4 space-y-1.5 text-sm text-[#F4EFE6]/72">
                <p>Rua Araújo, 124 — República</p>
                <p>São Paulo, SP · 01220-020</p>
                <p className="pt-2 text-xs text-[#F4EFE6]/55">
                  {dict.hero.hoursLabel}
                </p>
              </div>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C5A059]">
                {dict.footer.colContact}
              </p>
              <div className="mt-4 flex flex-col gap-2 text-sm text-[#F4EFE6]/72">
                <a
                  href={RESTAURANT_LINKS.phoneHref}
                  className="transition-colors hover:text-[#DFBE7F]"
                >
                  {RESTAURANT_LINKS.phoneDisplay}
                </a>
                <a
                  href={`mailto:${RESTAURANT_LINKS.eventsEmail}`}
                  className="break-all transition-colors hover:text-[#DFBE7F]"
                >
                  {RESTAURANT_LINKS.eventsEmail}
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C5A059]">
                {dict.footer.colSocial}
              </p>
              <div className="mt-4 flex flex-col gap-2.5 text-sm text-[#F4EFE6]/72">
                <a
                  href={RESTAURANT_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#DFBE7F]"
                >
                  <Instagram className="h-4 w-4 text-[#C5A059]" />
                  <span>@acasadoporcobar</span>
                </a>
                <a
                  href={RESTAURANT_LINKS.tagmeReservation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#DFBE7F]"
                >
                  <CalendarCheck className="h-4 w-4 text-[#C5A059]" />
                  <span>Tagme</span>
                </a>
              </div>
            </div>
          </div>

          <div className="hairline-brass my-10 opacity-40" />

          <div className="flex flex-col justify-between gap-3 text-xs text-[#F4EFE6]/45 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {dict.footer.rights}</p>
            <p>{dict.footer.craftNote}</p>
          </div>
        </div>
      </footer>

      {/* =================================================================== */}
      {/* 9. STICKY MOBILE CONVERSION BAR                                     */}
      {/* =================================================================== */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C5A059]/25 bg-[#0E0C0B]/95 px-4 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-md items-center gap-3">
          <a
            href={RESTAURANT_LINKS.tagmeReservation}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C5A059] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E0C0B]"
          >
            <span>{dict.mobileBar.reserve}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={RESTAURANT_LINKS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F4EFE6]/25 px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F4EFE6]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
            <span>{dict.mobileBar.directions}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
