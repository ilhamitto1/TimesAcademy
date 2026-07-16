import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { UniversityCard } from "@/components/universities/UniversityCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { countries, getCountryBySlug } from "@/data/countries";
import { getUniversitiesByCountry } from "@/data/universities";
import { siteConfig } from "@/data/contact";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) return { title: "Tapılmadı" };

  return {
    title: `${country.name} — Təhsil | ${siteConfig.name}`,
    description: country.overview,
  };
}

export default async function CountryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) notFound();

  const universities = getUniversitiesByCountry(slug);

  return (
    <>
      <PageHero
        title={`${country.flag} ${country.name}`}
        description={country.overview}
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Ölkələr", href: "/olkeler" },
          { label: country.name },
        ]}
      />

      <section className="bg-brand-black py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-brand-white">Üstünlüklər</h2>
                <p className="mt-3 text-base leading-relaxed text-brand-gray">
                  {country.advantage}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-white">Təhsil sistemi</h2>
                <p className="mt-3 text-base leading-relaxed text-brand-gray">
                  {country.educationSystem}
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-brand-white">Populyar şəhərlər</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {country.popularCities.map((city) => (
                    <span
                      key={city}
                      className="inline-flex items-center gap-1 rounded-full border border-brand-border px-4 py-2 text-sm text-brand-soft-white"
                    >
                      <MapPin className="h-3.5 w-3.5 text-brand-red" />
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="glass rounded-2xl p-6">
                <p className="text-xs uppercase tracking-wider text-brand-gray">Xülasə</p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-brand-gray">Təhsil haqqı</dt>
                    <dd className="font-semibold text-brand-white">{country.tuitionRange}</dd>
                  </div>
                  <div>
                    <dt className="text-brand-gray">Yaşayış xərci</dt>
                    <dd className="font-semibold text-brand-white">{country.livingCost}</dd>
                  </div>
                  <div>
                    <dt className="text-brand-gray">Qəbul dövrü</dt>
                    <dd className="font-semibold text-brand-white">{country.applicationPeriod}</dd>
                  </div>
                  <div>
                    <dt className="text-brand-gray">Əməkdaş universitet</dt>
                    <dd className="font-semibold text-brand-white">
                      {country.partnerUniversities}+
                    </dd>
                  </div>
                </dl>
                <MagneticButton href="/muraciet" className="mt-6 w-full">
                  {country.name} haqqında məsləhət
                </MagneticButton>
              </div>

              <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4 text-xs leading-relaxed text-amber-200/90">
                {country.visaDisclaimer}
              </div>
            </aside>
          </div>

          {universities.length > 0 ? (
            <div className="mt-16">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-2xl font-bold text-brand-white">
                  {country.name} universitetləri
                </h2>
                <Link
                  href={`/universitetler?country=${country.slug}`}
                  className="text-sm font-semibold text-brand-red hover:text-brand-white"
                >
                  Hamısına bax
                </Link>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {universities.map((uni) => (
                  <UniversityCard key={uni.slug} university={uni} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
