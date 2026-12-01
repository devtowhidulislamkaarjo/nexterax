import React from "react";
import type { Metadata } from "next";
import { PortfolioWebsiteView } from "@/components/PortfolioWebsiteView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/services/portfolio-website/`;
const EN_URL = `${SITE_URL}/en/services/portfolio-website/`;
const EN_DESC =
  "Build a fast personal portfolio website (.com) for physicians, advocates, founders, architects, and consultants in Bangladesh in 3 to 5 business days.";

export const metadata: Metadata = {
  title: "Personal Portfolio Website Development BD | NexteraX",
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
    title: "Personal Portfolio Website Development BD | NexteraX",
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
        alt: "Personal Portfolio Website Development in Bangladesh by NexteraX Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Personal Portfolio Website Development BD | NexteraX",
    description: EN_DESC,
    images: ["/services-social-preview.jpg"],
  },
};

const enPortfolioSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${EN_URL}#webpage`,
      url: EN_URL,
      name: "Personal Portfolio and Executive Website Development in Bangladesh",
      description: EN_DESC,
      inLanguage: "en",
      datePublished: "2026-12-01T00:00:00+06:00",
      dateModified: "2026-12-01T00:00:00+06:00",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "Service",
      "@id": `${EN_URL}#service`,
      name: "Personal Portfolio & Executive Brand Website Development",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "BD",
      description: EN_DESC,
    },
  ],
};

export default function EnglishPortfolioWebsitePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(enPortfolioSchema) }}
      />
      <PortfolioWebsiteView initialLang="en" />
    </>
  );
}
