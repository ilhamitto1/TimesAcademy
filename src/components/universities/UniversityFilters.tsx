"use client";

import { cn } from "@/lib/utils";
import { countries } from "@/data/countries";
import { programs } from "@/data/programs";
import type { UniversityFiltersState } from "@/components/universities/UniversitiesPageClient";

const TUITION_OPTIONS = [
  { value: "", label: "Hamısı" },
  { value: "free", label: "Pulsuz / 0" },
  { value: "0-5000", label: "0 – 5.000" },
  { value: "5000-10000", label: "5.000 – 10.000" },
  { value: "10000+", label: "10.000+" },
];

const ADMISSION_OPTIONS = [
  { value: "", label: "Hamısı" },
  { value: "attestat", label: "Attestatla" },
  { value: "imtahan", label: "İmtahanla" },
];

const TYPE_OPTIONS = [
  { value: "", label: "Hamısı" },
  { value: "dovlet", label: "Dövlət" },
  { value: "ozel", label: "Özəl" },
];

interface UniversityFiltersProps {
  filters: UniversityFiltersState;
  cities: string[];
  languages: string[];
  onChange: (key: keyof UniversityFiltersState, value: string) => void;
  onReset: () => void;
  className?: string;
  idPrefix?: string;
}

function SelectField({
  label,
  value,
  onChange,
  options,
  id,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  id: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-brand-gray">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-brand-border bg-brand-black px-3 py-2.5 text-sm text-brand-soft-white outline-none focus:border-brand-red"
      >
        {options.map((opt) => (
          <option key={opt.value || "all"} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function UniversityFilters({
  filters,
  cities,
  languages,
  onChange,
  onReset,
  className,
  idPrefix = "filter",
}: UniversityFiltersProps) {
  return (
    <div className={cn("space-y-5", className)}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-brand-white">Filterlər</p>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold text-brand-red transition-colors hover:text-brand-white"
        >
          Sıfırla
        </button>
      </div>

      <SelectField
        id={`${idPrefix}-country`}
        label="Ölkə"
        value={filters.country}
        onChange={(v) => onChange("country", v)}
        options={[
          { value: "", label: "Hamısı" },
          ...countries.map((c) => ({ value: c.slug, label: c.name })),
        ]}
      />

      <SelectField
        id={`${idPrefix}-city`}
        label="Şəhər"
        value={filters.city}
        onChange={(v) => onChange("city", v)}
        options={[
          { value: "", label: "Hamısı" },
          ...cities.map((c) => ({ value: c, label: c })),
        ]}
      />

      <SelectField
        id={`${idPrefix}-program`}
        label="İxtisas"
        value={filters.program}
        onChange={(v) => onChange("program", v)}
        options={[
          { value: "", label: "Hamısı" },
          ...programs.map((p) => ({ value: p.slug, label: p.name })),
        ]}
      />

      <SelectField
        id={`${idPrefix}-type`}
        label="Universitet tipi"
        value={filters.type}
        onChange={(v) => onChange("type", v)}
        options={TYPE_OPTIONS}
      />

      <SelectField
        id={`${idPrefix}-language`}
        label="Tədris dili"
        value={filters.language}
        onChange={(v) => onChange("language", v)}
        options={[
          { value: "", label: "Hamısı" },
          ...languages.map((l) => ({ value: l, label: l })),
        ]}
      />

      <SelectField
        id={`${idPrefix}-tuition`}
        label="Təhsil haqqı"
        value={filters.tuition}
        onChange={(v) => onChange("tuition", v)}
        options={TUITION_OPTIONS}
      />

      <SelectField
        id={`${idPrefix}-admission`}
        label="Qəbul tipi"
        value={filters.admission}
        onChange={(v) => onChange("admission", v)}
        options={ADMISSION_OPTIONS}
      />
    </div>
  );
}
