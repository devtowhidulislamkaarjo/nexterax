import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const PAGE_URL = `${SITE_URL}/about/`;
const EN_PAGE_URL = `${SITE_URL}/en/about/`;
const PAGE_DESC =
  "Towhidul Islam প্রতিষ্ঠিত NexteraX Digital ও Banijjo Studio ঢাকায় বসে দ্রুতগতির ই কমার্স, কর্পোরেট ওয়েব, CRM ও ERP তৈরি করে।";

export const metadata: Metadata = {
  title: "আমাদের সম্পর্কে | NexteraX Digital ও Banijjo Studio",
  description: PAGE_DESC,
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
    title: "আমাদের সম্পর্কে | NexteraX Digital ও Banijjo Studio",
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: "Banijjo Studio | NexteraX Digital",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/banijjo-social-preview.jpg",
        secureUrl: `${SITE_URL}/banijjo-social-preview.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "About NexteraX Digital and Banijjo Studio in Dhaka, Bangladesh",
      },
    ],
  },
  other: {
    "article:published_time": "2026-01-15T00:00:00+06:00",
    "article:modified_time": "2026-12-01T00:00:00+06:00",
  },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${PAGE_URL}#aboutpage`,
      url: PAGE_URL,
      name: "About NexteraX Digital & Banijjo Studio",
      description: PAGE_DESC,
      inLanguage: "bn-BD",
      datePublished: "2026-01-15T00:00:00+06:00",
      dateModified: "2026-12-01T00:00:00+06:00",
      mainEntity: { "@id": `${SITE_URL}/#organization` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "হোম", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "আমাদের সম্পর্কে", item: PAGE_URL },
      ],
    },
  ],
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      {children}
    </>
  );
}
