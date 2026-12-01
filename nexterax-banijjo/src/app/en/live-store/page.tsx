import React from "react";
import type { Metadata } from "next";
import { LiveStoreDirectoryView } from "@/components/LiveStoreDirectoryView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/live-store/`;
const EN_URL = `${SITE_URL}/en/live-store/`;
const EN_DESC =
  "Test six live Next.js 15 e-commerce storefront templates and fast Cash-on-Delivery checkout flows across Food, Fashion, Beauty, Tech, and Grocery.";

export const metadata: Metadata = {
  title: "6 Live E-Commerce Demo Storefronts | Banijjo Studio",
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
    title: "6 Live E-Commerce Demo Storefronts | Banijjo Studio",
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
        alt: "Banijjo Studio Live Demo Storefronts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "6 Live E-Commerce Demo Storefronts | Banijjo Studio",
    description: EN_DESC,
    images: ["/banijjo-social-preview.jpg"],
  },
};

export default function EnglishLiveStoreDirectoryPage() {
  return <LiveStoreDirectoryView initialLang="en" />;
}
