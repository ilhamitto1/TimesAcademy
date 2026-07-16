"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { countries } from "@/data/countries";
import { cn } from "@/lib/utils";

export function CountriesSection() {
  const featured = countries.find((c) => c.featured) ?? countries[0];
  const [selectedSlug, setSelectedSlug] = useState(featured.slug);
  const selected =
    countries.find((c) => c.slug === selectedSlug) ?? featured;

  return (
    <section
      className="relative overflow-hidden bg-brand-charcoal py-20 sm:py-28"
      aria-label="Ölkələr"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
      >
        <svg
          viewBox="0 0 800 400"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M120 320 Q280 120 420 200 T680 80"
            fill="none"
            stroke="rgba(47,107,255,0.35)"
            strokeWidth="2"
            strokeDasharray="8 12"
          />
          <circle cx="120" cy="320" r="8" fill="#2f6bff" />
          <circle cx="680" cy="80" r="8" fill="#f6f4f1" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Ölkələr"
          title="Sərhədləri keçən təhsil imkanları"
          description="Bakıdan başlayan yol xəritən — ölkə seçimindən universitetə qədər birlikdə planlaşdırırıq."
          className="mb-12 sm:mb-16"
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {countries.map((country) => (
                <button
                  key={country.slug}
                  type="button"
                  onClick={() => setSelectedSlug(country.slug)}
                  aria-pressed={selectedSlug === country.slug}
                  className={cn(
                    "rounded-full border px-4 py-2.5 text-sm font-medium transition-all",
                    selectedSlug === country.slug
                      ? "border-brand-red bg-brand-red/10 text-brand-white"
                      : "border-brand-border text-brand-gray hover:border-brand-red/40 hover:text-brand-white",
                    country.featured && "ring-1 ring-brand-red/30"
                  )}
                >
                  <span className="mr-2">{country.flag}</span>
                  {country.name}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selected.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="mt-8"
              >
                <p
                  aria-hidden
                  className="select-none text-[clamp(3rem,12vw,7rem)] font-bold leading-none tracking-tighter text-brand-white/8"
                >
                  {selected.name}
                </p>

                <div className="relative -mt-[clamp(2rem,8vw,4.5rem)]">
                  <p className="flex items-center gap-2 text-sm text-brand-red">
                    <MapPin className="h-4 w-4" />
                    Bakı → {selected.name}
                  </p>
                  <h3 className="mt-3 text-3xl font-bold text-brand-white sm:text-4xl">
                    {selected.flag} {selected.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-brand-red">
                    {selected.advantage}
                  </p>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-gray">
                    {selected.overview}
                  </p>

                  <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-brand-border p-4">
                      <dt className="text-xs uppercase tracking-wider text-brand-gray">
                        Təhsil haqqı
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-brand-white">
                        {selected.tuitionRange}
                      </dd>
                    </div>
                    <div className="rounded-2xl border border-brand-border p-4">
                      <dt className="text-xs uppercase tracking-wider text-brand-gray">
                        Yaşayış xərci
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-brand-white">
                        {selected.livingCost}
                      </dd>
                    </div>
                    <div className="rounded-2xl border border-brand-border p-4">
                      <dt className="text-xs uppercase tracking-wider text-brand-gray">
                        Müraciət dövrü
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-brand-white">
                        {selected.applicationPeriod}
                      </dd>
                    </div>
                    <div className="rounded-2xl border border-brand-border p-4">
                      <dt className="text-xs uppercase tracking-wider text-brand-gray">
                        Əməkdaş universitet
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-brand-white">
                        {selected.partnerUniversities}+
                      </dd>
                    </div>
                  </dl>

                  <Link
                    href={`/olkeler/${selected.slug}`}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-red transition-colors hover:text-brand-white"
                  >
                    {selected.name} haqqında ətraflı
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="glass relative min-h-[360px] overflow-hidden rounded-3xl p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gray">
              Populyar şəhərlər
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {selected.popularCities.map((city) => (
                <li
                  key={city}
                  className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-brand-soft-white"
                >
                  {city}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs text-brand-gray">{selected.visaDisclaimer}</p>
            {selected.featured ? (
              <span className="absolute right-4 top-4 rounded-full bg-brand-red px-3 py-1 text-xs font-semibold text-white">
                Əsas istiqamət
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
