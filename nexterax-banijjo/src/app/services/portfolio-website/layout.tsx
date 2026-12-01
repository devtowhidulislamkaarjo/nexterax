import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const PAGE_URL = `${SITE_URL}/services/portfolio-website/`;
const EN_PAGE_URL = `${SITE_URL}/en/services/portfolio-website/`;
const PAGE_DESC =
  "ডাক্তার, আইনজীবী, আর্কিটেক্ট ও ফাউন্ডারদের নিজস্ব নামে পার্সোনাল পোর্টফোলিও ওয়েবসাইট ৩ থেকে ৫ কর্মদিবসে তৈরি করুন।";

export const metadata: Metadata = {
  title: "পার্সোনাল পোর্টফোলিও ওয়েবসাইট ডেভেলপমেন্ট | NexteraX",
  description: PAGE_DESC,
  keywords: [
    "portfolio website price in bangladesh",
    "পোর্টফোলিও ওয়েবসাইট তৈরি",
    "কর্পোরেট ওয়েবসাইট ডেভেলপমেন্ট",
    "corporate website development company in dhaka",
    "personal portfolio website bangladesh",
    "law firm website design bangladesh",
    "business website design bangladesh",
    "digital business card portfolio website bd",
    "NexteraX Digital portfolio website",
    "কম দামে পোর্টফোলিও ওয়েবসাইট বাংলাদেশ",
    "ওয়েবসাইট বানাবো",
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
    title: "পার্সোনাল পোর্টফোলিও ওয়েবসাইট ডেভেলপমেন্ট | NexteraX",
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
        alt: "Personal Portfolio Website Development in Bangladesh by NexteraX Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "পার্সোনাল পোর্টফোলিও ওয়েবসাইট ডেভেলপমেন্ট | NexteraX",
    description: PAGE_DESC,
    images: ["/services-social-preview.jpg"],
  },
  other: {
    "article:published_time": "2026-11-30T00:00:00+06:00",
    "article:modified_time": "2026-11-30T00:00:00+06:00",
  },
};

const portfolioSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "Portfolio & Corporate Website Development in Bangladesh",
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
          name: "Portfolio & Corporate Websites",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#portfolio-service`,
      name: "Corporate, Institutional & Personal Portfolio Website Development",
      serviceType: "Corporate and Portfolio Website Design & Engineering",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "BD",
      description: PAGE_DESC,
    },
  ],
};

export default function PortfolioWebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />
      {children}
    </>
  );
}
