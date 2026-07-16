"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { MobileMenu } from "@/components/layout/MobileMenu";
import type { Locale } from "@/types";

const locales: { code: Locale; label: string }[] = [
  { code: "az", label: "AZ" },
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

export function Header() {
  const { t, locale, setLocale } = useLanguage();
  const { openModal } = useModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <motion.div
          animate={{
            paddingTop: scrolled ? 0 : 4,
            paddingBottom: scrolled ? 0 : 4,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-7xl"
        >
          <motion.div
            animate={{
              height: scrolled ? 64 : 72,
              borderRadius: scrolled ? 999 : 0,
              backgroundColor: scrolled
                ? "rgba(17, 18, 21, 0.72)"
                : "rgba(17, 18, 21, 0)",
              boxShadow: scrolled
                ? "0 12px 40px rgba(0, 0, 0, 0.35)"
                : "0 0 0 rgba(0, 0, 0, 0)",
            }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              "pointer-events-auto flex items-center justify-between px-4 sm:px-6",
              scrolled && "glass border border-brand-border"
            )}
          >
            <div className="flex min-w-[140px] items-center lg:min-w-[180px]">
              <Link href="/" data-cursor="link" aria-label="Ana səhifə">
                <Logo size={scrolled ? "sm" : "md"} />
              </Link>
            </div>

            <DesktopNav />

            <div className="flex min-w-[140px] items-center justify-end gap-2 sm:gap-3 lg:min-w-[180px]">
              <div className="hidden items-center gap-1 rounded-full border border-brand-border p-1 sm:flex">
                {locales.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLocale(item.code)}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors",
                      locale === item.code
                        ? "bg-brand-red text-brand-white"
                        : "text-brand-gray hover:text-brand-soft-white"
                    )}
                    aria-label={`Dil: ${item.label}`}
                    data-cursor="button"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <MagneticButton
                size="sm"
                className="hidden md:inline-flex"
                onClick={() => openModal()}
              >
                {t.nav.cta}
              </MagneticButton>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="flex size-10 items-center justify-center rounded-full border border-brand-border text-brand-soft-white transition-colors hover:border-brand-red hover:text-brand-red lg:hidden"
                aria-label="Menyunu aç"
                data-cursor="button"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
