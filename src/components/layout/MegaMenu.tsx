"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Globe2, GraduationCap } from "lucide-react";
import { countries } from "@/data/countries";
import { getFeaturedUniversities } from "@/data/universities";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { cn } from "@/lib/utils";

interface MegaMenuProps {
  type: "universities" | "countries";
  onClose: () => void;
  onMouseEnter: () => void;
}

const featuredUniversities = getFeaturedUniversities();
const popularCountries = countries.slice(0, 6);

export function MegaMenu({ type, onClose, onMouseEnter }: MegaMenuProps) {
  const { t } = useLanguage();
  const { openModal } = useModal();
  const [previewIndex, setPreviewIndex] = useState(0);

  const previewUni =
    type === "universities" ? featuredUniversities[previewIndex] : null;
  const previewCountry =
    type === "countries" ? popularCountries[previewIndex] : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="absolute left-1/2 top-full z-50 mt-4 w-[min(920px,calc(100vw-3rem))] -translate-x-1/2"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onClose}
      data-cursor="menu"
    >
      <div className="glass overflow-hidden rounded-3xl shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
          <div className="border-b border-brand-border p-6 lg:border-b-0 lg:border-r">
            <div className="mb-5 flex items-center gap-2">
              {type === "universities" ? (
                <GraduationCap className="size-4 text-brand-red" />
              ) : (
                <Globe2 className="size-4 text-brand-red" />
              )}
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gray">
                {type === "universities" ? t.nav.universities : t.nav.countries}
              </p>
            </div>

            <ul className="space-y-1">
              {type === "universities"
                ? featuredUniversities.map((uni, index) => (
                    <li key={uni.slug}>
                      <Link
                        href={`/universitetler/${uni.slug}`}
                        className={cn(
                          "group flex items-center justify-between rounded-2xl px-4 py-3 transition-colors",
                          previewIndex === index
                            ? "bg-brand-red/10 text-brand-white"
                            : "text-brand-gray hover:bg-white/5 hover:text-brand-soft-white"
                        )}
                        onMouseEnter={() => setPreviewIndex(index)}
                        data-cursor="link"
                      >
                        <span>
                          <span className="block text-sm font-semibold">
                            {uni.name}
                          </span>
                          <span className="mt-0.5 block text-xs text-brand-gray group-hover:text-brand-gray/90">
                            {uni.city}, {uni.country}
                          </span>
                        </span>
                        <ArrowRight className="size-4 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))
                : popularCountries.map((country, index) => (
                    <li key={country.slug}>
                      <Link
                        href={`/olkeler/${country.slug}`}
                        className={cn(
                          "group flex items-center justify-between rounded-2xl px-4 py-3 transition-colors",
                          previewIndex === index
                            ? "bg-brand-red/10 text-brand-white"
                            : "text-brand-gray hover:bg-white/5 hover:text-brand-soft-white"
                        )}
                        onMouseEnter={() => setPreviewIndex(index)}
                        data-cursor="link"
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-lg">{country.flag}</span>
                          <span>
                            <span className="block text-sm font-semibold">
                              {country.name}
                            </span>
                            <span className="mt-0.5 block text-xs text-brand-gray">
                              {country.partnerUniversities} universitet
                            </span>
                          </span>
                        </span>
                        <ArrowRight className="size-4 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-brand-border pt-5">
              <Link
                href={type === "universities" ? "/universitetler" : "/olkeler"}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-soft-white transition-colors hover:text-brand-red"
                data-cursor="link"
              >
                {t.common.viewAll}
                <ArrowRight className="size-4" />
              </Link>
              <button
                type="button"
                onClick={() => openModal()}
                className="inline-flex items-center gap-2 rounded-full bg-brand-red px-4 py-2 text-xs font-semibold text-brand-white transition-colors hover:bg-brand-red-dark"
                data-cursor="button"
              >
                {t.common.freeConsult}
              </button>
            </div>
          </div>

          <div className="relative min-h-[320px] p-6">
            <motion.div
              key={type === "universities" ? previewUni?.slug : previewCountry?.slug}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full flex-col"
            >
              <div className="placeholder-media relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  {type === "universities" && previewUni ? (
                    <>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-red">
                        Seçilmiş universitet
                      </p>
                      <p className="mt-1 text-lg font-bold text-brand-white">
                        {previewUni.name}
                      </p>
                    </>
                  ) : previewCountry ? (
                    <>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-red">
                        Populyar ölkə
                      </p>
                      <p className="mt-1 text-lg font-bold text-brand-white">
                        {previewCountry.flag} {previewCountry.name}
                      </p>
                    </>
                  ) : null}
                </div>
                <Building2 className="absolute right-5 top-5 size-8 text-white/10" />
              </div>

              <div className="flex flex-1 flex-col justify-between">
                {type === "universities" && previewUni ? (
                  <>
                    <p className="text-sm leading-relaxed text-brand-gray">
                      {previewUni.overview}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {previewUni.popularPrograms.slice(0, 3).map((program) => (
                        <span
                          key={program}
                          className="rounded-full border border-brand-border px-3 py-1 text-xs text-brand-gray"
                        >
                          {program}
                        </span>
                      ))}
                    </div>
                  </>
                ) : previewCountry ? (
                  <>
                    <p className="text-sm leading-relaxed text-brand-gray">
                      {previewCountry.advantage}
                    </p>
                    <div className="mt-4 space-y-2 text-xs text-brand-gray">
                      <p>
                        <span className="text-brand-soft-white">Təhsil haqqı:</span>{" "}
                        {previewCountry.tuitionRange}
                      </p>
                      <p>
                        <span className="text-brand-soft-white">Yaşayış:</span>{" "}
                        {previewCountry.livingCost}
                      </p>
                    </div>
                  </>
                ) : null}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
