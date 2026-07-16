import type { Metadata } from "next";
import { AdmissionPageContent } from "@/components/admission/AdmissionPageContent";
import { siteConfig } from "@/data/contact";

export const metadata: Metadata = {
  title: `Qəbul prosesi | ${siteConfig.name}`,
  description:
    "Attestatla xaricdə təhsil üçün qəbul addımları, sənəd checklist və FAQ. Qəbul şərtləri universitetə görə dəyişə bilər.",
};

export default function AdmissionPage() {
  return <AdmissionPageContent />;
}
