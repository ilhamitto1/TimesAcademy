"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageFallback } from "@/components/ui/ImageFallback";
import { universities } from "@/data/universities";
import { countries } from "@/data/countries";
import { cn, formatTuition } from "@/lib/utils";
import type { UniversityType } from "@/types";

const TYPE_LABELS: Record<UniversityType, string> = {
  dovlet: "Dövlət",
  ozel: "Özəl",
};

export function FeaturedUniversities() {
  const [countryFilter, setCountryFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const filtered = useMemo(() => {
    return universities.filter((uni) => {
      const countryMatch =
        countryFilter === "all" || uni.countrySlug === countryFilter;
      const typeMatch = typeFilter === "all" || uni.type === typeFilter;
      return countryMatch && typeMatch && uni.featured;
    });
  }, [countryFilter, typeFilter]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const countryOptions = countries.filter((c) =>
    universities.some((u) => u.countrySlug === c.slug && u.featured)
  );

  return (
    <section
      className="overflow-hidden bg-brand-black py-20 sm:py-28"
      aria-label="Seçilmiş universitetlər"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Universitetlər"
            title="Gələcəyin üçün seçilmiş universitetlər"
            description="Hər kart fərqli universitetin xarakterini əks etdirir — eyni şablon deyil, real seçim."
          />

          <div className="flex flex-wrap gap-3">
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              aria-label="Ölkə filteri"
              className="rounded-full border border-brand-border bg-brand-charcoal px-4 py-2 text-sm text-brand-soft-white"
            >
              <option value="all">Bütün ölkələr</option>
              {countryOptions.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              aria-label="Tip filteri"
              className="rounded-full border border-brand-border bg-brand-charcoal px-4 py-2 text-sm text-brand-soft-white"
            >
              <option value="all">Bütün tiplər</option>
              <option value="dovlet">Dövlət</option>
              <option value="ozel">Özəl</option>
            </select>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Əvvəlki"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-border text-brand-gray transition-colors hover:border-brand-red hover:text-brand-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Növbəti"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-border text-brand-gray transition-colors hover:border-brand-red hover:text-brand-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div ref={emblaRef} className="mt-4 overflow-hidden">
          <div className="flex gap-5">
            {filtered.map((uni, index) => {
              const layouts = [
                "min-h-[420px]",
                "min-h-[380px] lg:mt-8",
                "min-h-[440px]",
                "min-h-[360px] lg:mt-12",
              ];
              const layout = layouts[index % layouts.length];

              return (
                <motion.article
                  key={uni.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={cn(
                    "min-w-[85%] shrink-0 sm:min-w-[55%] lg:min-w-[38%]",
                    layout
                  )}
                >
                  <Link
                    href={`/universitetler/${uni.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border bg-brand-charcoal transition-colors hover:border-brand-red/40"
                  >
                    <ImageFallback
                      alt={uni.name}
                      label={uni.name}
                      subtitle={`${uni.city}, ${uni.country}`}
                      className="h-48 rounded-none sm:h-52"
                    />
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs uppercase tracking-wider text-brand-gray">
                            {uni.city}
                          </p>
                          <h3 className="mt-1 text-xl font-bold text-brand-white group-hover:text-brand-red transition-colors">
                            {uni.name}
                          </h3>
                        </div>
                        <span className="shrink-0 rounded-full bg-white/5 px-2.5 py-1 text-xs text-brand-gray">
                          {TYPE_LABELS[uni.type]}
                        </span>
                      </div>
                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-brand-gray">
                        {uni.overview}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-5">
                        <span className="text-sm font-semibold text-brand-white">
                          {formatTuition(
                            uni.tuitionMin,
                            uni.tuitionMax,
                            uni.currency
                          )}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-brand-red">
                          <GraduationCap className="h-3.5 w-3.5" />
                          Ətraflı
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="mt-8 text-center text-brand-gray">
            Seçilmiş filterlərə uyğun universitet tapılmadı.
          </p>
        ) : null}
      </div>
    </section>
  );
}
