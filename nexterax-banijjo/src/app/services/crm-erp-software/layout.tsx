import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const PAGE_URL = `${SITE_URL}/services/crm-erp-software/`;
const EN_PAGE_URL = `${SITE_URL}/en/services/crm-erp-software/`;
const PAGE_DESC =
  "বাংলাদেশে লিড পাইপলাইন, কল লগ ও বকেয়া হিসাবসহ কাস্টম অফিস ও সেলস CRM সফটওয়্যার তৈরি করুন কোনো মাসিক ইউজার ভাড়া ছাড়াই।";

export const metadata: Metadata = {
  title: "কাস্টম অফিস ও সেলস CRM সফটওয়্যার BD | NexteraX",
  description: PAGE_DESC,
  keywords: [
    "custom crm software bangladesh",
    "sales lead management software bd",
    "admission crm software bangladesh",
    "internal office crm software dhaka",
    "erp software company in bangladesh",
    "custom erp software development dhaka",
    "সিআরএম সফটওয়্যার বাংলাদেশ",
    "ইআরপি সফটওয়্যার ডেভেলপমেন্ট বাংলাদেশ",
    "inventory billing erp software bd",
    "NexteraX Digital CRM ERP",
    "বাণিজ্য স্টুডিও",
    "Banijjo Studio",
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
    title: "কাস্টম অফিস ও সেলস CRM সফটওয়্যার BD | NexteraX",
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
        alt: "Custom Internal Office CRM Software in Bangladesh by NexteraX Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "কাস্টম অফিস ও সেলস CRM সফটওয়্যার BD | NexteraX",
    description: PAGE_DESC,
    images: ["/services-social-preview.jpg"],
  },
  other: {
    "article:published_time": "2026-11-30T00:00:00+06:00",
    "article:modified_time": "2026-11-30T00:00:00+06:00",
  },
};

const crmErpSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Custom CRM & ERP Software Development in Bangladesh",
      description: PAGE_DESC,
      datePublished: "2026-11-30T00:00:00+06:00",
      dateModified: "2026-11-30T00:00:00+06:00",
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
          name: "Custom CRM & ERP Software",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#crm-erp-service`,
      name: "Custom Internal Office CRM & Modular ERP Software Engineering",
      serviceType: "Custom CRM and ERP Software Development",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "BD",
      description: PAGE_DESC,
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#crm-erp-faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "কাস্টম অফিস CRM বা ERP সফটওয়্যারে কি প্রতি মাসে ইউজার প্রতি ফি দিতে হয়?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "না। বিদেশি SaaS CRM-এর মতো প্রতি এক্সিকিউটিভ বা স্টাফের জন্য মাসিক ডলার ভাড়া দিতে হয় না। এককালীন প্রজেক্ট খরচে ১০০% নিজস্ব ডাটাবেজ ও আনলিমিটেড স্টাফ একাউন্টের মালিকানা আপনার প্রতিষ্ঠানের হাতে থাকে।",
          },
        },
        {
          "@type": "Question",
          name: "সেলস CRM ও ERP সফটওয়্যার তৈরি করতে কত দিন সময় লাগে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ইন্টারনাল অফিস ও সেলস/অ্যাডমিশন CRM ১০–১৫ কর্মদিবসে এবং মাল্টি-ওয়্যারহাউজ ইনভেন্টরি, একাউন্টস ও HR-সহ মডিউলার ERP ৩–৬ সপ্তাহের মাইলস্টোনে ডেলিভারি দেওয়া হয়।",
          },
        },
      ],
    },
  ],
};

export default function CrmErpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(crmErpSchema) }}
      />
      {children}
    </>
  );
}
