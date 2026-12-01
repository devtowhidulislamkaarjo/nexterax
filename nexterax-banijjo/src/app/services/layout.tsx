import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

const SERVICES_DESC =
  "আপনার প্রতিষ্ঠানের জন্য কর্পোরেট ওয়েবসাইট, পোর্টফোলিও, অফিস CRM ও মডিউলার ERP সফটওয়্যার তৈরি করুন বাণিজ্য স্টুডিওতে।";

export const metadata: Metadata = {
  title: "কাস্টম ওয়েবসাইট ও সফটওয়্যার সার্ভিস | Banijjo Studio",
  description: SERVICES_DESC,
  keywords: [
    "ওয়েবসাইট ডেভেলপমেন্ট বাংলাদেশ",
    "কাস্টম ওয়েবসাইট ডেভেলপমেন্ট ঢাকা",
    "বাংলাদেশে সেরা ওয়েবসাইট ডেভেলপমেন্ট কোম্পানি",
    "custom software company Bangladesh",
    "Banijjo Studio services",
    "বাণিজ্য স্টুডিও সার্ভিস",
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
    title: "কাস্টম ওয়েবসাইট ও সফটওয়্যার সার্ভিস | Banijjo Studio",
    description: SERVICES_DESC,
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
        alt: "Banijjo Studio Custom Websites, Portfolios, Office CRM and ERP Software Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "কাস্টম ওয়েবসাইট ও সফটওয়্যার সার্ভিস | Banijjo Studio",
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
