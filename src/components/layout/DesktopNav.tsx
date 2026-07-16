"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { navigation } from "@/data/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { MagneticLink } from "@/components/layout/MagneticLink";
import { MegaMenu } from "@/components/layout/MegaMenu";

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

function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function DesktopNav() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [activeMega, setActiveMega] = useState<"universities" | "countries" | null>(
    null
  );

  return (
    <nav
      className="relative hidden items-center justify-center gap-1 lg:flex"
      aria-label="Əsas naviqasiya"
      onMouseLeave={() => setActiveMega(null)}
    >
      <ul className="flex items-center gap-0.5">
        {navigation.map((item) => {
          const labelKey = navLabelKeys[item.href];
          const label = labelKey ? t.nav[labelKey] : item.label;
          const active = isNavActive(pathname, item.href);

          if (item.mega) {
            return (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => setActiveMega(item.mega ?? null)}
              >
                <MagneticLink
                  href={item.href}
                  isActive={active || activeMega === item.mega}
                  dataCursor="nav"
                  onMouseEnter={() => setActiveMega(item.mega ?? null)}
                >
                  <span className="flex items-center gap-1">
                    {label}
                    <ChevronDown
                      className={cn(
                        "size-3.5 transition-transform duration-300",
                        activeMega === item.mega && "rotate-180 text-brand-red"
                      )}
                    />
                  </span>
                </MagneticLink>
              </li>
            );
          }

          return (
            <li key={item.href}>
              <MagneticLink href={item.href} isActive={active} dataCursor="nav">
                {label}
              </MagneticLink>
            </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {activeMega && (
          <MegaMenu
            type={activeMega}
            onClose={() => setActiveMega(null)}
            onMouseEnter={() => setActiveMega(activeMega)}
          />
        )}
      </AnimatePresence>

      <Link href="/muraciet" className="sr-only">
        {t.nav.apply}
      </Link>
    </nav>
  );
}
