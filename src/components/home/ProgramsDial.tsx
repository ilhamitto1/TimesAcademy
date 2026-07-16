"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { programs } from "@/data/programs";
import { getUniversityBySlug } from "@/data/universities";
import { useModal } from "@/context/ModalContext";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function ProgramsDial() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { openModal } = useModal();
  const reduced = useReducedMotion();
  const selected = programs[selectedIndex];

  const suggestedUnis = useMemo(
    () =>
      selected.suggestedUniversities
        .map((slug) => getUniversityBySlug(slug))
        .filter(Boolean),
    [selected]
  );

  const angleStep = 360 / programs.length;

  return (
    <section
      className="relative overflow-hidden bg-brand-black py-20 sm:py-28"
      aria-label="İxtisas seçimi"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="İxtisaslar"
          title="Sənin gələcəyinə uyğun ixtisası tap"
          description="Saat üslubunda dial ilə ixtisasları kəşf et — hər seçim sənə uyğun universitetlərlə tamamlanır."
          align="center"
          className="mb-14 sm:mb-20"
        />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto aspect-square w-full max-w-[min(100%,420px)]">
            <div
              aria-hidden
              className="absolute inset-0 rounded-full border border-brand-border"
            />
            <div
              aria-hidden
              className="absolute inset-6 rounded-full border border-dashed border-brand-red/20"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <Clock className="mx-auto h-6 w-6 text-brand-red" />
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-brand-gray">
                  İxtisas
                </p>
                <p className="mt-1 text-lg font-bold text-brand-white">
                  {selected.name}
                </p>
              </div>
            </div>

            {programs.map((program, index) => {
              const angle = index * angleStep - 90;
              const rad = (angle * Math.PI) / 180;
              const radius = 42;
              const x = 50 + radius * Math.cos(rad);
              const y = 50 + radius * Math.sin(rad);
              const isSelected = index === selectedIndex;

              return (
                <button
                  key={program.slug}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-pressed={isSelected}
                  className={cn(
                    "absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[10px] font-bold uppercase transition-all sm:h-12 sm:w-12 sm:text-xs",
                    isSelected
                      ? "border-brand-red bg-brand-red text-white shadow-[0_0_20px_rgba(47,107,255,0.4)]"
                      : "border-brand-border bg-brand-charcoal text-brand-gray hover:border-brand-red/50 hover:text-brand-white"
                  )}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  title={program.name}
                >
                  {program.name.slice(0, 3)}
                </button>
              );
            })}

            {!reduced ? (
              <motion.div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[42%] w-0.5 origin-bottom -translate-x-1/2 bg-gradient-to-t from-brand-red to-transparent"
                animate={{ rotate: selectedIndex * angleStep }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
              />
            ) : null}
          </div>

          <motion.div
            key={selected.slug}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="glass rounded-3xl p-6 sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
              Seçilmiş ixtisas
            </p>
            <h3 className="mt-3 text-2xl font-bold text-brand-white sm:text-3xl">
              {selected.name}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-brand-gray">
              {selected.description}
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-brand-white">
              <Clock className="h-4 w-4 text-brand-red" />
              Müddət: {selected.duration}
            </p>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-wider text-brand-gray">
                Tövsiyə olunan universitetlər
              </p>
              <ul className="mt-3 space-y-2">
                {suggestedUnis.map((uni) =>
                  uni ? (
                    <li key={uni.slug}>
                      <Link
                        href={`/universitetler/${uni.slug}`}
                        className="inline-flex items-center gap-2 text-sm text-brand-soft-white transition-colors hover:text-brand-red"
                      >
                        {uni.name}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ) : null
                )}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <MagneticButton
                onClick={() =>
                  openModal({ program: selected.name, message: `${selected.name} ixtisası haqqında məlumat istəyirəm.` })
                }
              >
                Bu ixtisas haqqında məsləhət al
              </MagneticButton>
              <Link
                href="/ixtisaslar"
                className="inline-flex h-11 items-center rounded-full px-5 text-sm font-semibold text-brand-gray transition-colors hover:text-brand-white"
              >
                Bütün ixtisaslara bax
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
