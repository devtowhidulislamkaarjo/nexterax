import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export const metadata: Metadata = {
  title:
    "ক্লায়েন্ট ফিডব্যাক ও প্রজেক্ট রিভিউ — NexteraX Digital | Banijjo Studio",
  description:
    "NexteraX Digital-এর সাথে আপনার ওয়েবসাইট, পোর্টফোলিও, ই-কমার্স স্টোরফ্রন্ট, সিআরএম বা ইআরপি প্রজেক্টের অভিজ্ঞতা শেয়ার করুন।",
  alternates: {
    canonical: `${SITE_URL}/feedback/`,
  },
  openGraph: {
    title: "ক্লায়েন্ট ফিডব্যাক ও প্রজেক্ট রিভিউ — NexteraX Digital",
    description:
      "আপনার ওয়েবসাইট বা কাস্টম সফটওয়্যার প্রজেক্টের সংক্ষিপ্ত মতামত ও অভিজ্ঞতা জানান।",
    url: `${SITE_URL}/feedback/`,
    siteName: "NexteraX Digital • Banijjo Studio",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/images/feedback-header-banner.jpg",
        width: 1600,
        height: 400,
        alt: "Banijjo Studio — Client Feedback & Project Review",
      },
    ],
  },
};

export default function FeedbackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
