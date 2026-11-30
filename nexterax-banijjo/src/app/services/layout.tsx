import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export const metadata: Metadata = {
  title: "NexteraX Digital — Web, Portfolio, CRM & ERP BD",
  description:
    "ব্যবসা বা প্রতিষ্ঠানের জন্য প্রফেশনাল ওয়েবসাইট, পার্সোনাল ও কর্পোরেট পোর্টফোলিও, কাস্টম ওয়েব প্ল্যাটফর্ম, ইন্টারনাল অফিস CRM এবং ERP সফটওয়্যার তৈরি করুন NexteraX Digital-এর সাথে। ০% মাসিক ফি ও ১০০% নিজস্ব মালিকানা।",
  keywords: [
    "ওয়েবসাইট ডেভেলপমেন্ট বাংলাদেশ",
    "ওয়েবসাইট বানাতে চাই",
    "পোর্টফোলিও ওয়েবসাইট তৈরি",
    "কর্পোরেট ওয়েবসাইট ডেভেলপমেন্ট",
    "কাস্টম ওয়েবসাইট ডেভেলপমেন্ট ঢাকা",
    "CRM সফটওয়্যার বাংলাদেশ",
    "ERP সফটওয়্যার ডেভেলপমেন্ট বাংলাদেশ",
    "custom software company Bangladesh",
    "portfolio website development Bangladesh",
    "office CRM software Dhaka",
    "NexteraX Digital services",
  ],
  alternates: {
    canonical: `${SITE_URL}/services/`,
  },
  openGraph: {
    title:
      "Banijjo Studio — কাস্টম ওয়েবসাইট, পোর্টফোলিও, অফিস CRM ও ERP ডেভেলপমেন্ট | NexteraX Digital",
    description:
      "দ্রুতগতির Next.js 15 বিজনেস ওয়েবসাইট, পার্সোনাল ও কর্পোরেট পোর্টফোলিও, সেলস CRM এবং পূর্ণাঙ্গ ERP সিস্টেম — সরাসরি লাইভ প্রজেক্ট দেখুন ও ফ্রি পরামর্শ নিন।",
    url: `${SITE_URL}/services/`,
    siteName: "Banijjo Studio",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/services-social-preview.jpg",
        secureUrl: `${SITE_URL}/services-social-preview.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "NexteraX Digital — Custom Websites, Portfolios, Office CRM & ERP Software Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Websites, Portfolios, CRM & ERP Engineering — NexteraX Digital",
    description:
      "Sub-second business websites, organizational portfolios, internal office CRMs, and unified ERP software built in Dhaka by NexteraX Digital.",
    images: ["/services-social-preview.jpg"],
  },
  other: {
    "article:published_time": "2026-01-15T00:00:00+06:00",
    "article:modified_time": "2026-11-30T00:00:00+06:00",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
