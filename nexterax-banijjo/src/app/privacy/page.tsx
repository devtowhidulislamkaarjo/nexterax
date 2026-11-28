import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export const metadata: Metadata = {
  title:
    "গোপনীয়তা নীতিমালা (Privacy Policy) — Banijjo Studio | NexteraX Digital",
  description:
    "NexteraX Digital ও Banijjo Studio-এর গোপনীয়তা নীতিমালা, ডাটা সুরক্ষা, Google AdSense বিজ্ঞাপন কুকিজ এবং ব্যবহারকারীর অধিকার সংক্রান্ত বিস্তারিত তথ্য।",
  alternates: {
    canonical: `${SITE_URL}/privacy/`,
  },
  openGraph: {
    title: "Privacy Policy — Banijjo Studio | NexteraX Digital",
    description:
      "How NexteraX Digital and Banijjo Studio handle visitor data, client database isolation, analytics, and Google AdSense advertising cookies.",
    url: `${SITE_URL}/privacy/`,
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return <LegalDocumentView slug="privacy" />;
}
