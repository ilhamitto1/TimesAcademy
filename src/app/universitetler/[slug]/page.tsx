import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UniversityDetailContent } from "@/components/universities/UniversityDetailContent";
import {
  getUniversityBySlug,
  universities,
} from "@/data/universities";
import { siteConfig } from "@/data/contact";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return universities.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const university = getUniversityBySlug(slug);
  if (!university) return { title: "Tapılmadı" };

  return {
    title: `${university.name} | ${siteConfig.name}`,
    description: university.overview,
  };
}

export default async function UniversityDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const university = getUniversityBySlug(slug);
  if (!university) notFound();

  const related = universities
    .filter(
      (u) =>
        u.slug !== university.slug &&
        (u.countrySlug === university.countrySlug ||
          u.popularPrograms.some((p) => university.popularPrograms.includes(p)))
    )
    .slice(0, 3);

  return <UniversityDetailContent university={university} related={related} />;
}
