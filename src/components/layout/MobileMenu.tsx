"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mail,
  MessageCircle,
  Phone,
  Send,
  X,
} from "lucide-react";
import { InstagramIcon, TikTokIcon } from "@/components/ui/SocialIcons";
import { navigation } from "@/data/navigation";
import { contact } from "@/data/contact";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";
import { cn } from "@/lib/utils";
import { telLink } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { MagneticButton } from "@/components/ui/MagneticButton";
import type { Locale } from "@/types";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLabelKeys: Record<string, keyof ReturnType<typeof useLanguage>["t"]["nav"]> = {
  "/": "home",
  "/universitetler": "universities",
  "/olkeler": "countries",
  "/ixtisaslar": "programs",
  "/qebul": "admission",
  "/haqqimizda": "about",
  "/telebe-heyatlari": "stories",
  "/bloq": "blog",
  "/elaqe": "contact",
};

const locales: { code: Locale; label: string }[] = [
  { code: "az", label: "AZ" },
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
];

function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const { t, locale, setLocale } = useLanguage();
  const { openModal } = useModal();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleApply = () => {
    openModal();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80] lg:hidden"
          initial={{ clipPath: "circle(0% at calc(100% - 2rem) 2rem)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 2rem) 2rem)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 2rem) 2rem)" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute inset-0 bg-brand-charcoal" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(47,107,255,0.18),transparent_55%)]" />

          <div className="relative flex h-full flex-col overflow-y-auto px-6 pb-10 pt-6">
            <div className="mb-10 flex items-center justify-between">
              <Logo size="sm" />
              <button
                type="button"
                onClick={onClose}
                className="flex size-11 items-center justify-center rounded-full border border-brand-border text-brand-soft-white transition-colors hover:border-brand-red hover:text-brand-red"
                aria-label={t.common.close}
                data-cursor="button"
              >
                <X className="size-5" />
              </button>
            </div>

            <nav aria-label="Mobil naviqasiya">
              <ul className="space-y-1">
                {navigation.map((item, index) => {
                  const labelKey = navLabelKeys[item.href];
                  const label = labelKey ? t.nav[labelKey] : item.label;
                  const active = isNavActive(pathname, item.href);

                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.08 + index * 0.05,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "block rounded-2xl px-2 py-3 text-3xl font-bold tracking-tight transition-colors",
                          active
                            ? "text-brand-red"
                            : "text-brand-soft-white hover:text-brand-white"
                        )}
                        data-cursor="link"
                      >
                        {label}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
              className="mt-10"
            >
              <MagneticButton
                className="w-full"
                size="lg"
                onClick={handleApply}
              >
                {t.nav.apply}
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.52, duration: 0.4 }}
              className="mt-8 space-y-3"
            >
              {contact.phones.map((phone) => (
                <a
                  key={phone}
                  href={telLink(phone)}
                  className="flex items-center gap-3 text-brand-gray transition-colors hover:text-brand-soft-white"
                  data-cursor="link"
                >
                  <Phone className="size-4 text-brand-red" />
                  <span className="text-sm font-medium">{phone}</span>
                </a>
              ))}
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 text-brand-gray transition-colors hover:text-brand-soft-white"
                data-cursor="link"
              >
                <Mail className="size-4 text-brand-red" />
                <span className="text-sm font-medium">{contact.email}</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58, duration: 0.4 }}
              className="mt-8 flex items-center gap-3"
            >
              <a
                href={contact.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-11 items-center justify-center rounded-full border border-brand-border text-brand-gray transition-colors hover:border-brand-red hover:text-brand-red"
                aria-label="Instagram"
                data-cursor="link"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={contact.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-11 items-center justify-center rounded-full border border-brand-border text-brand-gray transition-colors hover:border-brand-red hover:text-brand-red"
                aria-label="TikTok"
                data-cursor="link"
              >
                <TikTokIcon className="size-4" />
              </a>
              <a
                href={contact.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-11 items-center justify-center rounded-full border border-brand-border text-brand-gray transition-colors hover:border-brand-red hover:text-brand-red"
                aria-label="WhatsApp"
                data-cursor="link"
              >
                <MessageCircle className="size-4" />
              </a>
              <a
                href={contact.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-11 items-center justify-center rounded-full border border-brand-border text-brand-gray transition-colors hover:border-brand-red hover:text-brand-red"
                aria-label="Telegram"
                data-cursor="link"
              >
                <Send className="size-4" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.64, duration: 0.4 }}
              className="mt-8 flex items-center gap-2"
            >
              {locales.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLocale(item.code)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
                    locale === item.code
                      ? "bg-brand-red text-brand-white"
                      : "border border-brand-border text-brand-gray hover:text-brand-soft-white"
                  )}
                  data-cursor="button"
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
