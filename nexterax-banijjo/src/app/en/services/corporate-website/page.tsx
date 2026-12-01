import React from "react";
import type { Metadata } from "next";
import { CorporateWebsiteView } from "@/components/CorporateWebsiteView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/services/corporate-website/`;
const EN_URL = `${SITE_URL}/en/services/corporate-website/`;
const EN_DESC =
  "Launch fast bilingual corporate websites, company profile portals, and law or advisory web platforms in Bangladesh in 5 to 8 business days.";

export const metadata: Metadata = {
  title: "Corporate & Business Website Development | NexteraX",
  description: EN_DESC,
  alternates: {
    canonical: EN_URL,
    languages: {
      "bn-BD": BN_URL,
      en: EN_URL,
      "en-US": EN_URL,
      "x-default": BN_URL,
    },
  },
  openGraph: {
    title: "Corporate & Business Website Development | NexteraX",
    description: EN_DESC,
    url: EN_URL,
    siteName: "Banijjo Studio | NexteraX Digital",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
    images: [
      {
        url: "/services-social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Corporate and Business Website Development in Bangladesh by NexteraX Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Corporate & Business Website Development | NexteraX",
    description: EN_DESC,
    images: ["/services-social-preview.jpg"],
  },
};

const enCorporateSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${EN_URL}#webpage`,
      url: EN_URL,
      name: "Corporate and Business Website Development in Bangladesh",
      description: EN_DESC,
      inLanguage: "en",
      datePublished: "2026-12-01T00:00:00+06:00",
      dateModified: "2026-12-01T00:00:00+06:00",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "Service",
      "@id": `${EN_URL}#service`,
      name: "Corporate, Institutional & Business Website Development",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "BD",
      description: EN_DESC,
    },
  ],
};

export default function EnglishCorporateWebsitePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(enCorporateSchema) }}
      />
      <CorporateWebsiteView initialLang="en" />
    </>
  );
}
