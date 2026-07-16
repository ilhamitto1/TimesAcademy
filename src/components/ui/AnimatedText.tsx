"use client";

import { type ElementType } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Use mount animation instead of whileInView (for hero / above-fold) */
  immediate?: boolean;
}

export function AnimatedText({
  text,
  as: Component = "div",
  className,
  delay = 0,
  immediate = false,
}: AnimatedTextProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ").filter(Boolean);

  return (
    <Component className={cn(className)} aria-label={text}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="mr-[0.28em] inline-block overflow-hidden align-bottom last:mr-0"
          >
            <motion.span
              className="inline-block will-change-transform"
              initial={
                reduced
                  ? false
                  : { y: "100%", opacity: 0 }
              }
              {...(immediate
                ? {
                    animate: { y: 0, opacity: 1 },
                  }
                : {
                    whileInView: { y: 0, opacity: 1 },
                    viewport: { once: true, amount: 0.4 },
                  })}
              transition={{
                duration: reduced ? 0 : 0.7,
                delay: reduced ? 0 : delay + index * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </Component>
  );
}
