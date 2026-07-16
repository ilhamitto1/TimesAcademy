"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  FileText,
  GraduationCap,
  Home,
  MapPin,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ImageFallback } from "@/components/ui/ImageFallback";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { UniversityCard } from "@/components/universities/UniversityCard";
import { useModal } from "@/context/ModalContext";
import { faqs } from "@/data/faqs";
import { cn, formatTuition } from "@/lib/utils";
import type { University, UniversityType } from "@/types";

const TYPE_LABELS: Record<UniversityType, string> = {
  dovlet: "Dövlət",
  ozel: "Özəl",
};

const SECTIONS = [
  { id: "overview", label: "Ümumi baxış" },
  { id: "requirements", label: "Tələblər" },
  { id: "tuition", label: "Təhsil haqqı" },
  { id: "faculties", label: "Fakültələr" },
  { id: "documents", label: "Sənədlər" },
  { id: "dates", label: "Tarixlər" },
  { id: "campus", label: "Kampus" },
  { id: "faq", label: "FAQ" },
];

interface UniversityDetailContentProps {
  university: University;
  related: University[];
}

export function UniversityDetailContent({ university, related }: UniversityDetailContentProps) {
  const { openModal } = useModal();
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const uniFaqs = faqs.filter((f) =>
    ["qebul", "senedlesme", "diplom", "maliyye"].includes(f.category ?? "")
  );

  return (
    <>
      <PageHero
        title={university.name}
        description={university.overview}
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Universitetlər", href: "/universitetler" },
          { label: university.name },
        ]}
      />

      <section className="relative bg-brand-black pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-12">
            <div>
              <ImageFallback
                alt={university.name}
                label={university.name}
                subtitle={`${university.city}, ${university.country}`}
                className="aspect-[21/9] w-full rounded-3xl"
              />

              <nav
                aria-label="Bölmələr"
                className="sticky top-[var(--nav-height)] z-20 -mx-1 mt-8 flex gap-2 overflow-x-auto border-b border-brand-border pb-3"
              >
                {SECTIONS.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                      activeSection === section.id
                        ? "bg-brand-red text-white"
                        : "bg-brand-charcoal text-brand-gray hover:text-brand-white"
                    )}
                  >
                    {section.label}
                  </a>
                ))}
              </nav>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { icon: Users, label: "Tələbə sayı", value: university.stats.students },
                  { icon: Calendar, label: "Təsis ili", value: university.stats.founded },
                  {
                    icon: Award,
                    label: "Reytinq",
                    value: university.stats.ranking ?? "Regional",
                  },
                  {
                    icon: MapPin,
                    label: "Yerləşmə",
                    value: `${university.city}, ${university.country}`,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-brand-border bg-brand-charcoal p-4"
                  >
                    <stat.icon className="h-5 w-5 text-brand-red" />
                    <p className="mt-2 text-xs uppercase tracking-wider text-brand-gray">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-brand-white">{stat.value}</p>
                  </div>
                ))}
              </div>

              <section id="overview" className="scroll-mt-32 mt-14">
                <h2 className="text-2xl font-bold text-brand-white">Ümumi baxış</h2>
                <p className="mt-4 text-base leading-relaxed text-brand-gray">
                  {university.overview}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-brand-gray">
                    {TYPE_LABELS[university.type]}
                  </span>
                  {university.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full bg-white/5 px-3 py-1 text-xs text-brand-gray"
                    >
                      {lang}
                    </span>
                  ))}
                  {university.scholarship ? (
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                      Təqaüd imkanı ola bilər
                    </span>
                  ) : null}
                </div>
              </section>

              <section id="requirements" className="scroll-mt-32 mt-14">
                <h2 className="flex items-center gap-2 text-2xl font-bold text-brand-white">
                  <CheckCircle2 className="h-6 w-6 text-brand-red" />
                  Qəbul tələbləri
                </h2>
                <ul className="mt-4 space-y-2">
                  {university.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2 text-sm text-brand-gray sm:text-base"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                      {req}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-200/90">
                  Qəbul şərtləri proqramdan asılı olaraq dəyişə bilər. Heç bir qəbul nəticəsi
                  qarantiyaya alınmır — komandamız real imkanlar barədə məlumat verir.
                </p>
              </section>

              <section id="tuition" className="scroll-mt-32 mt-14">
                <h2 className="flex items-center gap-2 text-2xl font-bold text-brand-white">
                  <GraduationCap className="h-6 w-6 text-brand-red" />
                  Təhsil haqqı
                </h2>
                <p className="mt-4 text-3xl font-bold text-brand-white">
                  {formatTuition(
                    university.tuitionMin,
                    university.tuitionMax,
                    university.currency
                  )}
                  <span className="ml-2 text-base font-normal text-brand-gray">/ il</span>
                </p>
                <p className="mt-3 text-sm text-brand-gray">
                  Təhsil haqqı proqram, dil və tələbə statusuna görə fərqlənə bilər. Dəqiq rəqəmlər
                  konsultasiya zamanı aydınlaşdırılır.
                </p>
              </section>

              <section id="faculties" className="scroll-mt-32 mt-14">
                <h2 className="flex items-center gap-2 text-2xl font-bold text-brand-white">
                  <BookOpen className="h-6 w-6 text-brand-red" />
                  Fakültələr və populyar ixtisaslar
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {university.faculties.map((f) => (
                    <span
                      key={f}
                      className="rounded-xl border border-brand-border px-4 py-2 text-sm text-brand-soft-white"
                    >
                      {f}
                    </span>
                  ))}
                </div>
                <div className="mt-6">
                  <p className="text-xs uppercase tracking-wider text-brand-gray">
                    Populyar ixtisaslar
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {university.popularPrograms.map((p) => (
                      <Link
                        key={p}
                        href="/ixtisaslar"
                        className="rounded-full bg-brand-red/10 px-3 py-1 text-xs text-brand-red hover:bg-brand-red/20"
                      >
                        {p}
                      </Link>
                    ))}
                  </div>
                </div>
              </section>

              <section id="documents" className="scroll-mt-32 mt-14">
                <h2 className="flex items-center gap-2 text-2xl font-bold text-brand-white">
                  <FileText className="h-6 w-6 text-brand-red" />
                  Lazımi sənədlər
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {university.documents.map((doc) => (
                    <li
                      key={doc}
                      className="rounded-xl border border-brand-border bg-brand-charcoal px-4 py-3 text-sm text-brand-soft-white"
                    >
                      {doc}
                    </li>
                  ))}
                </ul>
              </section>

              <section id="dates" className="scroll-mt-32 mt-14">
                <h2 className="flex items-center gap-2 text-2xl font-bold text-brand-white">
                  <Calendar className="h-6 w-6 text-brand-red" />
                  Müraciət tarixləri
                </h2>
                <p className="mt-4 text-base text-brand-gray">{university.applicationDates}</p>
              </section>

              <section id="campus" className="scroll-mt-32 mt-14">
                <h2 className="flex items-center gap-2 text-2xl font-bold text-brand-white">
                  <Building2 className="h-6 w-6 text-brand-red" />
                  Kampus və yaşayış
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-brand-border p-5">
                    <p className="text-xs uppercase tracking-wider text-brand-gray">Kampus</p>
                    <p className="mt-2 text-sm leading-relaxed text-brand-soft-white">
                      {university.campus}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-brand-border p-5">
                    <p className="flex items-center gap-1 text-xs uppercase tracking-wider text-brand-gray">
                      <Home className="h-3.5 w-3.5" />
                      Yataqxana
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-brand-soft-white">
                      {university.accommodation}
                    </p>
                  </div>
                </div>
              </section>

              <section className="mt-14 rounded-2xl border border-brand-border bg-brand-charcoal p-6">
                <h2 className="text-lg font-bold text-brand-white">Diplom tanınması</h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-gray">
                  Diplomun Azərbaycanda və digər ölkələrdə tanınması proqram, universitet və
                  qanunvericiliyə görə dəyişə bilər. Rəsmi tanınma qaydaları dəyişkəndir —
                  konsultasiyada aktual məlumat istiqamətində dəstək veririk.
                </p>
              </section>

              <section className="mt-14">
                <h2 className="text-2xl font-bold text-brand-white">Qalereya</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <ImageFallback
                      key={n}
                      alt={`${university.name} kampus ${n}`}
                      label={`Kampus ${n}`}
                      className="aspect-[4/3]"
                    />
                  ))}
                </div>
              </section>

              <section id="faq" className="scroll-mt-32 mt-14">
                <h2 className="text-2xl font-bold text-brand-white">Tez-tez verilən suallar</h2>
                <FAQAccordion faqs={uniFaqs.slice(0, 5)} className="mt-6" />
              </section>

              {related.length > 0 ? (
                <section className="mt-16">
                  <h2 className="text-2xl font-bold text-brand-white">Oxşar universitetlər</h2>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {related.map((uni) => (
                      <UniversityCard key={uni.slug} university={uni} />
                    ))}
                  </div>
                </section>
              ) : null}
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-4 rounded-3xl border border-brand-border bg-brand-charcoal p-6">
                <p className="text-xs uppercase tracking-wider text-brand-gray">Müraciət paneli</p>
                <p className="text-lg font-bold text-brand-white">{university.name}</p>
                <p className="text-sm text-brand-gray">
                  {university.city}, {university.country}
                </p>
                <p className="text-sm font-semibold text-brand-white">
                  {formatTuition(
                    university.tuitionMin,
                    university.tuitionMax,
                    university.currency
                  )}
                </p>
                <MagneticButton
                  className="w-full"
                  onClick={() =>
                    openModal({
                      university: university.name,
                      country: university.country,
                      message: `${university.name} universitetinə müraciət haqqında məlumat istəyirəm.`,
                    })
                  }
                >
                  Müraciət et
                </MagneticButton>
                <MagneticButton
                  variant="outline"
                  className="w-full"
                  href="/qebul"
                >
                  Qəbul prosesi
                </MagneticButton>
                <p className="text-[11px] leading-relaxed text-brand-gray">
                  Müraciət nəticəsi universitetin qərarındır. Times Academy prosesi izləyir və
                  məlumatlandırır.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
