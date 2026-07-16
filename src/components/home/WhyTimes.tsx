"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whySteps } from "@/data/statistics";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function WhyTimes() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current || !pinRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${whySteps.length * 55}%`,
        pin: pinRef.current,
        scrub: 0.5,
        onUpdate: (self) => {
          const index = Math.min(
            whySteps.length - 1,
            Math.floor(self.progress * whySteps.length)
          );
          setActiveIndex(index);
          if (progressRef.current) {
            progressRef.current.style.transform = `scaleY(${self.progress})`;
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-black"
      aria-label="Niyə Times Academy"
    >
      <div ref={pinRef} className="min-h-[100svh] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Fərqimiz"
            title="Sadəcə qəbul deyil. Doğru gələcəyə yönləndirmə."
            description="Universitet seçimindən təhsil boyu dəstəyə qədər — hər addımda sənin tərəfdəyik."
            className="mb-12 lg:mb-16"
          />

          <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div className="relative hidden lg:block">
              <div
                aria-hidden
                className="absolute left-3 top-0 h-full w-px bg-brand-border"
              />
              <div
                ref={progressRef}
                aria-hidden
                className="absolute left-3 top-0 h-full w-px origin-top bg-brand-red"
                style={{ transform: "scaleY(0)" }}
              />
              <ol className="space-y-6">
                {whySteps.map((step, index) => (
                  <li
                    key={step.id}
                    className={cn(
                      "relative pl-10 text-sm transition-colors duration-300",
                      activeIndex === index
                        ? "font-semibold text-brand-red"
                        : "text-brand-gray"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute left-0 top-0.5 flex h-6 w-6 items-center justify-center rounded-full border text-xs",
                        activeIndex === index
                          ? "border-brand-red bg-brand-red/10 text-brand-red"
                          : "border-brand-border text-brand-gray"
                      )}
                    >
                      {step.id}
                    </span>
                    {step.title}
                  </li>
                ))}
              </ol>
            </div>

            <div className="relative min-h-[320px] sm:min-h-[380px]">
              {whySteps.map((step, index) => (
                <motion.article
                  key={step.id}
                  initial={false}
                  animate={{
                    opacity: activeIndex === index ? 1 : 0,
                    y: activeIndex === index ? 0 : reduced ? 0 : 24,
                    scale: activeIndex === index ? 1 : 0.98,
                  }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    "absolute inset-0",
                    activeIndex === index
                      ? "pointer-events-auto z-10"
                      : "pointer-events-none z-0"
                  )}
                  aria-hidden={activeIndex !== index}
                >
                  <div className="glass h-full rounded-3xl p-6 sm:p-8 lg:p-10">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-red">
                      Addım {step.id}
                    </p>
                    <h3 className="mt-4 text-2xl font-bold text-brand-white sm:text-3xl lg:text-4xl">
                      {step.title}
                    </h3>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-brand-gray sm:text-lg">
                      {step.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div className="mt-10 flex gap-2 overflow-x-auto pb-2 lg:hidden">
            {whySteps.map((step, index) => (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                  activeIndex === index
                    ? "border-brand-red bg-brand-red/10 text-brand-red"
                    : "border-brand-border text-brand-gray"
                )}
              >
                {step.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
