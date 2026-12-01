import React from "react";
import type { Metadata } from "next";
import { AboutNexteraxView } from "@/components/AboutNexteraxView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/about/`;
const EN_URL = `${SITE_URL}/en/about/`;
const EN_DESC =
  "Founded in Dhaka by Towhidul Islam, NexteraX Digital builds Banijjo Studio e-commerce storefronts, corporate portals, office CRMs, and ERP suites.";

export const metadata: Metadata = {
  title: "About NexteraX Digital & Banijjo Studio | Dhaka, BD",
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
    title: "About NexteraX Digital & Banijjo Studio | Dhaka, BD",
    description: EN_DESC,
    url: EN_URL,
    siteName: "Banijjo Studio | NexteraX Digital",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
    images: [
      {
        url: "/banijjo-social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "About NexteraX Digital and Banijjo Studio in Dhaka, Bangladesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About NexteraX Digital & Banijjo Studio | Dhaka, BD",
    description: EN_DESC,
    images: ["/banijjo-social-preview.jpg"],
  },
};

const enAboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${EN_URL}#aboutpage`,
      url: EN_URL,
      name: "About NexteraX Digital & Banijjo Studio",
      description: EN_DESC,
      inLanguage: "en",
      datePublished: "2026-01-15T00:00:00+06:00",
      dateModified: "2026-12-01T00:00:00+06:00",
      mainEntity: { "@id": `${SITE_URL}/#organization` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${EN_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en/` },
        { "@type": "ListItem", position: 2, name: "About", item: EN_URL },
      ],
    },
  ],
};

export default function EnglishAboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(enAboutSchema) }}
      />
      <AboutNexteraxView initialLang="en" />
    </>
  );
}
