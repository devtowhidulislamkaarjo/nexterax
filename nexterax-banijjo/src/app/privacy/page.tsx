import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export const metadata: Metadata = {
  title: "গোপনীয়তা নীতিমালা | Banijjo Studio",
  description:
    "বাণিজ্য স্টুডিও (Banijjo Studio) প্ল্যাটফর্মের গোপনীয়তা নীতিমালা, ডাটা সুরক্ষা এবং বিজ্ঞাপন কুকিজ সংক্রান্ত বিস্তারিত তথ্য জানুন।",
  alternates: {
    canonical: `${SITE_URL}/privacy/`,
    languages: {
      "bn-BD": `${SITE_URL}/privacy/`,
      en: `${SITE_URL}/en/privacy/`,
      "en-US": `${SITE_URL}/en/privacy/`,
      "x-default": `${SITE_URL}/privacy/`,
    },
  },
  openGraph: {
    title: "গোপনীয়তা নীতিমালা | Banijjo Studio",
    description:
      "বাণিজ্য স্টুডিও (Banijjo Studio) প্ল্যাটফর্মের গোপনীয়তা নীতিমালা, ডাটা সুরক্ষা এবং বিজ্ঞাপন কুকিজ সংক্রান্ত বিস্তারিত তথ্য জানুন।",
    url: `${SITE_URL}/privacy/`,
    siteName: "Banijjo Studio",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return <LegalDocumentView slug="privacy" initialLang="bn" />;
}
