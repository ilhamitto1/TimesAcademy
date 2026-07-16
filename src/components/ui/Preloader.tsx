"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { useLanguage } from "@/context/LanguageContext";

const STORAGE_KEY = "ta-preloader-seen";
const DURATION_MS = 2200;

function getSeenSnapshot() {
  if (typeof window === "undefined") return true;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return Boolean(sessionStorage.getItem(STORAGE_KEY)) || reduced;
}

function getServerSnapshot() {
  return true;
}

function subscribeSeen(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export function Preloader() {
  const { t } = useLanguage();
  const alreadySeen = useSyncExternalStore(subscribeSeen, getSeenSnapshot, getServerSnapshot);
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const visible = !alreadySeen && !done;

  useEffect(() => {
    if (alreadySeen) return;

    const start = performance.now();
    let raf = 0;
    let hideTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const next = Math.min(100, Math.round((elapsed / DURATION_MS) * 100));
      setProgress(next);

      if (elapsed < DURATION_MS) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem(STORAGE_KEY, "1");
        hideTimer = window.setTimeout(() => setDone(true), 400);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(hideTimer);
    };
  }, [alreadySeen]);

  const circumference = 2 * Math.PI * 52;
  const strokeOffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[10002] flex flex-col items-center justify-center bg-brand-black"
          aria-hidden={!visible}
          role="presentation"
        >
          <motion.div
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative mb-10">
              <svg
                className="absolute inset-0 -m-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
                viewBox="0 0 120 120"
                aria-hidden
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="var(--brand-red)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeOffset}
                  transform="rotate(-90 60 60)"
                  style={{ transition: "stroke-dashoffset 0.08s linear" }}
                />
              </svg>
              <Logo size="lg" priority />
            </div>

            <p className="mb-6 max-w-xs text-center text-sm leading-relaxed text-brand-gray">
              {t.preloader.text}
            </p>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-widest text-brand-red">
                {String(progress).padStart(3, "0")}%
              </span>
              <div className="h-px w-24 overflow-hidden bg-white/12">
                <div className="h-full bg-brand-red" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
