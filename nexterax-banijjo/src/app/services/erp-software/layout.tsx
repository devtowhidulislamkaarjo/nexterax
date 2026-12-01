import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const PAGE_URL = `${SITE_URL}/services/erp-software/`;
const EN_PAGE_URL = `${SITE_URL}/en/services/erp-software/`;
const PAGE_DESC =
  "বাংলাদেশে মাল্টি ওয়্যারহাউজ ইনভেন্টরি, একাউন্টস ও HR Payroll সহ কাস্টম ERP সফটওয়্যার তৈরি করুন কোনো মাসিক ফি ছাড়াই।";

export const metadata: Metadata = {
  title: "কাস্টম ERP সফটওয়্যার কোম্পানি ইন বাংলাদেশ | Banijjo Studio",
  description: PAGE_DESC,
  keywords: [
    "erp software company in bangladesh",
    "ERP software company in Bangladesh",
    "custom erp software development dhaka",
    "ইআরপি সফটওয়্যার ডেভেলপমেন্ট বাংলাদেশ",
    "ERP সফটওয়্যার ডেভেলপমেন্ট বাংলাদেশ",
    "inventory billing erp software bd",
    "multi warehouse erp bangladesh",
    "hr payroll accounting erp bd",
    "Banijjo Studio ERP",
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
    title: "কাস্টম ERP সফটওয়্যার কোম্পানি ইন বাংলাদেশ | Banijjo Studio",
    description: PAGE_DESC,
    url: PAGE_URL,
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
        alt: "Custom ERP Software Company in Bangladesh by Banijjo Studio",
      },
    ],
  },
  other: {
    "article:published_time": "2026-12-01T00:00:00+06:00",
    "article:modified_time": "2026-12-01T00:00:00+06:00",
  },
};

const erpSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Custom ERP Software Development Company in Bangladesh",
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
          name: "Custom ERP Software",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#erp-service`,
      name: "Modular SME & Enterprise ERP Software Development",
      serviceType: "ERP Software Engineering",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "BD",
      description: PAGE_DESC,
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#erp-faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "কাস্টম ERP সফটওয়্যারে কি প্রতি মাসে ইউজার প্রতি লাইসেন্স ফি দিতে হয়?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "না। প্রচলিত লিগ্যাসি ERP-এর মতো স্টাফ বা ব্রাঞ্চ বাড়লে মাসিক পার-ইউজার ফি গুনতে হয় না—১০০% নিজস্ব PostgreSQL 17 ডাটাবেজ ও সিস্টেমের মালিকানা আপনার প্রতিষ্ঠানের হাতে থাকে।",
          },
        },
        {
          "@type": "Question",
          name: "একটি মডিউলার ERP সিস্টেম ডেলিভারি দিতে কত দিন সময় লাগে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "মডিউলের পরিধি অনুযায়ী ৩ থেকে ৬ সপ্তাহের মাইলস্টোনে ইনভেন্টরি, পারচেজ, একাউন্টস ও HR Payroll মডিউল ডেলিভারি ও স্টাফ ট্রেনিং সম্পন্ন করা হয়।",
          },
        },
      ],
    },
  ],
};

export default function ErpSoftwareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(erpSchema) }}
      />
      {children}
    </>
  );
}
