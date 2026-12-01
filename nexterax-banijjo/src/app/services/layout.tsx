import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

const SERVICES_DESC =
  "ওয়েবসাইট বানাবো ভাবছেন? বাণিজ্য স্টুডিও ও NexteraX Digital থেকে সাশ্রয়ী খরচে কর্পোরেট ওয়েবসাইট, পোর্টফোলিও, CRM ও ERP তৈরি করুন।";

export const metadata: Metadata = {
  title: "ওয়েবসাইট বানাবো? কর্পোরেট, পোর্টফোলিও ও CRM | বাণিজ্য",
  description: SERVICES_DESC,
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
    "বাণিজ্য",
    "Banijjo",
    "ওয়েবসাইট বানাবো",
    "কোথায় সবচেয়ে কম দামে ওয়েবসাইট বানানো যায়",
  ],
  alternates: {
    canonical: `${SITE_URL}/services/`,
    languages: {
      "bn-BD": `${SITE_URL}/services/`,
      en: `${SITE_URL}/en/services/`,
      "en-US": `${SITE_URL}/en/services/`,
      "x-default": `${SITE_URL}/services/`,
    },
  },
  openGraph: {
    title: "ওয়েবসাইট বানাবো? কর্পোরেট, পোর্টফোলিও ও CRM | বাণিজ্য",
    description: SERVICES_DESC,
    url: `${SITE_URL}/services/`,
    siteName: "বাণিজ্য স্টুডিও | Banijjo Studio",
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
        alt: "NexteraX Digital & Banijjo Studio Custom Websites, Portfolios, Office CRM and ERP Software Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ওয়েবসাইট বানাবো? কর্পোরেট, পোর্টফোলিও ও CRM | বাণিজ্য",
    description: SERVICES_DESC,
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
