"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { contact } from "@/data/contact";
import { cn, whatsappLink } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

export function WhatsAppButton() {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const href = whatsappLink(contact.whatsapp);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="Yaz"
      aria-label={t.common.whatsapp}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      onFocus={() => setExpanded(true)}
      onBlur={() => setExpanded(false)}
      className={cn(
        "fixed right-5 bottom-[5.5rem] z-[9975] hidden items-center gap-3 overflow-hidden rounded-full",
        "border border-emerald-500/30 bg-emerald-600 text-brand-white shadow-lg shadow-emerald-900/30",
        "transition-colors hover:bg-emerald-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-black",
        "md:flex"
      )}
      animate={{ paddingLeft: expanded ? 20 : 14, paddingRight: expanded ? 20 : 14 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center">
        <MessageCircle className="h-5 w-5" aria-hidden />
      </span>
      <motion.span
        initial={false}
        animate={{
          width: expanded ? "auto" : 0,
          opacity: expanded ? 1 : 0,
        }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden whitespace-nowrap text-sm font-semibold"
      >
        {t.common.whatsapp}
      </motion.span>
    </motion.a>
  );
}
