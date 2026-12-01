import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export const metadata: Metadata = {
  title: "রিফান্ড ও ডেলিভারি নীতিমালা | Banijjo Studio",
  description:
    "Banijjo Studio স্টোর ডেলিভারি সময়সীমা, প্রজেক্ট ক্যানসেলেশন নিয়ম, রিফান্ড যোগ্যতা এবং টেকনিক্যাল সাপোর্ট ওয়ারেন্টি নীতিমালা জানুন।",
  alternates: {
    canonical: `${SITE_URL}/refund-policy/`,
    languages: {
      "bn-BD": `${SITE_URL}/refund-policy/`,
      en: `${SITE_URL}/en/refund-policy/`,
      "en-US": `${SITE_URL}/en/refund-policy/`,
      "x-default": `${SITE_URL}/refund-policy/`,
    },
  },
  openGraph: {
    title: "রিফান্ড ও ডেলিভারি নীতিমালা | Banijjo Studio",
    description:
      "Banijjo Studio স্টোর ডেলিভারি সময়সীমা, প্রজেক্ট ক্যানসেলেশন নিয়ম, রিফান্ড যোগ্যতা এবং টেকনিক্যাল সাপোর্ট ওয়ারেন্টি নীতিমালা জানুন।",
    url: `${SITE_URL}/refund-policy/`,
    siteName: "Banijjo Studio",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
  },
};

export default function RefundPolicyPage() {
  return <LegalDocumentView slug="refund-policy" initialLang="bn" />;
}
