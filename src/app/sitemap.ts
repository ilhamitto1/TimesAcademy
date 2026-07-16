import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/contact";
import { blogPosts } from "@/data/blog";
import { countries } from "@/data/countries";
import { universities } from "@/data/universities";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  const staticRoutes = [
    "",
    "/universitetler",
    "/olkeler",
    "/ixtisaslar",
    "/qebul",
    "/haqqimizda",
    "/telebe-heyatlari",
    "/bloq",
    "/elaqe",
    "/muraciet",
    "/mexfilik",
    "/sertler",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const universityRoutes = universities.map((u) => ({
    url: `${base}/universitetler/${u.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const countryRoutes = countries.map((c) => ({
    url: `${base}/olkeler/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const blogRoutes = blogPosts.map((p) => ({
    url: `${base}/bloq/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...universityRoutes, ...countryRoutes, ...blogRoutes];
}
