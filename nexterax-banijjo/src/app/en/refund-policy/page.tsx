import React from "react";
import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/refund-policy/`;
const EN_URL = `${SITE_URL}/en/refund-policy/`;
const EN_DESC =
  "Read clear project delivery schedules, milestone cancellation rules, refund eligibility, and post-launch technical warranty terms at Banijjo Studio.";

export const metadata: Metadata = {
  title: "Refund & Delivery Policy | Banijjo Studio BD",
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
    title: "Refund & Delivery Policy | Banijjo Studio BD",
    description: EN_DESC,
    url: EN_URL,
    siteName: "Banijjo Studio",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
  },
};

export default function EnglishRefundPolicyPage() {
  return <LegalDocumentView slug="refund-policy" initialLang="en" />;
}
