import React from "react";
import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/cookie-policy/`;
const EN_URL = `${SITE_URL}/en/cookie-policy/`;
const EN_DESC =
  "Learn how nexterax-digital.com uses essential, analytics, and Google AdSense advertising cookies and how to manage your consent preferences.";

export const metadata: Metadata = {
  title: "Cookie & Advertising Policy | Banijjo Studio BD",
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
    title: "Cookie & Advertising Policy | Banijjo Studio BD",
    description: EN_DESC,
    url: EN_URL,
    siteName: "Banijjo Studio",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
  },
};

export default function EnglishCookiePolicyPage() {
  return <LegalDocumentView slug="cookie-policy" initialLang="en" />;
}
