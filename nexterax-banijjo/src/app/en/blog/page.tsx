import React from "react";
import type { Metadata } from "next";
import { BlogIndexView } from "@/components/BlogIndexView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const BN_URL = `${SITE_URL}/blog/`;
const EN_URL = `${SITE_URL}/en/blog/`;
const EN_DESC =
  "Read practical engineering guides on Bangladesh e-commerce website costs, Next.js vs WordPress, Steadfast and Pathao APIs, and Meta Server CAPI.";

export const metadata: Metadata = {
  title: "E-Commerce & Web Engineering Blog | Banijjo Studio",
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
    title: "E-Commerce & Web Engineering Blog | Banijjo Studio",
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
        alt: "Banijjo Studio E-Commerce and Web Engineering Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce & Web Engineering Blog | Banijjo Studio",
    description: EN_DESC,
    images: ["/banijjo-social-preview.jpg"],
  },
};

export default function EnglishBlogIndexPage() {
  return <BlogIndexView initialLang="en" />;
}
