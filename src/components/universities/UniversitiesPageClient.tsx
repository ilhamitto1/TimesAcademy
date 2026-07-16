"use client";

import { useCallback, useMemo, useState, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Grid3X3, LayoutList, Search, SlidersHorizontal, X } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { UniversityCard } from "@/components/universities/UniversityCard";
import { UniversityFilters } from "@/components/universities/UniversityFilters";
import { ComparisonTray } from "@/components/universities/ComparisonTray";
import { universities } from "@/data/universities";
import { countries } from "@/data/countries";
import { programs } from "@/data/programs";
import { cn } from "@/lib/utils";
import type { University } from "@/types";

export interface UniversityFiltersState {
  q: string;
  country: string;
  city: string;
  program: string;
  type: string;
  language: string;
  tuition: string;
  admission: string;
  sort: string;
  view: "grid" | "list";
}

const DEFAULT_FILTERS: UniversityFiltersState = {
  q: "",
  country: "",
  city: "",
  program: "",
  type: "",
  language: "",
  tuition: "",
  admission: "",
  sort: "name",
  view: "grid",
};

function parseFilters(params: URLSearchParams): UniversityFiltersState {
  return {
    q: params.get("q") ?? "",
    country: params.get("country") ?? "",
    city: params.get("city") ?? "",
    program: params.get("program") ?? "",
    type: params.get("type") ?? "",
    language: params.get("language") ?? "",
    tuition: params.get("tuition") ?? "",
    admission: params.get("admission") ?? "",
    sort: params.get("sort") ?? "name",
    view: params.get("view") === "list" ? "list" : "grid",
  };
}

function matchesTuition(uni: University, tuition: string) {
  if (!tuition) return true;
  const max = uni.tuitionMax;
  if (tuition === "free") return uni.tuitionMin === 0 && max <= 5000;
  if (tuition === "0-5000") return max <= 5000;
  if (tuition === "5000-10000") return max > 5000 && max <= 10000;
  if (tuition === "10000+") return max > 10000;
  return true;
}

function filterUniversities(list: University[], filters: UniversityFiltersState) {
  const programName = programs.find((p) => p.slug === filters.program)?.name;

  return list.filter((uni) => {
    const q = filters.q.trim().toLowerCase();
    const searchMatch =
      !q ||
      uni.name.toLowerCase().includes(q) ||
      uni.city.toLowerCase().includes(q) ||
      uni.country.toLowerCase().includes(q) ||
      uni.popularPrograms.some((p) => p.toLowerCase().includes(q));

    const countryMatch = !filters.country || uni.countrySlug === filters.country;
    const cityMatch = !filters.city || uni.city === filters.city;
    const typeMatch = !filters.type || uni.type === filters.type;
    const languageMatch = !filters.language || uni.languages.includes(filters.language);
    const tuitionMatch = matchesTuition(uni, filters.tuition);
    const admissionMatch =
      !filters.admission || uni.admissionType.includes(filters.admission);
    const programMatch =
      !programName ||
      uni.popularPrograms.some((p) =>
        p.toLowerCase().includes(programName.toLowerCase().split(" ")[0] ?? "")
      );

    return (
      searchMatch &&
      countryMatch &&
      cityMatch &&
      typeMatch &&
      languageMatch &&
      tuitionMatch &&
      admissionMatch &&
      programMatch
    );
  });
}

function sortUniversities(list: University[], sort: string) {
  const sorted = [...list];
  switch (sort) {
    case "tuition-asc":
      return sorted.sort((a, b) => a.tuitionMax - b.tuitionMax);
    case "tuition-desc":
      return sorted.sort((a, b) => b.tuitionMax - a.tuitionMax);
    case "city":
      return sorted.sort((a, b) => a.city.localeCompare(b.city, "az"));
    default:
      return sorted.sort((a, b) => a.name.localeCompare(b.name, "az"));
  }
}

const FILTER_LABELS: Record<keyof UniversityFiltersState, string> = {
  q: "Axtarış",
  country: "Ölkə",
  city: "Şəhər",
  program: "İxtisas",
  type: "Tip",
  language: "Dil",
  tuition: "Təhsil haqqı",
  admission: "Qəbul",
  sort: "Sıralama",
  view: "Görünüş",
};

export function UniversitiesPageClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(searchParams.get("q") ?? "");

  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);

  const cities = useMemo(
    () => [...new Set(universities.map((u) => u.city))].sort((a, b) => a.localeCompare(b, "az")),
    []
  );

  const languages = useMemo(
    () =>
      [...new Set(universities.flatMap((u) => u.languages))].sort((a, b) =>
        a.localeCompare(b, "az")
      ),
    []
  );

  const filtered = useMemo(() => {
    const result = filterUniversities(universities, filters);
    return sortUniversities(result, filters.sort);
  }, [filters]);

  const updateFilters = useCallback(
    (updates: Partial<UniversityFiltersState>) => {
      const next = { ...filters, ...updates };
      const params = new URLSearchParams();
      Object.entries(next).forEach(([key, value]) => {
        if (value && value !== DEFAULT_FILTERS[key as keyof UniversityFiltersState]) {
          params.set(key, value);
        }
      });
      startTransition(() => {
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
      });
    },
    [filters, pathname, router]
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters({ q: searchInput.trim() });
  };

  const resetFilters = () => {
    setSearchInput("");
    startTransition(() => {
      router.replace(pathname, { scroll: false });
    });
  };

  const activeChips = useMemo(() => {
    const chips: { key: keyof UniversityFiltersState; label: string; value: string }[] = [];

    if (filters.q) chips.push({ key: "q", label: `"${filters.q}"`, value: "" });
    if (filters.country) {
      const name = countries.find((c) => c.slug === filters.country)?.name ?? filters.country;
      chips.push({ key: "country", label: name, value: "" });
    }
    if (filters.city) chips.push({ key: "city", label: filters.city, value: "" });
    if (filters.program) {
      const name = programs.find((p) => p.slug === filters.program)?.name ?? filters.program;
      chips.push({ key: "program", label: name, value: "" });
    }
    if (filters.type) {
      chips.push({
        key: "type",
        label: filters.type === "dovlet" ? "Dövlət" : "Özəl",
        value: "",
      });
    }
    if (filters.language) chips.push({ key: "language", label: filters.language, value: "" });
    if (filters.tuition) chips.push({ key: "tuition", label: filters.tuition, value: "" });
    if (filters.admission) {
      chips.push({
        key: "admission",
        label: filters.admission === "attestat" ? "Attestatla" : "İmtahanla",
        value: "",
      });
    }

    return chips;
  }, [filters]);

  return (
    <>
      <PageHero
        title="Universitet kəşfi"
        description="Ölkə, şəhər, ixtisas, dil və büdcəyə görə filterlə — sənə uyğun variantları müqayisə et. Qəbul şərtləri universitetə görə dəyişə bilər."
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Universitetlər" },
        ]}
      />

      <section className="bg-brand-black py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSearch} className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-gray" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Universitet, şəhər və ya ixtisas axtar..."
              className="w-full rounded-2xl border border-brand-border bg-brand-charcoal py-4 pl-12 pr-4 text-brand-white outline-none focus:border-brand-red"
            />
          </form>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <motion.p
              key={filtered.length}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-brand-gray"
            >
              <span className="text-2xl font-bold text-brand-white">{filtered.length}</span>{" "}
              universitet tapıldı
              {isPending ? " · yenilənir..." : null}
            </motion.p>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={filters.sort}
                onChange={(e) => updateFilters({ sort: e.target.value })}
                aria-label="Sıralama"
                className="rounded-full border border-brand-border bg-brand-charcoal px-4 py-2 text-sm text-brand-soft-white"
              >
                <option value="name">Ada görə</option>
                <option value="city">Şəhərə görə</option>
                <option value="tuition-asc">Təhsil haqqı (aşağı)</option>
                <option value="tuition-desc">Təhsil haqqı (yuxarı)</option>
              </select>

              <div className="flex rounded-full border border-brand-border p-1">
                <button
                  type="button"
                  onClick={() => updateFilters({ view: "grid" })}
                  aria-pressed={filters.view === "grid"}
                  className={cn(
                    "rounded-full p-2 transition-colors",
                    filters.view === "grid" ? "bg-brand-red text-white" : "text-brand-gray"
                  )}
                >
                  <Grid3X3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => updateFilters({ view: "list" })}
                  aria-pressed={filters.view === "list"}
                  className={cn(
                    "rounded-full p-2 transition-colors",
                    filters.view === "list" ? "bg-brand-red text-white" : "text-brand-gray"
                  )}
                >
                  <LayoutList className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-brand-border px-4 py-2 text-sm font-semibold text-brand-soft-white lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filterlər
              </button>
            </div>
          </div>

          {activeChips.length > 0 ? (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => updateFilters({ [chip.key]: chip.value })}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-red/30 bg-brand-red/10 px-3 py-1 text-xs font-medium text-brand-soft-white"
                >
                  {FILTER_LABELS[chip.key]}: {chip.label}
                  <X className="h-3 w-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-semibold text-brand-red"
              >
                Hamısını sıfırla
              </button>
            </div>
          ) : null}

          <div className="mt-10 grid gap-8 lg:grid-cols-[260px_1fr]">
            <aside className="hidden lg:block">
              <div className="glass sticky top-28 rounded-2xl p-5">
                <UniversityFilters
                  filters={filters}
                  cities={cities}
                  languages={languages}
                  onChange={(key, value) => updateFilters({ [key]: value })}
                  onReset={resetFilters}
                />
              </div>
            </aside>

            <div>
              {filtered.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-brand-border py-20 text-center">
                  <p className="text-lg font-semibold text-brand-white">
                    Uyğun universitet tapılmadı
                  </p>
                  <p className="mt-2 text-sm text-brand-gray">
                    Filterləri dəyişdirin və ya komandamızdan fərdi tövsiyə alın.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-6 text-sm font-semibold text-brand-red"
                  >
                    Filterləri sıfırla
                  </button>
                </div>
              ) : (
                <div
                  className={cn(
                    filters.view === "grid"
                      ? "grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
                      : "flex flex-col gap-4"
                  )}
                >
                  {filtered.map((uni) => (
                    <UniversityCard key={uni.slug} university={uni} view={filters.view} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <ComparisonTray />

      <AnimatePresence>
        {drawerOpen ? (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9990] bg-black/70 lg:hidden"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed inset-y-0 right-0 z-[9991] w-full max-w-sm overflow-y-auto bg-brand-charcoal p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-brand-white">Filterlər</p>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Bağla"
                  className="rounded-full p-2 text-brand-gray hover:bg-white/5"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6">
                <UniversityFilters
                  filters={filters}
                  cities={cities}
                  languages={languages}
                  onChange={(key, value) => updateFilters({ [key]: value })}
                  onReset={resetFilters}
                  idPrefix="mobile"
                />
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="mt-8 w-full rounded-full bg-brand-red py-3 text-sm font-semibold text-white"
              >
                Nəticələri göstər ({filtered.length})
              </button>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}
