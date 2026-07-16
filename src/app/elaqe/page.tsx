import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd, localBusinessSchema } from "@/components/seo/JsonLd";
import { siteConfig } from "@/data/contact";

export const metadata: Metadata = {
  title: `Əlaqə | ${siteConfig.name}`,
  description:
    "Times Academy ilə əlaqə saxlayın — telefon, WhatsApp, e-poçt və konsultasiya formu.",
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <ContactForm />
    </>
  );
}
