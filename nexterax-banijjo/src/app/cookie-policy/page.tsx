import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export const metadata: Metadata = {
  title:
    "কুকি ও বিজ্ঞাপন নীতিমালা (Cookie & Ad Policy) — Banijjo Studio | NexteraX Digital",
  description:
    "nexterax-digital.com-এ ব্যবহৃত প্রয়োজনীয়, অ্যানালিটিক্স এবং Google AdSense বিজ্ঞাপন কুকিজ সম্পর্কে স্বচ্ছ তথ্য ও কুকি সম্মতি নিয়ন্ত্রণ।",
  alternates: {
    canonical: `${SITE_URL}/cookie-policy/`,
  },
  openGraph: {
    title: "Cookie & Advertising Policy — Banijjo Studio | NexteraX Digital",
    description:
      "Details on essential, analytics, and Google AdSense advertising cookies and how to manage your consent preferences.",
    url: `${SITE_URL}/cookie-policy/`,
    type: "website",
  },
};

export default function CookiePolicyPage() {
  return <LegalDocumentView slug="cookie-policy" />;
}
