import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export const metadata: Metadata = {
  title:
    "রিফান্ড ও ডেলিভারি নীতিমালা (Refund & Delivery Policy) — Banijjo Studio | NexteraX Digital",
  description:
    "Banijjo Studio স্টোর ডেলিভারি সময়সীমা (৭২ ঘণ্টা), প্রজেক্ট ক্যানসেলেশন নিয়ম, রিফান্ড যোগ্যতা এবং টেকনিক্যাল সাপোর্ট ওয়ারেন্টি নীতিমালা।",
  alternates: {
    canonical: `${SITE_URL}/refund-policy/`,
  },
  openGraph: {
    title:
      "Refund, Cancellation & Delivery Policy — Banijjo Studio | NexteraX Digital",
    description:
      "Clear project delivery schedules, cancellation terms, refund eligibility, and post-launch technical warranty.",
    url: `${SITE_URL}/refund-policy/`,
    type: "website",
  },
};

export default function RefundPolicyPage() {
  return <LegalDocumentView slug="refund-policy" />;
}
