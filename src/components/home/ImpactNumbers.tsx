"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatsCounter } from "@/components/ui/StatsCounter";
import { statistics } from "@/data/statistics";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function ImpactNumbers() {
  const sectionRef = useRef<HTMLElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (!dialRef.current) return;

      gsap.to(dialRef.current, {
        rotate: 90,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom 30%",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-brand-charcoal py-20 sm:py-28"
      aria-label="Rəqəmlərlə təsir"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border border-brand-red/10"
      />
      <div
        ref={dialRef}
        aria-hidden
        className="pointer-events-none absolute -right-16 top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-full border border-dashed border-brand-red/25 lg:block"
      >
        <div className="absolute left-1/2 top-2 h-1/2 w-px origin-bottom -translate-x-1/2 bg-brand-red/60" />
        {[...Array(12)].map((_, i) => (
          <span
            key={i}
            className="absolute left-1/2 top-3 h-2 w-px origin-bottom -translate-x-1/2 bg-white/20"
            style={{ transform: `translateX(-50%) rotate(${i * 30}deg)` }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Nəticələr"
          title="Vaxtın dəyərini rəqəmlərlə göstəririk"
          description="Hər rəqəm bir tələbənin gələcəyinə atılan addımı və komandamızın öhdəliyini əks etdirir."
          align="center"
          className="mb-14 sm:mb-20"
        />
        <StatsCounter stats={statistics} variant="timeline" />
      </div>
    </section>
  );
}
