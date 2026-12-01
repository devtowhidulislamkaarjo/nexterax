import React from "react";
import type { Metadata } from "next";
import { CustomServicesView } from "@/components/CustomServicesView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/services/`;
const EN_URL = `${SITE_URL}/en/services/`;
const EN_DESC =
  "Build fast corporate websites, personal portfolios, private office CRMs, and modular ERP software in Bangladesh with Banijjo Studio.";

export const metadata: Metadata = {
  title: "Custom Website, CRM & ERP Services BD | Banijjo Studio",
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
    title: "Custom Website, CRM & ERP Services BD | Banijjo Studio",
    description: EN_DESC,
    url: EN_URL,
    siteName: "Banijjo Studio",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
    images: [
      {
        url: "/services-social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Custom Website, Portfolio, CRM and ERP Software Engineering by Banijjo Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Website, CRM & ERP Services BD | Banijjo Studio",
    description: EN_DESC,
    images: ["/services-social-preview.jpg"],
  },
};

export default function EnglishCustomServicesPage() {
  return <CustomServicesView initialLang="en" />;
}
