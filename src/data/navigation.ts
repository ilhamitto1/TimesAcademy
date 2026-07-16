import type { NavItem } from "@/types";

export const navigation: NavItem[] = [
  { label: "Ana səhifə", href: "/" },
  { label: "Universitetlər", href: "/universitetler", mega: "universities" },
  { label: "Ölkələr", href: "/olkeler", mega: "countries" },
  { label: "İxtisaslar", href: "/ixtisaslar" },
  { label: "Qəbul", href: "/qebul" },
  { label: "Haqqımızda", href: "/haqqimizda" },
  { label: "Tələbə hekayələri", href: "/telebe-heyatlari" },
  { label: "Bloq", href: "/bloq" },
  { label: "Əlaqə", href: "/elaqe" },
];

export const footerNav = {
  company: [
    { label: "Haqqımızda", href: "/haqqimizda" },
    { label: "Qəbul prosesi", href: "/qebul" },
    { label: "Tələbə hekayələri", href: "/telebe-heyatlari" },
    { label: "Bloq", href: "/bloq" },
    { label: "Əlaqə", href: "/elaqe" },
  ],
  explore: [
    { label: "Universitetlər", href: "/universitetler" },
    { label: "Ölkələr", href: "/olkeler" },
    { label: "İxtisaslar", href: "/ixtisaslar" },
    { label: "Müraciət et", href: "/muraciet" },
  ],
  legal: [
    { label: "Məxfilik siyasəti", href: "/mexfilik" },
    { label: "İstifadə şərtləri", href: "/sertler" },
  ],
};
