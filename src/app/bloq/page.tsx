import type { Metadata } from "next";
import { BlogListingContent } from "@/components/blog/BlogListingContent";
import { siteConfig } from "@/data/contact";

export const metadata: Metadata = {
  title: `Bloq | ${siteConfig.name}`,
  description:
    "Xaricdə təhsil, qəbul prosesi, ixtisas seçimi və tələbə həyatı haqqında məqalələr.",
};

export default function BlogPage() {
  return <BlogListingContent />;
}
