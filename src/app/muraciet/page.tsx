import type { Metadata } from "next";
import { ApplicationPageForm } from "@/components/forms/ApplicationPageForm";
import { siteConfig } from "@/data/contact";

export const metadata: Metadata = {
  title: `Müraciət | ${siteConfig.name}`,
  description:
    "Times Academy müraciət formu — attestatla xaricdə təhsil üçün fərdi konsultasiya və qəbul dəstəyi.",
};

export default function ApplicationPage() {
  return <ApplicationPageForm />;
}
