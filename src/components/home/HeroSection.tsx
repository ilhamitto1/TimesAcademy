"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

const ROTATING_WORDS = ["TÜRKİYƏ", "TƏHSİL", "GƏLƏCƏK", "QƏBUL"];

const FLOATING_CARDS = [
  { title: "İmtahansız qəbul", offset: "top-[18%] left-[4%] lg:left-[8%]" },
  { title: "Attestatla müraciət", offset: "top-[40%] right-[3%] lg:right-[7%]" },
  { title: "1 günə ilkin cavab", offset: "bottom-[24%] left-[6%] lg:left-[12%]" },
];

function OrbitClock({ reduced }: { reduced: boolean }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-[46%] h-[min(92vw,640px)] w-[min(92vw,640px)] -translate-x-1/2 -translate-y-1/2 opacity-70"
    >
      <div
        className={cn(
          "absolute inset-0 rounded-full border border-white/[0.07]",
          !reduced && "orbit-spin"
        )}
      >
        {[0, 45, 90, 135].map((deg) => (
          <span
            key={deg}
            className="absolute left-1/2 top-1/2 h-1/2 w-px origin-bottom bg-gradient-to-t from-transparent via-brand-red/25 to-transparent"
            style={{ transform: `translateX(-50%) rotate(${deg}deg)` }}
          />
        ))}
      </div>
      <div
        className={cn(
          "absolute inset-10 rounded-full border border-dashed border-white/[0.08] sm:inset-14",
          !reduced && "orbit-spin-reverse"
        )}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <Clock className="h-7 w-7 text-brand-red/50 sm:h-9 sm:w-9" />
      </div>
    </div>
  );
}

function RouteMap() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 240"
      className="absolute bottom-[14%] right-[2%] hidden h-36 w-52 opacity-35 sm:block lg:right-[8%] lg:h-40 lg:w-56"
    >
      <defs>
        <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2f6bff" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#2f6bff" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <path
        d="M40 180 Q120 60 200 100 T360 50"
        fill="none"
        stroke="url(#routeGrad)"
        strokeWidth="2"
        strokeDasharray="6 8"
      />
      <circle cx="40" cy="180" r="6" fill="#2f6bff" />
      <text x="28" y="200" fill="#9b9da4" fontSize="10">
        Bakı
      </text>
      <circle cx="360" cy="50" r="6" fill="#f6f4f1" />
      <text x="340" y="38" fill="#9b9da4" fontSize="10">
        TR
      </text>
    </svg>
  );
}

export function HeroSection() {
  const { t } = useLanguage();
  const { openModal } = useModal();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [wordIndex, setWordIndex] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 22, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 22, mass: 0.5 });
  const parallaxX = useTransform(springX, [-0.5, 0.5], [-14, 14]);
  const parallaxY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    if (reduced) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [reduced]);

  const handleMouseMove = (e: { clientX: number; clientY: number }) => {
    if (reduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-brand-black pt-28 pb-24 sm:pt-32"
      aria-label="Hero"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgba(47,107,255,0.16),transparent_58%)]"
      />

      <motion.div style={{ x: parallaxX, y: parallaxY }} className="absolute inset-0">
        <OrbitClock reduced={reduced} />
        <RouteMap />
      </motion.div>

      {!reduced &&
        FLOATING_CARDS.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "glass absolute z-20 hidden max-w-[190px] rounded-2xl px-4 py-3 lg:block",
              card.offset,
              "float-y"
            )}
            style={{ animationDelay: `${i * 1.4}s` }}
          >
            <p className="text-xs font-semibold leading-snug text-brand-white">{card.title}</p>
          </motion.div>
        ))}

      <div className="relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center lg:max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 text-[11px] font-semibold uppercase tracking-[0.32em] text-brand-red sm:mb-6 sm:text-xs"
          >
            Times Academy
          </motion.p>

          <h1 className="text-balance text-[2.15rem] font-bold leading-[1.08] tracking-[-0.03em] text-brand-white sm:text-5xl lg:text-6xl xl:text-7xl">
            <AnimatedText as="span" text={t.hero.title1} immediate className="block" />
            <AnimatedText
              as="span"
              text={t.hero.title2}
              delay={0.15}
              immediate
              className="mt-1 block sm:mt-2"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-brand-white sm:mt-7 sm:text-lg"
          >
            {t.hero.highlight}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-brand-gray sm:mt-4 sm:text-base"
          >
            {t.hero.description}
          </motion.p>

          <div
            aria-hidden
            className="mt-7 flex h-9 items-center justify-center gap-3 sm:mt-8"
          >
            <span className="h-px w-8 bg-white/15 sm:w-12" />
            <div className="relative h-6 min-w-[9.5rem] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center justify-center text-sm font-bold uppercase tracking-[0.28em] text-brand-red"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="h-px w-8 bg-white/15 sm:w-12" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-4"
          >
            <MagneticButton
              size="lg"
              onClick={() => openModal()}
              className="w-full sm:w-auto"
              cursorLabel="Müraciət et"
            >
              {t.hero.primaryCta}
            </MagneticButton>
            <Link
              href="/universitetler"
              data-cursor="Bax"
              className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full border border-white/25 px-7 text-base font-semibold text-brand-soft-white transition-all duration-300 hover:border-brand-red/60 hover:bg-white/[0.03] hover:text-brand-white sm:w-auto"
            >
              {t.hero.secondaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#trust-marquee"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-20 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-brand-gray transition-colors hover:text-brand-white sm:bottom-8"
      >
        <span>{t.common.explore}</span>
        <motion.span
          animate={reduced ? {} : { y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
