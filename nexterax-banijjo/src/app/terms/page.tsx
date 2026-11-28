import type { Metadata } from "next";
import { LegalDocumentView } from "@/components/LegalDocumentView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export const metadata: Metadata = {
  title:
    "ব্যবহারের শর্তাবলী (Terms of Service) — Banijjo Studio | NexteraX Digital",
  description:
    "Banijjo Studio ই-কমার্স প্ল্যাটফর্ম এবং NexteraX Digital-এর কাস্টম ওয়েবসাইট, CRM ও ERP ডেভেলপমেন্ট সেবার আইনগত শর্তাবলী।",
  alternates: {
    canonical: `${SITE_URL}/terms/`,
  },
  openGraph: {
    title: "Terms of Service — Banijjo Studio | NexteraX Digital",
    description:
      "Commercial and legal terms governing Banijjo Studio single-brand storefronts and custom software engineering by NexteraX Digital.",
    url: `${SITE_URL}/terms/`,
    type: "website",
  },
};

export default function TermsOfServicePage() {
  return <LegalDocumentView slug="terms" />;
}
