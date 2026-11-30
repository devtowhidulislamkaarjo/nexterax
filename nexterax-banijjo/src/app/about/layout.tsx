import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const PAGE_URL = `${SITE_URL}/about/`;
const PAGE_DESC =
  "NexteraX Digital এবং এর ফ্ল্যাগশিপ ই-কমার্স প্ল্যাটফর্ম Banijjo Studio (বাণিজ্য স্টুডিও) সম্পর্কে জানুন। Towhidul Islam প্রতিষ্ঠিত ঢাকা-ভিত্তিক ওয়েব ইঞ্জিনিয়ারিং স্টুডিও—Next.js 15 ই-কমার্স, কাস্টম ওয়েবসাইট, অফিস CRM ও ERP ডেভেলপমেন্ট।";

export const metadata: Metadata = {
  title: "NexteraX Digital — About Us & Banijjo Studio BD",
  description: PAGE_DESC,
  alternates: {
    canonical: PAGE_URL,
    languages: {
      "bn-BD": PAGE_URL,
      "en-US": PAGE_URL,
      "x-default": PAGE_URL,
    },
  },
  openGraph: {
    title:
      "Banijjo Studio — About NexteraX Digital & Engineering Standards | NexteraX Digital",
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: "Banijjo Studio",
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
        alt: "About NexteraX Digital & Banijjo Studio — Dhaka, Bangladesh",
      },
    ],
  },
  other: {
    "article:published_time": "2026-01-15T00:00:00+06:00",
    "article:modified_time": "2026-11-30T00:00:00+06:00",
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
      datePublished: "2026-01-15T00:00:00+06:00",
      dateModified: "2026-11-30T00:00:00+06:00",
      mainEntity: { "@id": `${SITE_URL}/#organization` },
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "About", item: PAGE_URL },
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
