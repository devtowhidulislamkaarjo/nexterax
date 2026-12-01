import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const PAGE_URL = `${SITE_URL}/services/corporate-website/`;
const EN_PAGE_URL = `${SITE_URL}/en/services/corporate-website/`;
const PAGE_DESC =
  "বাংলাদেশে দ্রুতগতির কর্পোরেট ও বিজনেস ওয়েবসাইট এবং দ্বিভাষিক ল ফার্ম পোর্টাল ৫ থেকে ৮ কর্মদিবসে তৈরি করুন।";

export const metadata: Metadata = {
  title: "কর্পোরেট ও বিজনেস ওয়েবসাইট ডেভেলপমেন্ট | NexteraX",
  description: PAGE_DESC,
  keywords: [
    "কর্পোরেট ওয়েবসাইট ডেভেলপমেন্ট",
    "corporate website development company in dhaka",
    "business website design bangladesh",
    "law firm website design bangladesh",
    "ওয়েবসাইট বানাতে চাই",
    "ওয়েবসাইট বানাবো",
    "কোথায় সবচেয়ে কম দামে ওয়েবসাইট বানানো যায়",
    "বাণিজ্য স্টুডিও",
    "Banijjo Studio",
    "NexteraX Digital",
  ],
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "bn-BD": PAGE_URL,
      en: EN_PAGE_URL,
      "en-US": EN_PAGE_URL,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title: "কর্পোরেট ও বিজনেস ওয়েবসাইট ডেভেলপমেন্ট | NexteraX",
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: "Banijjo Studio | NexteraX Digital",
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
        alt: "Corporate and Business Website Development in Bangladesh by NexteraX Digital",
      },
    ],
  },
  other: {
    "article:published_time": "2026-12-01T00:00:00+06:00",
    "article:modified_time": "2026-12-01T00:00:00+06:00",
  },
};

const corporateWebSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Corporate & Business Website Development in Bangladesh",
      description: PAGE_DESC,
      datePublished: "2026-12-01T00:00:00+06:00",
      dateModified: "2026-12-01T00:00:00+06:00",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${SITE_URL}/services/`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Corporate & Business Websites",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#corporate-web-service`,
      name: "Corporate, Institutional & Business Website Development",
      serviceType: "Corporate Website Design & Engineering",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "BD",
      description: PAGE_DESC,
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#corporate-faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "একটি প্রফেশনাল কর্পোরেট বা বিজনেস ওয়েবসাইট তৈরি করতে কত দিন সময় লাগে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "স্ট্যান্ডার্ড বিজনেস ও কর্পোরেট ওয়েবসাইট ৫–৮ কর্মদিবসের মধ্যে আপনার নিজস্ব ডোমেইনে সম্পূর্ণ SEO ও অ্যাডমিন কন্ট্রোলসহ লাইভ করে দেওয়া হয়।",
          },
        },
        {
          "@type": "Question",
          name: "কর্পোরেট ওয়েবসাইটে কি বাংলা ও ইংরেজি দুই ভাষাই রাখা যাবে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "হ্যাঁ, আমাদের তৈরি কর্পোরেট পোর্টালে (যেমন LegalMax BD) বাংলা ও ইংরেজি দ্বিভাষিক ইন্টারফেস, কোম্পানি প্রোফাইল PDF ডাউনলোড এবং কাস্টম ক্যালকুলেটর বা কোটেশন ফর্ম যুক্ত করা যায়।",
          },
        },
      ],
    },
  ],
};

export default function CorporateWebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(corporateWebSchema) }}
      />
      {children}
    </>
  );
}
