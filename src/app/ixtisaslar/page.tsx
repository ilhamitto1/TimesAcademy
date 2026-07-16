import type { Metadata } from "next";
import { ProgramsPageContent } from "@/components/programs/ProgramsPageContent";
import { siteConfig } from "@/data/contact";

export const metadata: Metadata = {
  title: `İxtisaslar | ${siteConfig.name}`,
  description:
    "Tibb, mühəndislik, biznes, hüquq və digər ixtisaslar üzrə universitet seçimi və fərdi konsultasiya.",
};

export default function ProgramsPage() {
  return <ProgramsPageContent />;
}
