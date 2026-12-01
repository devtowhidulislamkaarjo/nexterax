import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

const EN_DESC =
  "Build a fast Next.js 15 e-commerce store or affordable website in Bangladesh with Banijjo Studio (বাণিজ্য) starting from BDT 15,000 to BDT 25,000.";

export const metadata: Metadata = {
  title: "Banijjo Studio (বাণিজ্য) | E-Commerce & Low-Cost Web BD",
  description: EN_DESC,
  keywords: [
    "Banijjo",
    "Banijjo Studio",
    "বাণিজ্য",
    "বাণিজ্য স্টুডিও",
    "NexteraX Digital",
    "ecommerce website price in bangladesh",
    "ready ecommerce website bangladesh",
    "shopify alternative in bangladesh",
    "f-commerce website builder bangladesh",
    "low cost website bangladesh",
    "affordable website development bangladesh",
    "website development company in Bangladesh",
    "best web development company Dhaka",
    "buy ecommerce website Bangladesh",
    "Next.js ecommerce website Bangladesh",
    "portfolio website price in bangladesh",
    "corporate website development Bangladesh",
    "custom CRM software Bangladesh",
    "ERP software company in Bangladesh",
  ],
  alternates: {
    canonical: `${SITE_URL}/en/`,
    languages: {
      "bn-BD": `${SITE_URL}/`,
      en: `${SITE_URL}/en/`,
      "en-US": `${SITE_URL}/en/`,
      "x-default": `${SITE_URL}/`,
    },
  },
  openGraph: {
    title: "Banijjo Studio (বাণিজ্য) | E-Commerce & Low-Cost Web BD",
    description: EN_DESC,
    url: `${SITE_URL}/en/`,
    siteName: "Banijjo Studio | বাণিজ্য স্টুডিও",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
    images: [
      {
        url: "/banijjo-social-preview.jpg",
        secureUrl: `${SITE_URL}/banijjo-social-preview.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Banijjo Studio (বাণিজ্য) by NexteraX Digital: Affordable E-Commerce & Custom Websites in Bangladesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Banijjo Studio (বাণিজ্য) | E-Commerce & Low-Cost Web BD",
    description: EN_DESC,
    images: ["/banijjo-social-preview.jpg"],
  },
  other: {
    "article:published_time": "2026-01-15T00:00:00+06:00",
    "article:modified_time": "2026-12-01T00:00:00+06:00",
  },
};

export default function EnglishHomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
