import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import { siteConfig } from "@/data/contact";
import {
  JsonLd,
  educationalOrganizationSchema,
  localBusinessSchema,
} from "@/components/seo/JsonLd";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | Times Academy",
  },
  description: siteConfig.description,
  keywords: [
    "Times Academy",
    "attestatla qəbul",
    "Türkiyədə təhsil",
    "xaricdə təhsil",
    "universitet qəbulu",
    "Bakı təhsil konsultasiya",
  ],
  authors: [{ name: "Times Academy" }],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="az" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd data={[localBusinessSchema(), educationalOrganizationSchema()]} />
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
