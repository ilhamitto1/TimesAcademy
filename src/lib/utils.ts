import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPhone(phone: string) {
  return phone.replace(/\s/g, "");
}

export function telLink(phone: string) {
  return `tel:+994${formatPhone(phone).replace(/^0/, "")}`;
}

export function whatsappLink(number: string, text?: string) {
  const base = `https://wa.me/${number}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function formatTuition(min: number, max: number, currency: string) {
  if (min === 0 && max === 0) return "Pulsuz / dövlət";
  if (min === 0) return `0 – ${max.toLocaleString()} ${currency}`;
  return `${min.toLocaleString()} – ${max.toLocaleString()} ${currency}`;
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/ə/g, "e")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
