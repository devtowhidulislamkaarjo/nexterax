import React from "react";
import type { Metadata } from "next";
import { ClientFeedbackView } from "@/components/ClientFeedbackView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/feedback/`;
const EN_URL = `${SITE_URL}/en/feedback/`;
const EN_DESC =
  "Share your project review and experience working with NexteraX Digital on your website, portfolio, e-commerce store, CRM, or ERP system.";

export const metadata: Metadata = {
  title: "Client Feedback & Project Review | NexteraX Digital",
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
    title: "Client Feedback & Project Review | NexteraX Digital",
    description: EN_DESC,
    url: EN_URL,
    siteName: "NexteraX Digital | Banijjo Studio",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
    images: [
      {
        url: "/images/feedback-header-banner.jpg",
        width: 1600,
        height: 400,
        alt: "Banijjo Studio Client Feedback and Project Review",
      },
    ],
  },
};

export default function EnglishFeedbackPage() {
  return <ClientFeedbackView initialLang="en" />;
}
