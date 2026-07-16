import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsCounter } from "@/components/ui/StatsCounter";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ImageFallback } from "@/components/ui/ImageFallback";
import { JsonLd, educationalOrganizationSchema, localBusinessSchema } from "@/components/seo/JsonLd";
import { aboutTimeline, aboutValues, statistics } from "@/data/statistics";
import { siteConfig } from "@/data/contact";

export const metadata: Metadata = {
  title: `Haqqımızda | ${siteConfig.name}`,
  description:
    "Times Academy — xaricdə təhsil yolunda fərdi konsultasiya, universitet seçimi və sənədləşmə dəstəyi.",
};

const TEAM = [
  { name: "Konsultasiya komandası", role: "Qəbul və ixtisas məsləhəti" },
  { name: "Sənədləşmə qrupu", role: "Tərcümə və müraciət dəstəyi" },
  { name: "Tələbə dəstək", role: "Qeydiyyat və uyğunlaşma" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[localBusinessSchema(), educationalOrganizationSchema()]} />

      <PageHero
        title="Times Academy haqqında"
        description="2018-ci ildən bəri tələbələrə xaricdə təhsil yolunda şəffaf, fərdi və davamlı dəstək göstəririk."
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Haqqımızda" },
        ]}
      />

      <section className="bg-brand-black py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Missiyamız"
                title="Təhsil yolunu birlikdə qururuq"
                description="Times Academy olaraq məqsədimiz tələbələrə real imkanlar barədə aydın məlumat vermək, uyğun universitet və ixtisas seçimində dəstək olmaq və qəbul prosesini addım-addım izləməkdir."
              />
              <p className="mt-6 text-base leading-relaxed text-brand-gray">
                Biz heç vaxt qarantiyə alınmış qəbul vəd etmirik. Bunun əvəzinə şəffaflıq,
                məsuliyyət və fərdi yanaşma ilə hər tələbənin məqsədinə uyğun plan hazırlayırıq.
              </p>
            </div>
            <ImageFallback
              alt="Times Academy komandası"
              label="Times Academy"
              subtitle="Bakı · Xaricdə təhsil dəstəyi"
              className="aspect-[4/3] w-full rounded-3xl"
            />
          </div>
        </div>
      </section>

      <section className="bg-brand-charcoal py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Dəyərlərimiz"
            title="Nəyə inanırıq"
            align="center"
            className="mb-12"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {aboutValues.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-brand-border bg-brand-black/50 p-6"
              >
                <h3 className="text-lg font-bold text-brand-white">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-gray">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-black py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Tarixçə" title="Yol xəritəmiz" className="mb-12" />
          <div className="relative space-y-8 border-l border-brand-border pl-8">
            {aboutTimeline.map((item) => (
              <article key={item.year} className="relative">
                <span className="absolute -left-[2.35rem] flex h-8 w-8 items-center justify-center rounded-full bg-brand-red text-xs font-bold text-white">
                  {item.year.slice(2)}
                </span>
                <p className="text-xs uppercase tracking-wider text-brand-red">{item.year}</p>
                <h3 className="mt-1 text-lg font-bold text-brand-white">{item.title}</h3>
                <p className="mt-2 text-sm text-brand-gray">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-charcoal py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StatsCounter stats={statistics} />
        </div>
      </section>

      <section className="bg-brand-black py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Komanda"
            title="Sənin yanında olanlar"
            description="Peşəkar komandamız qəbul, sənədləşmə və tələbə dəstəyi üzrə xidmət göstərir."
            className="mb-12"
          />
          <div className="grid gap-6 sm:grid-cols-3">
            {TEAM.map((member) => (
              <article key={member.name} className="text-center">
                <ImageFallback
                  alt={member.name}
                  label={member.name}
                  className="mx-auto aspect-square max-w-[200px] rounded-full"
                />
                <h3 className="mt-4 font-bold text-brand-white">{member.name}</h3>
                <p className="mt-1 text-sm text-brand-gray">{member.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-brand-border bg-brand-charcoal py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-bold text-brand-white">Növbəti addım səndədir</h2>
          <p className="mt-3 text-sm text-brand-gray">
            Pulsuz ilkin konsultasiya ilə məqsədlərini paylaş — birlikdə yol xəritəsi çıxaraq.
          </p>
          <MagneticButton href="/muraciet" className="mt-6">
            Konsultasiya təyin et
          </MagneticButton>
        </div>
      </section>
    </>
  );
}
