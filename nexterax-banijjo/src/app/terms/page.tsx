import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export const metadata: Metadata = {
  title: "ব্যবহারের শর্তাবলী | Banijjo Studio",
  description:
    "বাণিজ্য স্টুডিও (Banijjo Studio) ই-কমার্স প্ল্যাটফর্ম এবং কাস্টম ওয়েবসাইট, CRM ও ERP ডেভেলপমেন্ট সেবার আইনগত শর্তাবলী পড়ুন।",
  alternates: {
    canonical: `${SITE_URL}/terms/`,
    languages: {
      "bn-BD": `${SITE_URL}/terms/`,
      en: `${SITE_URL}/en/terms/`,
      "en-US": `${SITE_URL}/en/terms/`,
      "x-default": `${SITE_URL}/terms/`,
    },
  },
  openGraph: {
    title: "ব্যবহারের শর্তাবলী | Banijjo Studio",
    description:
      "বাণিজ্য স্টুডিও (Banijjo Studio) ই-কমার্স প্ল্যাটফর্ম এবং কাস্টম ওয়েবসাইট, CRM ও ERP ডেভেলপমেন্ট সেবার আইনগত শর্তাবলী পড়ুন।",
    url: `${SITE_URL}/terms/`,
    siteName: "Banijjo Studio",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
  },
};

export default function TermsOfServicePage() {
  return <LegalDocumentView slug="terms" initialLang="bn" />;
}
