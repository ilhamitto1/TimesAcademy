import type { Metadata } from "next";
import { Suspense } from "react";
import { siteConfig } from "@/data/contact";
import { UniversitiesPageClient } from "@/components/universities/UniversitiesPageClient";

export const metadata: Metadata = {
  title: `Universitetlər | ${siteConfig.name}`,
  description:
    "Türkiyə və Avropada universitetləri ölkə, şəhər, ixtisas, dil və təhsil haqqına görə filterləyin. Qəbul şərtləri universitetə görə dəyişə bilər.",
};

function UniversitiesLoading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-brand-black">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-red border-t-transparent" />
    </div>
  );
}

export default function UniversitiesPage() {
  return (
    <Suspense fallback={<UniversitiesLoading />}>
      <UniversitiesPageClient />
    </Suspense>
  );
}
