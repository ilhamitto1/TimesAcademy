"use client";

import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Stat } from "@/types";

interface StatsCounterProps {
  stats: Stat[];
  className?: string;
  variant?: "grid" | "timeline";
}

export function StatsCounter({
  stats,
  className,
  variant = "grid",
}: StatsCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (variant === "timeline") {
    return (
      <div ref={ref} className={cn("relative", className)}>
        <div
          aria-hidden
          className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-brand-red via-brand-red/40 to-transparent sm:block lg:left-1/2 lg:-translate-x-1/2"
        />
        <div className="grid gap-8 sm:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={cn(
                "relative grid items-center gap-4 sm:grid-cols-2 sm:gap-8",
                index % 2 === 1 && "sm:[&>div:first-child]:order-2"
              )}
            >
              <div className="relative pl-10 sm:pl-0">
                <span
                  aria-hidden
                  className="absolute left-0 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-brand-red/50 bg-brand-charcoal sm:left-auto sm:right-0 sm:top-1/2 sm:-translate-y-1/2 lg:left-1/2 lg:-translate-x-1/2"
                >
                  <span className="h-2 w-2 rounded-full bg-brand-red" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-sm text-brand-gray sm:text-base">
                  {stat.label}
                </p>
              </div>
              <div className="pl-10 sm:pl-0">
                <p className="font-mono text-4xl font-bold tracking-tight text-brand-white sm:text-5xl lg:text-6xl">
                  {stat.prefix}
                  {inView ? (
                    <CountUp
                      end={stat.value}
                      duration={2.2}
                      suffix={stat.suffix}
                      useEasing
                    />
                  ) : (
                    <span>
                      0{stat.suffix}
                    </span>
                  )}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8",
        className
      )}
    >
      {stats.map((stat, index) => (
        <motion.div
          key={stat.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.06 }}
          className="text-center sm:text-left"
        >
          <p className="font-mono text-3xl font-bold text-brand-white sm:text-4xl lg:text-5xl">
            {stat.prefix}
            {inView ? (
              <CountUp
                end={stat.value}
                duration={2}
                suffix={stat.suffix}
                useEasing
              />
            ) : (
              <span>0{stat.suffix}</span>
            )}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-brand-gray sm:text-sm">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
