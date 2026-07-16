"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { useIsCoarsePointer, useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function CustomCursor() {
  const coarse = useIsCoarsePointer();
  const reduced = useReducedMotion();
  const enabled = !coarse && !reduced;
  const [label, setLabel] = useState<string | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const dotX = useSpring(mouseX, { stiffness: 700, damping: 38, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 38, mass: 0.25 });
  const ringX = useSpring(mouseX, { stiffness: 140, damping: 24, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 140, damping: 24, mass: 0.55 });

  useEffect(() => {
    document.body.classList.toggle("cursor-none-desktop", enabled);
    return () => {
      document.body.classList.remove("cursor-none-desktop");
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      const target = event.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;

      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor ?? null);
        setIsHovering(true);
      } else {
        setLabel(null);
        setIsHovering(false);
      }
    };

    const handleLeave = () => {
      mouseX.set(-100);
      mouseY.set(-100);
      setLabel(null);
      setIsHovering(false);
    };

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[10001] hidden md:block" aria-hidden>
      <motion.div
        className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red"
        style={{ left: dotX, top: dotY }}
      />
      <motion.div
        className={cn(
          "absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-brand-red/70 transition-[width,height] duration-200",
          isHovering ? "h-16 w-16" : "h-10 w-10"
        )}
        style={{ left: ringX, top: ringY }}
      >
        <AnimatePresence>
          {label ? (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-[10px] font-semibold uppercase tracking-wider text-brand-white"
            >
              {label}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
