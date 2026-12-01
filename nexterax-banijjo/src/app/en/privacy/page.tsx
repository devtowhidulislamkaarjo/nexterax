import React from "react";
import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/privacy/`;
const EN_URL = `${SITE_URL}/en/privacy/`;
const EN_DESC =
  "Read how NexteraX Digital and Banijjo Studio handle visitor data, isolated client databases, analytics, and Google AdSense advertising cookies.";

export const metadata: Metadata = {
  title: "Privacy Policy | Banijjo Studio & NexteraX Digital",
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
    title: "Privacy Policy | Banijjo Studio & NexteraX Digital",
    description: EN_DESC,
    url: EN_URL,
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
  },
};

export default function EnglishPrivacyPolicyPage() {
  return <LegalDocumentView slug="privacy" initialLang="en" />;
}
