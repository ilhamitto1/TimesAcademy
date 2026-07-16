"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Grid3X3, Orbit } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { programs } from "@/data/programs";
import { getUniversityBySlug } from "@/data/universities";
import { useModal } from "@/context/ModalContext";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function ProgramsPageContent() {
  const [view, setView] = useState<"dial" | "grid">("dial");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { openModal } = useModal();
  const reduced = useReducedMotion();
  const selected = programs[selectedIndex];
  const angleStep = 360 / programs.length;

  const suggestedUnis = useMemo(
    () =>
      selected.suggestedUniversities
        .map((slug) => getUniversityBySlug(slug))
        .filter(Boolean),
    [selected]
  );

  return (
    <>
      <PageHero
        title="İxtisas seçimi"
        description="Gələcək karyerana uyğun ixtisası tap — hər istiqamət üçün tövsiyə olunan universitetlər və fərdi konsultasiya imkanı."
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "İxtisaslar" },
        ]}
        align="center"
      />

      <section className="bg-brand-black py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center gap-2">
            <button
              type="button"
              onClick={() => setView("dial")}
              aria-pressed={view === "dial"}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                view === "dial" ? "bg-brand-red text-white" : "text-brand-gray hover:text-brand-white"
              )}
            >
              <Orbit className="h-4 w-4" />
              Dial görünüş
            </button>
            <button
              type="button"
              onClick={() => setView("grid")}
              aria-pressed={view === "grid"}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                view === "grid" ? "bg-brand-red text-white" : "text-brand-gray hover:text-brand-white"
              )}
            >
              <Grid3X3 className="h-4 w-4" />
              Grid görünüş
            </button>
          </div>

          {view === "dial" ? (
            <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
              <div className="relative mx-auto aspect-square w-full max-w-[420px]">
                <div className="absolute inset-0 rounded-full border border-brand-border" />
                <div className="absolute inset-6 rounded-full border border-dashed border-brand-red/20" />
                <div className="absolute inset-0 flex items-center justify-center text-center">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-brand-gray">İxtisas</p>
                    <p className="mt-1 text-xl font-bold text-brand-white">{selected.name}</p>
                  </div>
                </div>
                {programs.map((program, index) => {
                  const angle = index * angleStep - 90;
                  const rad = (angle * Math.PI) / 180;
                  const x = 50 + 42 * Math.cos(rad);
                  const y = 50 + 42 * Math.sin(rad);
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={program.slug}
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      aria-pressed={isSelected}
                      className={cn(
                        "absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[10px] font-bold uppercase sm:h-12 sm:w-12",
                        isSelected
                          ? "border-brand-red bg-brand-red text-white"
                          : "border-brand-border bg-brand-charcoal text-brand-gray hover:text-brand-white"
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
                className="glass rounded-3xl p-8"
              >
                <h3 className="text-2xl font-bold text-brand-white">{selected.name}</h3>
                <p className="mt-4 text-brand-gray">{selected.description}</p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm text-brand-white">
                  <Clock className="h-4 w-4 text-brand-red" />
                  Müddət: {selected.duration}
                </p>
                <ul className="mt-6 space-y-2">
                  {suggestedUnis.map((uni) =>
                    uni ? (
                      <li key={uni.slug}>
                        <Link
                          href={`/universitetler/${uni.slug}`}
                          className="inline-flex items-center gap-2 text-sm text-brand-soft-white hover:text-brand-red"
                        >
                          {uni.name}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    ) : null
                  )}
                </ul>
                <MagneticButton
                  className="mt-8"
                  onClick={() =>
                    openModal({
                      program: selected.name,
                      message: `${selected.name} ixtisası haqqında məsləhət istəyirəm.`,
                    })
                  }
                >
                  Bu ixtisas haqqında məsləhət al
                </MagneticButton>
              </motion.div>
            </div>
          ) : (
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {programs.map((program) => (
                <article
                  key={program.slug}
                  className="flex flex-col rounded-3xl border border-brand-border bg-brand-charcoal p-6"
                >
                  <h3 className="text-xl font-bold text-brand-white">{program.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-brand-gray">
                    {program.description}
                  </p>
                  <p className="mt-4 text-xs text-brand-gray">Müddət: {program.duration}</p>
                  <MagneticButton
                    size="sm"
                    className="mt-5"
                    onClick={() =>
                      openModal({
                        program: program.name,
                        message: `${program.name} ixtisası haqqında məlumat istəyirəm.`,
                      })
                    }
                  >
                    Məsləhət al
                  </MagneticButton>
                </article>
              ))}
            </div>
          )}

          <div className="mt-20 rounded-3xl border border-brand-border bg-brand-charcoal p-8 text-center sm:p-12">
            <SectionHeading
              title="Hələ qərarsızsan?"
              description="İxtisas seçimi gələcək karyerana təsir edir. Fərdi konsultasiyada maraqlarını, büdcəni və akademik nəticələri birlikdə qiymətləndiririk."
              align="center"
            />
            <MagneticButton href="/muraciet" className="mt-8">
              Pulsuz konsultasiya təyin et
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
