"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Share2 } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ImageFallback } from "@/components/ui/ImageFallback";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { JsonLd, articleSchema } from "@/components/seo/JsonLd";
import { getRelatedPosts } from "@/data/blog";
import { siteConfig } from "@/data/contact";
import type { BlogPost } from "@/types";

function renderSectionContent(paragraphs: string[]) {
  const nodes: React.ReactNode[] = [];
  let index = 0;

  while (index < paragraphs.length) {
    const p = paragraphs[index];

    if (p.startsWith("- ")) {
      const items: string[] = [];
      while (index < paragraphs.length && paragraphs[index].startsWith("- ")) {
        items.push(paragraphs[index].replace(/^-\s+/, ""));
        index += 1;
      }
      nodes.push(
        <ul key={`ul-${index}`} className="mt-4 space-y-2">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-brand-gray">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
              {item}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s/.test(p)) {
      const items: string[] = [];
      while (index < paragraphs.length && /^\d+\.\s/.test(paragraphs[index])) {
        items.push(paragraphs[index].replace(/^\d+\.\s+/, ""));
        index += 1;
      }
      nodes.push(
        <ol key={`ol-${index}`} className="mt-4 list-decimal space-y-2 pl-5 text-brand-gray">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      );
      continue;
    }

    nodes.push(
      <p key={`p-${index}`} className="mt-4 text-base leading-relaxed text-brand-gray">
        {p}
      </p>
    );
    index += 1;
  }

  return nodes;
}

function parseContent(content: string) {
  const lines = content.trim().split("\n");
  const sections: { id: string; title: string; paragraphs: string[] }[] = [];
  let current: { id: string; title: string; paragraphs: string[] } | null = null;

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) {
      if (current) sections.push(current);
      const title = trimmed.replace(/^##\s+/, "");
      current = {
        id: title
          .toLowerCase()
          .replace(/[^\wəıöüşçğ\s-]/gi, "")
          .replace(/\s+/g, "-"),
        title,
        paragraphs: [],
      };
    } else if (trimmed && current) {
      current.paragraphs.push(trimmed);
    }
  });
  if (current) sections.push(current);

  return sections;
}

interface BlogArticleContentProps {
  post: BlogPost;
}

export function BlogArticleContent({ post }: BlogArticleContentProps) {
  const [progress, setProgress] = useState(0);
  const sections = useMemo(() => parseContent(post.content), [post.content]);
  const related = getRelatedPosts(post.slug, 3);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const scrollTop = el.scrollTop;
      const height = el.scrollHeight - el.clientHeight;
      setProgress(height > 0 ? (scrollTop / height) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shareUrl = `${siteConfig.url}/bloq/${post.slug}`;

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: post.title, url: shareUrl });
    } else {
      await navigator.clipboard.writeText(shareUrl);
    }
  };

  return (
    <>
      <JsonLd data={articleSchema(post)} />

      <div
        className="fixed left-0 top-[var(--nav-height)] z-50 h-0.5 bg-brand-red transition-[width] duration-150"
        style={{ width: `${progress}%` }}
        aria-hidden
      />

      <PageHero
        title={post.title}
        description={post.excerpt}
        breadcrumb={[
          { label: "Ana səhifə", href: "/" },
          { label: "Bloq", href: "/bloq" },
          { label: post.title },
        ]}
      />

      <article className="bg-brand-black py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_240px]">
            <div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-brand-gray">
                <span className="rounded-full bg-brand-red/10 px-3 py-1 text-xs font-semibold text-brand-red">
                  {post.category}
                </span>
                <span>{post.author}</span>
                <span>{post.date}</span>
                <span>{post.readTime}</span>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 text-brand-gray hover:text-brand-white"
                >
                  <Share2 className="h-4 w-4" />
                  Paylaş
                </button>
              </div>

              <ImageFallback
                alt={post.title}
                label={post.title}
                className="mt-8 aspect-[21/9] w-full rounded-3xl"
              />

              <div className="prose prose-invert mt-10 max-w-none">
                {sections.map((section) => (
                  <section key={section.id} id={section.id} className="mb-10 scroll-mt-32">
                    <h2 className="text-2xl font-bold text-brand-white">{section.title}</h2>
                    {renderSectionContent(section.paragraphs)}
                  </section>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs text-brand-gray"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {sections.length > 0 ? (
              <aside className="hidden lg:block">
                <nav className="sticky top-28 rounded-2xl border border-brand-border bg-brand-charcoal p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-gray">
                    Mündəricat
                  </p>
                  <ul className="mt-4 space-y-2">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="text-sm text-brand-gray transition-colors hover:text-brand-white"
                        >
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>
            ) : null}
          </div>

          {related.length > 0 ? (
            <section className="mt-16 border-t border-brand-border pt-16">
              <h2 className="text-2xl font-bold text-brand-white">Oxşar məqalələr</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/bloq/${item.slug}`}
                    className="group rounded-2xl border border-brand-border bg-brand-charcoal p-5 transition-colors hover:border-brand-red/40"
                  >
                    <p className="text-xs text-brand-red">{item.category}</p>
                    <h3 className="mt-2 font-bold text-brand-white group-hover:text-brand-red transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-brand-gray">{item.excerpt}</p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-16 rounded-3xl border border-brand-border bg-brand-charcoal p-8 text-center">
            <h3 className="text-xl font-bold text-brand-white">Konsultasiya lazımdır?</h3>
            <p className="mt-2 text-sm text-brand-gray">
              Məqalədə oxuduqlarını öz vəziyyətinə uyğunlaşdırmaq üçün bizimlə əlaqə saxla.
            </p>
            <MagneticButton href="/muraciet" className="mt-5">
              Müraciət et
            </MagneticButton>
          </div>
        </div>
      </article>
    </>
  );
}
