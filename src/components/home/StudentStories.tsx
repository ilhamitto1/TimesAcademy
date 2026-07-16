"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin, Play, VolumeX } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageFallback } from "@/components/ui/ImageFallback";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function StudentStories() {
  const [expandedId, setExpandedId] = useState<string | null>(
    testimonials[0]?.id ?? null
  );
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const toggleMute = (id: string) => {
    setMutedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      className="bg-brand-charcoal py-20 sm:py-28"
      aria-label="Tələbə hekayələri"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Hekayələr"
          title="Onların yolu Times Academy ilə başladı"
          description="Real tələbələrin təcrübələri — vəd yox, yol hekayəsi."
          align="center"
          className="mb-14 sm:mb-20"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {testimonials.map((item, index) => {
            const isExpanded = expandedId === item.id;
            const isMuted = mutedMap[item.id] !== false;

            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className={cn(
                  "overflow-hidden rounded-3xl border border-brand-border bg-brand-black/50",
                  isExpanded && "lg:col-span-2"
                )}
              >
                <div
                  className={cn(
                    "grid",
                    isExpanded ? "lg:grid-cols-[1.2fr_1fr]" : "grid-cols-1"
                  )}
                >
                  <div className="relative">
                    {item.type === "video" ? (
                      <div className="relative">
                        <ImageFallback
                          alt={`${item.name} video hekayəsi`}
                          label={item.name}
                          subtitle={`${item.program} · ${item.university}`}
                          className="aspect-video rounded-none"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <button
                            type="button"
                            aria-label={`${item.name} videosunu oynat`}
                            className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-red/90 text-white transition-transform hover:scale-105"
                          >
                            <Play className="h-6 w-6 fill-current" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleMute(item.id)}
                          aria-label={isMuted ? "Səsi aç" : "Səsi bağla"}
                          aria-pressed={isMuted}
                          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm"
                        >
                          <VolumeX className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <ImageFallback
                        alt={item.name}
                        label={item.name}
                        subtitle={item.university}
                        className="aspect-[4/3] rounded-none sm:aspect-video"
                      />
                    )}
                  </div>

                  <div className="flex flex-col p-5 sm:p-6 lg:p-8">
                    <blockquote className="text-lg font-medium leading-relaxed text-brand-white sm:text-xl">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>

                    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-brand-gray">
                      <span className="font-semibold text-brand-soft-white">
                        {item.name}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.city}, {item.country}
                      </span>
                      <span>{item.year}</span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-5 text-sm leading-relaxed text-brand-gray sm:text-base">
                            {item.story}
                          </p>
                          <div className="mt-5 grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl border border-brand-border p-3">
                              <p className="text-xs uppercase tracking-wider text-brand-gray">
                                Əvvəl
                              </p>
                              <p className="mt-1 text-sm text-brand-soft-white">
                                {item.before}
                              </p>
                            </div>
                            <div className="rounded-xl border border-brand-red/30 bg-brand-red/5 p-3">
                              <p className="text-xs uppercase tracking-wider text-brand-red">
                                İndi
                              </p>
                              <p className="mt-1 text-sm text-brand-white">
                                {item.after}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>

                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isExpanded}
                      className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-brand-red transition-colors hover:text-brand-white"
                    >
                      {isExpanded ? "Bağla" : "Hekayəni oxu"}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          isExpanded && "rotate-180"
                        )}
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
