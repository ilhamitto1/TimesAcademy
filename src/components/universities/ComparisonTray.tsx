"use client";

import { AnimatePresence, motion } from "framer-motion";
import { GitCompare, X } from "lucide-react";
import { useComparison } from "@/context/ComparisonContext";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ComparisonTray() {
  const { items, remove, clear } = useComparison();

  if (items.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        className="fixed bottom-20 left-4 right-4 z-[9980] mx-auto max-w-2xl md:bottom-6 md:left-auto md:right-6"
      >
        <div className="glass flex flex-col gap-3 rounded-2xl border border-brand-border p-4 shadow-2xl sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-red/15 text-brand-red">
              <GitCompare className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-brand-white">
                Müqayisə səbəti ({items.length}/3)
              </p>
              <div className="mt-1 flex flex-wrap gap-2">
                {items.map((uni) => (
                  <span
                    key={uni.slug}
                    className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 text-xs text-brand-gray"
                  >
                    {uni.name.split(" ")[0]}
                    <button
                      type="button"
                      onClick={() => remove(uni.slug)}
                      aria-label={`${uni.name} çıxar`}
                      className="rounded-full p-0.5 hover:bg-white/10 hover:text-brand-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={clear}
              className="rounded-full px-4 py-2 text-xs font-semibold text-brand-gray transition-colors hover:text-brand-white"
            >
              Təmizlə
            </button>
            <MagneticButton
              href={`/universitetler?compare=${items.map((u) => u.slug).join(",")}`}
              size="sm"
            >
              Müqayisə et
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
