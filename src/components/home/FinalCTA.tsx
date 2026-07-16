"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { useModal } from "@/context/ModalContext";
import { contact } from "@/data/contact";
import { whatsappLink } from "@/lib/utils";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export function FinalCTA() {
  const { openModal } = useModal();
  const reduced = useReducedMotion();
  const ctaRef = useRef<HTMLDivElement>(null);
  const [handAngle, setHandAngle] = useState(0);

  useEffect(() => {
    const updateHand = () => {
      if (!ctaRef.current) return;
      const section = ctaRef.current.closest("section");
      if (!section) return;
      const sectionRect = section.getBoundingClientRect();
      const ctaRect = ctaRef.current.getBoundingClientRect();
      const cx = sectionRect.left + sectionRect.width / 2;
      const cy = sectionRect.top + sectionRect.height / 2;
      const tx = ctaRect.left + ctaRect.width / 2;
      const ty = ctaRect.top + ctaRect.height / 2;
      const angle = (Math.atan2(ty - cy, tx - cx) * 180) / Math.PI + 90;
      setHandAngle(angle);
    };

    updateHand();
    window.addEventListener("resize", updateHand);
    window.addEventListener("scroll", updateHand, { passive: true });
    return () => {
      window.removeEventListener("resize", updateHand);
      window.removeEventListener("scroll", updateHand);
    };
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-brand-black py-24 sm:py-32"
      aria-label="Son çağırış"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(120vw,720px)] w-[min(120vw,720px)] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="absolute inset-0 rounded-full border border-white/6" />
        <div className="absolute inset-8 rounded-full border border-dashed border-brand-red/15 sm:inset-16" />
        {[...Array(12)].map((_, i) => (
          <span
            key={i}
            className="absolute left-1/2 top-4 h-3 w-px origin-bottom -translate-x-1/2 bg-white/15 sm:top-8 sm:h-4"
            style={{
              transform: `translateX(-50%) rotate(${i * 30}deg)`,
              transformOrigin: "bottom center",
              top: "4%",
              height: "8%",
            }}
          />
        ))}
        <div
          className="absolute left-1/2 top-1/2 h-[38%] w-1 origin-bottom -translate-x-1/2 bg-gradient-to-t from-brand-red via-brand-red/80 to-transparent transition-transform duration-500"
          style={{ transform: `translateX(-50%) rotate(${handAngle}deg)` }}
        />
        <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-red shadow-[0_0_24px_rgba(47,107,255,0.6)]" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(47,107,255,0.12),transparent_65%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <AnimatedText
          as="h2"
          text="Bir qərar gələcəyinin istiqamətini dəyişə bilər."
          className="text-3xl font-bold text-brand-white sm:text-4xl lg:text-5xl xl:text-6xl"
        />
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-brand-gray sm:text-lg">
          Universitet və ixtisas seçimini təsadüfə buraxma. Times Academy
          komandası ilə pulsuz konsultasiyaya başla.
        </p>

        <div
          ref={ctaRef}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton size="lg" onClick={() => openModal()}>
            Pulsuz konsultasiya al
          </MagneticButton>
          <a
            href={whatsappLink(
              contact.whatsapp,
              "Salam! Times Academy saytından yazıram. Konsultasiya istəyirəm."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-brand-border px-7 text-base font-semibold text-brand-soft-white transition-colors hover:border-brand-red/50 hover:text-brand-white"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp-da yaz
          </a>
        </div>

        {!reduced ? (
          <p className="mt-8 text-xs uppercase tracking-[0.25em] text-brand-gray">
            Vaxt gələcəyi qurmaq vaxtıdır
          </p>
        ) : null}
      </div>
    </section>
  );
}
