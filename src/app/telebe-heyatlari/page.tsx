import type { Metadata } from "next";
import { StoriesPageContent } from "@/components/stories/StoriesPageContent";
import { siteConfig } from "@/data/contact";

export const metadata: Metadata = {
  title: `Tələbə hekayələri | ${siteConfig.name}`,
  description:
    "Times Academy tələbələrinin real təcrübələri — Türkiyə və Avropada təhsil yol hekayələri.",
};

export default function StoriesPage() {
  return <StoriesPageContent />;
}
