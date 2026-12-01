import React from "react";
import type { Metadata } from "next";
import { EcommercePricingView } from "@/components/EcommercePricingView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/ecommerce-website-price-bangladesh/`;
const EN_URL = `${SITE_URL}/en/ecommerce-website-price-bangladesh/`;
const EN_DESC =
  "See transparent one-time e-commerce website package prices in Bangladesh from BDT 25,000 with 0% commission, courier APIs, and 3-year cost comparison.";

export const metadata: Metadata = {
  title: "E-Commerce Website Price in Bangladesh | Banijjo Studio",
  description: EN_DESC,
  keywords: [
    "ecommerce website price in bangladesh",
    "online shop website banate koto khoroch",
    "shopify alternative in bangladesh",
    "f-commerce website builder bangladesh",
    "facebook page to website bangladesh",
    "ecommerce website with steadfast pathao courier",
    "Banijjo Studio pricing",
  ],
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
    title: "E-Commerce Website Price in Bangladesh | Banijjo Studio",
    description: EN_DESC,
    url: EN_URL,
    siteName: "Banijjo Studio",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
    images: [
      {
        url: "/banijjo-social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "E-Commerce Website Price in Bangladesh by Banijjo Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Website Price in Bangladesh | Banijjo Studio",
    description: EN_DESC,
    images: ["/banijjo-social-preview.jpg"],
  },
};

const enPricingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${EN_URL}#webpage`,
      url: EN_URL,
      name: "E-Commerce Website Price in Bangladesh (2026 Packages & TCO Guide)",
      description: EN_DESC,
      inLanguage: "en",
      datePublished: "2026-12-01T00:00:00+06:00",
      dateModified: "2026-12-01T00:00:00+06:00",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${EN_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "E-Commerce Website Price in Bangladesh",
          item: EN_URL,
        },
      ],
    },
  ],
};

export default function EnglishEcommercePricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(enPricingSchema) }}
      />
      <EcommercePricingView initialLang="en" />
    </>
  );
}
