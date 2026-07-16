import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedText } from "@/components/ui/AnimatedText";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  description?: string;
  breadcrumb?: BreadcrumbItem[];
  className?: string;
  align?: "left" | "center";
}

export function PageHero({
  title,
  description,
  breadcrumb,
  className,
  align = "left",
}: PageHeroProps) {
  const centered = align === "center";

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-brand-border bg-brand-black pt-28 pb-16 sm:pt-32 sm:pb-20",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 20% 0%, rgba(47,107,255,0.18), transparent 60%), radial-gradient(ellipse 60% 50% at 90% 20%, rgba(255,255,255,0.04), transparent 55%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {breadcrumb && breadcrumb.length > 0 ? (
          <nav
            aria-label="Breadcrumb"
            className={cn("mb-6", centered && "flex justify-center")}
          >
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-brand-gray sm:text-sm">
              {breadcrumb.map((item, index) => {
                const isLast = index === breadcrumb.length - 1;

                return (
                  <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
                    {index > 0 ? (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden />
                    ) : null}
                    {item.href && !isLast ? (
                      <Link
                        href={item.href}
                        className="transition-colors hover:text-brand-white"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span
                        className={cn(isLast && "font-medium text-brand-white")}
                        aria-current={isLast ? "page" : undefined}
                      >
                        {item.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        <div className={cn("max-w-4xl", centered && "mx-auto text-center")}>
          <AnimatedText
            as="h1"
            text={title}
            className="text-4xl font-bold text-brand-white sm:text-5xl lg:text-6xl xl:text-7xl"
          />

          {description ? (
            <p
              className={cn(
                "mt-6 max-w-2xl text-base leading-relaxed text-brand-gray sm:text-lg",
                centered && "mx-auto"
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
