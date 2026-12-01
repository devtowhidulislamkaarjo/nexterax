import React from "react";
import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/terms/`;
const EN_URL = `${SITE_URL}/en/terms/`;
const EN_DESC =
  "Review the commercial and legal terms governing Banijjo Studio e-commerce storefronts and custom software engineering by NexteraX Digital.";

export const metadata: Metadata = {
  title: "Terms of Service | Banijjo Studio & NexteraX Digital",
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
    title: "Terms of Service | Banijjo Studio & NexteraX Digital",
    description: EN_DESC,
    url: EN_URL,
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
  },
};

export default function EnglishTermsPage() {
  return <LegalDocumentView slug="terms" initialLang="en" />;
}
