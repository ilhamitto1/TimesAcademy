import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { countries } from "@/data/countries";
import { siteConfig } from "@/data/contact";

export const metadata: Metadata = {
  title: `Ölkələr | ${siteConfig.name}`,
  description:
    "Türkiyə, Polşa, Macarıstan və digər ölkələrdə təhsil imkanlarını kəşf edin. Təhsil haqqı, yaşayış xərcləri və qəbul dövrləri barədə məlumat.",
};

export default function CountriesPage() {
  return (
    <>
      <PageHero
        title="Ölkə kəşfi"
        description="Hər ölkənin təhsil sistemi, xərcləri və üstünlükləri fərqlidir. Sənə uyğun istiqaməti birlikdə müəyyən edirik."
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Ölkələr" },
        ]}
        align="center"
      />

      <section className="bg-brand-black py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bütün istiqamətlər"
            title="Təhsil üçün ölkə seçimi"
            description="Viza və qəbul qaydaları dəyişə bilər — komandamız hər ölkə üzrə aktual məlumat təqdim edir."
            align="center"
            className="mb-14"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {countries.map((country) => (
              <Link
                key={country.slug}
                href={`/olkeler/${country.slug}`}
                className="group flex flex-col rounded-3xl border border-brand-border bg-brand-charcoal p-6 transition-colors hover:border-brand-red/40"
              >
                <div className="flex items-start justify-between">
                  <span className="text-4xl">{country.flag}</span>
                  {country.featured ? (
                    <span className="rounded-full bg-brand-red/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-red">
                      Populyar
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-4 text-xl font-bold text-brand-white group-hover:text-brand-red transition-colors">
                  {country.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-brand-gray">{country.advantage}</p>
                <div className="mt-4 space-y-2 text-sm text-brand-gray">
                  <p>
                    <span className="text-brand-soft-white">Təhsil haqqı:</span>{" "}
                    {country.tuitionRange}
                  </p>
                  <p>
                    <span className="text-brand-soft-white">Yaşayış:</span> {country.livingCost}
                  </p>
                  <p className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {country.partnerUniversities} əməkdaş universitet
                  </p>
                </div>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand-red">
                  Ətraflı bax
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-brand-border bg-brand-charcoal p-8 text-center">
            <h3 className="text-2xl font-bold text-brand-white">Hansı ölkə sənə uyğundur?</h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-brand-gray">
              Büdcə, dil tələbləri və ixtisas məqsədlərinə görə fərdi tövsiyə al.
            </p>
            <MagneticButton href="/muraciet" className="mt-6">
              Pulsuz konsultasiya
            </MagneticButton>
          </div>
        </div>
      </section>
    </>
  );
}
