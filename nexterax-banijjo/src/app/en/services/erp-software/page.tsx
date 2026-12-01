import React from "react";
import type { Metadata } from "next";
import { ErpSoftwareView } from "@/components/ErpSoftwareView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/services/erp-software/`;
const EN_URL = `${SITE_URL}/en/services/erp-software/`;
const EN_DESC =
  "Unify multi-warehouse inventory, procurement, double-entry accounting, and HR payroll inside a custom PostgreSQL 17 ERP in Bangladesh with 0% seat rent.";

export const metadata: Metadata = {
  title: "Custom ERP Software Company in Bangladesh | NexteraX",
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
    title: "Custom ERP Software Company in Bangladesh | NexteraX",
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
        alt: "Custom ERP Software Development Company in Bangladesh by NexteraX Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom ERP Software Company in Bangladesh | NexteraX",
    description: EN_DESC,
    images: ["/services-social-preview.jpg"],
  },
};

const enErpSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${EN_URL}#webpage`,
      url: EN_URL,
      name: "Custom Modular ERP Software Development Company in Bangladesh",
      description: EN_DESC,
      inLanguage: "en",
      datePublished: "2026-12-01T00:00:00+06:00",
      dateModified: "2026-12-01T00:00:00+06:00",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "Service",
      "@id": `${EN_URL}#service`,
      name: "Modular SME & Enterprise ERP Software Development",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "BD",
      description: EN_DESC,
    },
  ],
};

export default function EnglishErpSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(enErpSchema) }}
      />
      <ErpSoftwareView initialLang="en" />
    </>
  );
}
