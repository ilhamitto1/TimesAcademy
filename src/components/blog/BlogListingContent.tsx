"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ImageFallback } from "@/components/ui/ImageFallback";
import { blogPosts, blogCategories } from "@/data/blog";
import { cn } from "@/lib/utils";

export function BlogListingContent() {
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    if (category === "all") return blogPosts;
    return blogPosts.filter((p) => p.category === category);
  }, [category]);

  const featured = blogPosts[0];

  return (
    <>
      <PageHero
        title="Bloq"
        description="Qəbul, ixtisas seçimi, sənədləşmə və tələbə həyatı haqqında faydalı məqalələr."
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Bloq" },
        ]}
      />

      <section className="bg-brand-black py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {featured ? (
            <Link
              href={`/bloq/${featured.slug}`}
              className="group grid overflow-hidden rounded-3xl border border-brand-border bg-brand-charcoal lg:grid-cols-2"
            >
              <ImageFallback
                alt={featured.title}
                label={featured.title}
                className="aspect-[16/10] rounded-none lg:aspect-auto lg:min-h-[320px]"
              />
              <div className="flex flex-col justify-center p-6 sm:p-10">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-red">
                  {featured.category}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-brand-white group-hover:text-brand-red transition-colors sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-brand-gray">{featured.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-red">
                  Oxu
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ) : null}

          <div className="mt-10 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                category === "all"
                  ? "bg-brand-red text-white"
                  : "border border-brand-border text-brand-gray hover:text-brand-white"
              )}
            >
              Hamısı
            </button>
            {blogCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  category === cat
                    ? "bg-brand-red text-white"
                    : "border border-brand-border text-brand-gray hover:text-brand-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                href={`/bloq/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-brand-border bg-brand-charcoal transition-colors hover:border-brand-red/40"
              >
                <ImageFallback
                  alt={post.title}
                  label={post.category}
                  className="aspect-[16/10] rounded-none"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs uppercase tracking-wider text-brand-red">{post.category}</p>
                  <h3 className="mt-2 text-lg font-bold text-brand-white group-hover:text-brand-red transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-brand-gray">{post.excerpt}</p>
                  <p className="mt-4 flex items-center gap-1 text-xs text-brand-gray">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime} · {post.date}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
