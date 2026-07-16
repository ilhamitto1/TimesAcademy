"use client";

import { MessageCircle, Send } from "lucide-react";
import { contact } from "@/data/contact";
import { cn, whatsappLink } from "@/lib/utils";
import { useModal } from "@/context/ModalContext";
import { useLanguage } from "@/context/LanguageContext";

export function StickyMobileCTA() {
  const { openModal } = useModal();
  const { t } = useLanguage();

  return (
    <div
      className={cn(
        "sticky-mobile-cta fixed inset-x-0 bottom-0 z-[9985] flex gap-2 border-t border-brand-border bg-brand-charcoal/95 p-3 backdrop-blur-xl",
        "md:hidden"
      )}
    >
      <button
        type="button"
        onClick={() => openModal()}
        data-cursor="Müraciət"
        className={cn(
          "flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-red px-4 py-3.5 text-sm font-semibold text-brand-white",
          "transition-colors hover:bg-brand-red-dark",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-red focus-visible:ring-offset-2 focus-visible:ring-offset-brand-charcoal"
        )}
      >
        <Send className="h-4 w-4" aria-hidden />
        {t.nav.apply}
      </button>

      <a
        href={whatsappLink(contact.whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Yaz"
        aria-label={t.common.whatsapp}
        className={cn(
          "flex h-[3.25rem] w-[3.25rem] shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-600 text-brand-white",
          "transition-colors hover:bg-emerald-500",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-charcoal"
        )}
      >
        <MessageCircle className="h-5 w-5" aria-hidden />
      </a>
    </div>
  );
}
