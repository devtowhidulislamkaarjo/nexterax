import React from "react";
import type { Metadata } from "next";
import { CrmSoftwareView } from "@/components/CrmSoftwareView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/services/crm-erp-software/`;
const EN_URL = `${SITE_URL}/en/services/crm-erp-software/`;
const EN_DESC =
  "Build a private internal office and sales CRM software in Bangladesh with lead pipelines, executive call KPIs, due ledgers, and zero monthly seat fees.";

export const metadata: Metadata = {
  title: "Custom Office & Sales CRM Software BD | NexteraX",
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
    title: "Custom Office & Sales CRM Software BD | NexteraX",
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
        alt: "Custom Internal Office and Sales CRM Software in Bangladesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Office & Sales CRM Software BD | NexteraX",
    description: EN_DESC,
    images: ["/services-social-preview.jpg"],
  },
};

const enCrmSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${EN_URL}#webpage`,
      url: EN_URL,
      name: "Custom Internal Office and Sales CRM Software in Bangladesh",
      description: EN_DESC,
      inLanguage: "en",
      datePublished: "2026-12-01T00:00:00+06:00",
      dateModified: "2026-12-01T00:00:00+06:00",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "Service",
      "@id": `${EN_URL}#service`,
      name: "Custom Internal Office & Sales CRM Software Engineering",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "BD",
      description: EN_DESC,
    },
  ],
};

export default function EnglishCrmSoftwarePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(enCrmSchema) }}
      />
      <CrmSoftwareView initialLang="en" />
    </>
  );
}
