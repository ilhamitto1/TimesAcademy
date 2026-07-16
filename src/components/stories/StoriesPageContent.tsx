"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Play, X } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ImageFallback } from "@/components/ui/ImageFallback";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

const COUNTRIES = [...new Set(testimonials.map((t) => t.country))];
const PROGRAMS = [...new Set(testimonials.map((t) => t.program))];

export function StoriesPageContent() {
  const [countryFilter, setCountryFilter] = useState("all");
  const [programFilter, setProgramFilter] = useState("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return testimonials.filter((t) => {
      const countryMatch = countryFilter === "all" || t.country === countryFilter;
      const programMatch = programFilter === "all" || t.program === programFilter;
      return countryMatch && programMatch;
    });
  }, [countryFilter, programFilter]);

  const selected = testimonials.find((t) => t.id === selectedId);

  return (
    <>
      <PageHero
        title="Tələbə hekayələri"
        description="Real tələbələrin təcrübələri — vəd yox, yol hekayəsi. Hər hekayə fərqli bir yol xəritəsidir."
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Tələbə hekayələri" },
        ]}
        align="center"
      />

      <section className="bg-brand-black py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              aria-label="Ölkə filteri"
              className="rounded-full border border-brand-border bg-brand-charcoal px-4 py-2 text-sm text-brand-soft-white"
            >
              <option value="all">Bütün ölkələr</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={programFilter}
              onChange={(e) => setProgramFilter(e.target.value)}
              aria-label="İxtisas filteri"
              className="rounded-full border border-brand-border bg-brand-charcoal px-4 py-2 text-sm text-brand-soft-white"
            >
              <option value="all">Bütün ixtisaslar</option>
              {PROGRAMS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
            {filtered.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="mb-6 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="group w-full overflow-hidden rounded-3xl border border-brand-border bg-brand-charcoal text-left transition-colors hover:border-brand-red/40"
                >
                  <div className="relative">
                    <ImageFallback
                      alt={item.name}
                      label={item.name}
                      subtitle={item.university}
                      className={cn(
                        "rounded-none",
                        index % 3 === 0 ? "aspect-[3/4]" : "aspect-video"
                      )}
                    />
                    {item.type === "video" ? (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-red/90">
                          <Play className="h-5 w-5 fill-white text-white" />
                        </span>
                      </div>
                    ) : null}
                  </div>
                  <div className="p-5">
                    <blockquote className="text-sm font-medium text-brand-white">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                    <div className="mt-3 flex items-center gap-2 text-xs text-brand-gray">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.city}, {item.country} · {item.year}
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>

          {filtered.length === 0 ? (
            <p className="mt-12 text-center text-brand-gray">
              Seçilmiş filterlərə uyğun hekayə tapılmadı.
            </p>
          ) : null}
        </div>
      </section>

      <AnimatePresence>
        {selected ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9995] flex items-end justify-center bg-black/80 p-4 sm:items-center"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-brand-white">{selected.name}</h2>
                  <p className="mt-1 text-sm text-brand-gray">
                    {selected.program} · {selected.university}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Bağla"
                  className="rounded-full p-2 text-brand-gray hover:bg-white/5"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <ImageFallback
                alt={selected.name}
                label={selected.name}
                className="mt-6 aspect-video w-full"
              />

              <blockquote className="mt-6 text-lg font-medium text-brand-white">
                &ldquo;{selected.quote}&rdquo;
              </blockquote>
              <p className="mt-4 text-sm leading-relaxed text-brand-gray">{selected.story}</p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-brand-border p-4">
                  <p className="text-xs uppercase tracking-wider text-brand-gray">Əvvəl</p>
                  <p className="mt-1 text-sm text-brand-soft-white">{selected.before}</p>
                </div>
                <div className="rounded-xl border border-brand-red/30 bg-brand-red/5 p-4">
                  <p className="text-xs uppercase tracking-wider text-brand-red">İndi</p>
                  <p className="mt-1 text-sm text-brand-white">{selected.after}</p>
                </div>
              </div>

              <p className="mt-6 text-xs text-brand-gray">
                Fərdi təcrübələr fərqlidir. Nəticələr universitet, proqram və şəxsi vəziyyətdən
                asılıdır.
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
