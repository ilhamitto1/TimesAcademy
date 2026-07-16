"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={scrollToTop}
          data-cursor="Yuxarı"
          aria-label="Yuxarı qayıt"
          className={cn(
            "fixed bottom-24 right-5 z-[9980] flex h-11 w-11 items-center justify-center rounded-full",
            "border border-brand-border bg-brand-charcoal/90 text-brand-white backdrop-blur-md",
            "transition-colors hover:border-brand-red hover:bg-brand-red hover:text-brand-white",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black",
            "md:bottom-8"
          )}
        >
          <ArrowUp className="h-4 w-4" aria-hidden />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
