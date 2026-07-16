"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { processSteps } from "@/data/statistics";
import { useModal } from "@/context/ModalContext";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const { openModal } = useModal();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !sectionRef.current || !lineRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 40%",
            scrub: 1,
            onUpdate: (self) => {
              const index = Math.min(
                processSteps.length - 1,
                Math.floor(self.progress * processSteps.length)
              );
              setActiveStep(index);
            },
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className="bg-brand-charcoal py-20 sm:py-28"
      aria-label="Necə işləyir"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Proses"
          title="4 addımda universitetə qəbul"
          description="Şəffaf mərhələlər, real müddətlər və hər addımda dəstək."
          align="center"
          className="mb-14 sm:mb-20"
        />

        <div className="relative mx-auto max-w-3xl">
          <div
            aria-hidden
            className="absolute left-4 top-0 h-full w-px bg-brand-border sm:left-1/2 sm:-translate-x-1/2"
          />
          <div
            ref={lineRef}
            aria-hidden
            className="absolute left-4 top-0 h-full w-px origin-top bg-brand-red sm:left-1/2 sm:-translate-x-1/2"
            style={{ transform: "scaleY(0)" }}
          />

          <ol className="space-y-10 sm:space-y-14">
            {processSteps.map((step, index) => {
              const isActive = activeStep >= index;

              return (
                <motion.li
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ delay: index * 0.08 }}
                  className={cn(
                    "relative grid gap-4 sm:grid-cols-2 sm:gap-10",
                    index % 2 === 1 && "sm:[&>div:first-child]:order-2"
                  )}
                >
                  <div className="pl-12 sm:pl-0 sm:text-right">
                    <span
                      className={cn(
                        "absolute left-0 flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold sm:left-1/2 sm:-translate-x-1/2",
                        isActive
                          ? "border-brand-red bg-brand-red text-white"
                          : "border-brand-border bg-brand-charcoal text-brand-gray"
                      )}
                    >
                      {step.id}
                    </span>
                    <p className="text-xs uppercase tracking-[0.2em] text-brand-red">
                      {step.duration}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-brand-white sm:text-2xl">
                      {step.title}
                    </h3>
                  </div>

                  <div className="pl-12 sm:pl-0">
                    <div
                      className={cn(
                        "rounded-2xl border p-5 transition-colors sm:p-6",
                        isActive
                          ? "border-brand-red/40 bg-brand-red/5"
                          : "border-brand-border bg-brand-black/40"
                      )}
                    >
                      <p className="text-sm leading-relaxed text-brand-gray sm:text-base">
                        {step.description}
                      </p>
                      <MagneticButton
                        size="sm"
                        variant="link"
                        className="mt-4"
                        onClick={() => openModal()}
                      >
                        {step.action}
                      </MagneticButton>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
