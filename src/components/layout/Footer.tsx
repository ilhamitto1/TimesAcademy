"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { contact } from "@/data/contact";
import { countries } from "@/data/countries";
import { programs } from "@/data/programs";
import { footerNav } from "@/data/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { telLink } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { InstagramIcon, TikTokIcon } from "@/components/ui/SocialIcons";

const popularPrograms = programs.slice(0, 6);
const footerCountries = countries.slice(0, 6);

export function Footer() {
  const { t } = useLanguage();
  const phraseRef = useRef<HTMLDivElement>(null);
  const phraseInView = useInView(phraseRef, { once: true, margin: "-80px" });
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-brand-border bg-brand-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(47,107,255,0.14),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_100%,rgba(47,107,255,0.08),transparent_45%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-red/50 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 pb-10 pt-20 lg:px-8 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr] lg:gap-20">
          <div>
            <Logo size="md" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-brand-gray">
              Times Academy — attestatla Türkiyə və xarici universitetlərə qəbul,
              ixtisas seçimi və sənədləşmə üzrə peşəkar təhsil konsultasiyası.
            </p>

            <div className="mt-8 space-y-3">
              {contact.phones.map((phone) => (
                <a
                  key={phone}
                  href={telLink(phone)}
                  className="flex items-center gap-3 text-sm text-brand-gray transition-colors hover:text-brand-soft-white"
                  data-cursor="link"
                >
                  <Phone className="size-4 shrink-0 text-brand-red" />
                  {phone}
                </a>
              ))}
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 text-sm text-brand-gray transition-colors hover:text-brand-soft-white"
                data-cursor="link"
              >
                <Mail className="size-4 shrink-0 text-brand-red" />
                {contact.email}
              </a>
              <p className="flex items-start gap-3 text-sm text-brand-gray">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-red" />
                {contact.address}
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={contact.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-brand-border text-brand-gray transition-colors hover:border-brand-red hover:text-brand-red"
                aria-label="Instagram"
                data-cursor="link"
              >
                <InstagramIcon className="size-4" />
              </a>
              <a
                href={contact.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-brand-border text-brand-gray transition-colors hover:border-brand-red hover:text-brand-red"
                aria-label="TikTok"
                data-cursor="link"
              >
                <TikTokIcon className="size-4" />
              </a>
              <a
                href={contact.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-brand-border text-brand-gray transition-colors hover:border-brand-red hover:text-brand-red"
                aria-label="WhatsApp"
                data-cursor="link"
              >
                <MessageCircle className="size-4" />
              </a>
              <a
                href={contact.social.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-brand-border text-brand-gray transition-colors hover:border-brand-red hover:text-brand-red"
                aria-label="Telegram"
                data-cursor="link"
              >
                <Send className="size-4" />
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
                Şirkət
              </h3>
              <ul className="space-y-2.5">
                {footerNav.company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-brand-gray transition-colors hover:text-brand-soft-white"
                      data-cursor="link"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
                Kəşf et
              </h3>
              <ul className="space-y-2.5">
                {footerNav.explore.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-brand-gray transition-colors hover:text-brand-soft-white"
                      data-cursor="link"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
                Ölkələr
              </h3>
              <ul className="space-y-2.5">
                {footerCountries.map((country) => (
                  <li key={country.slug}>
                    <Link
                      href={`/olkeler/${country.slug}`}
                      className="text-sm text-brand-gray transition-colors hover:text-brand-soft-white"
                      data-cursor="link"
                    >
                      {country.flag} {country.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
                Populyar ixtisaslar
              </h3>
              <ul className="space-y-2.5">
                {popularPrograms.map((program) => (
                  <li key={program.slug}>
                    <Link
                      href={`/ixtisaslar/${program.slug}`}
                      className="text-sm text-brand-gray transition-colors hover:text-brand-soft-white"
                      data-cursor="link"
                    >
                      {program.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div
          ref={phraseRef}
          className="relative mt-20 overflow-hidden border-t border-brand-border py-14 lg:mt-28 lg:py-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={phraseInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center text-[clamp(1.75rem,5vw,4.5rem)] font-bold leading-[1.05] tracking-tight text-brand-soft-white"
          >
            <span className="text-outline mr-3 text-brand-red/30">
              {t.footer.phrase}
            </span>
            <span className="text-brand-white">{t.footer.phrase}</span>
          </motion.p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-brand-border pt-8 text-xs text-brand-gray sm:flex-row">
          <p>
            © {year} Times Academy. {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            {footerNav.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-brand-soft-white"
                data-cursor="link"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
