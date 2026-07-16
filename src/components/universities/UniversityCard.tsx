"use client";

import Link from "next/link";
import { GitCompare, GraduationCap, MapPin } from "lucide-react";
import { ImageFallback } from "@/components/ui/ImageFallback";
import { useComparison } from "@/context/ComparisonContext";
import { cn, formatTuition } from "@/lib/utils";
import type { University, UniversityType } from "@/types";

const TYPE_LABELS: Record<UniversityType, string> = {
  dovlet: "Dövlət",
  ozel: "Özəl",
};

const STATUS_LABELS = {
  aciq: { label: "Qəbul açıq", className: "text-emerald-400 bg-emerald-500/10" },
  tezlikle: { label: "Tezliklə", className: "text-amber-400 bg-amber-500/10" },
  bagli: { label: "Bağlı", className: "text-brand-gray bg-white/5" },
};

interface UniversityCardProps {
  university: University;
  view?: "grid" | "list";
}

export function UniversityCard({ university, view = "grid" }: UniversityCardProps) {
  const { add, remove, has, isFull } = useComparison();
  const inComparison = has(university.slug);
  const status = STATUS_LABELS[university.applicationStatus];

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inComparison) {
      remove(university.slug);
    } else if (!isFull) {
      add(university);
    }
  };

  if (view === "list") {
    return (
      <article className="group flex flex-col gap-4 rounded-2xl border border-brand-border bg-brand-charcoal p-4 transition-colors hover:border-brand-red/40 sm:flex-row sm:items-center sm:p-5">
        <Link
          href={`/universitetler/${university.slug}`}
          className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center"
        >
          <ImageFallback
            alt={university.name}
            label={university.name}
            className="h-28 w-full shrink-0 rounded-xl sm:h-24 sm:w-36"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-brand-gray">
                {TYPE_LABELS[university.type]}
              </span>
              <span className={cn("rounded-full px-2.5 py-1 text-xs", status.className)}>
                {status.label}
              </span>
            </div>
            <h3 className="mt-2 text-lg font-bold text-brand-white group-hover:text-brand-red transition-colors">
              {university.name}
            </h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-brand-gray">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {university.city}, {university.country}
            </p>
            <p className="mt-2 line-clamp-2 text-sm text-brand-gray">{university.overview}</p>
          </div>
          <div className="shrink-0 text-right sm:min-w-[140px]">
            <p className="text-sm font-semibold text-brand-white">
              {formatTuition(university.tuitionMin, university.tuitionMax, university.currency)}
            </p>
            <p className="mt-1 text-xs text-brand-gray">{university.languages.join(" · ")}</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={handleCompare}
          disabled={!inComparison && isFull}
          aria-pressed={inComparison}
          aria-label={inComparison ? "Müqayisədən çıxar" : "Müqayisəyə əlavə et"}
          className={cn(
            "inline-flex h-10 items-center justify-center gap-2 rounded-full border px-4 text-xs font-semibold transition-colors",
            inComparison
              ? "border-brand-red bg-brand-red/10 text-brand-red"
              : "border-brand-border text-brand-gray hover:border-brand-red/50 hover:text-brand-white",
            !inComparison && isFull && "cursor-not-allowed opacity-40"
          )}
        >
          <GitCompare className="h-3.5 w-3.5" />
          {inComparison ? "Çıxar" : "Müqayisə"}
        </button>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-brand-border bg-brand-charcoal transition-colors hover:border-brand-red/40">
      <Link href={`/universitetler/${university.slug}`} className="flex flex-1 flex-col">
        <ImageFallback
          alt={university.name}
          label={university.name}
          subtitle={`${university.city}, ${university.country}`}
          className="h-48 rounded-none sm:h-52"
        />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-brand-gray">{university.city}</p>
              <h3 className="mt-1 text-xl font-bold text-brand-white group-hover:text-brand-red transition-colors">
                {university.name}
              </h3>
            </div>
            <span className="shrink-0 rounded-full bg-white/5 px-2.5 py-1 text-xs text-brand-gray">
              {TYPE_LABELS[university.type]}
            </span>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-brand-gray">
            {university.overview}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {university.popularPrograms.slice(0, 3).map((p) => (
              <span
                key={p}
                className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-brand-gray"
              >
                {p}
              </span>
            ))}
          </div>
          <div className="mt-auto flex items-center justify-between pt-5">
            <span className="text-sm font-semibold text-brand-white">
              {formatTuition(university.tuitionMin, university.tuitionMax, university.currency)}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-brand-red">
              <GraduationCap className="h-3.5 w-3.5" />
              Ətraflı
            </span>
          </div>
        </div>
      </Link>
      <div className="border-t border-brand-border px-5 py-3 sm:px-6">
        <button
          type="button"
          onClick={handleCompare}
          disabled={!inComparison && isFull}
          aria-pressed={inComparison}
          className={cn(
            "inline-flex w-full items-center justify-center gap-2 rounded-full border py-2 text-xs font-semibold transition-colors",
            inComparison
              ? "border-brand-red bg-brand-red/10 text-brand-red"
              : "border-brand-border text-brand-gray hover:border-brand-red/50 hover:text-brand-white",
            !inComparison && isFull && "cursor-not-allowed opacity-40"
          )}
        >
          <GitCompare className="h-3.5 w-3.5" />
          {inComparison ? "Müqayisədən çıxar" : "Müqayisəyə əlavə et"}
        </button>
      </div>
    </article>
  );
}
