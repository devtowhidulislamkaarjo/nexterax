import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export const metadata: Metadata = {
  title: "কুকি ও বিজ্ঞাপন নীতিমালা | Banijjo Studio",
  description:
    "nexterax-digital.com ওয়েবসাইটে ব্যবহৃত প্রয়োজনীয়, অ্যানালিটিক্স এবং Google AdSense বিজ্ঞাপন কুকিজ সম্পর্কে স্বচ্ছ তথ্য জানুন।",
  alternates: {
    canonical: `${SITE_URL}/cookie-policy/`,
    languages: {
      "bn-BD": `${SITE_URL}/cookie-policy/`,
      en: `${SITE_URL}/en/cookie-policy/`,
      "en-US": `${SITE_URL}/en/cookie-policy/`,
      "x-default": `${SITE_URL}/cookie-policy/`,
    },
  },
  openGraph: {
    title: "কুকি ও বিজ্ঞাপন নীতিমালা | Banijjo Studio",
    description:
      "nexterax-digital.com ওয়েবসাইটে ব্যবহৃত প্রয়োজনীয়, অ্যানালিটিক্স এবং Google AdSense বিজ্ঞাপন কুকিজ সম্পর্কে স্বচ্ছ তথ্য জানুন।",
    url: `${SITE_URL}/cookie-policy/`,
    siteName: "Banijjo Studio",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
  },
};

export default function CookiePolicyPage() {
  return <LegalDocumentView slug="cookie-policy" initialLang="bn" />;
}
