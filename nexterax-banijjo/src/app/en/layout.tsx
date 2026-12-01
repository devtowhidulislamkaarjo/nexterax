import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

const EN_DESC =
  "Launch your own online store in Bangladesh with 15-second COD checkout, Steadfast/Pathao/bKash integration, and 0% sales commission at Banijjo Studio.";

export const metadata: Metadata = {
  title: "Build an E-Commerce Website in BD | Banijjo (বাণিজ্য)",
  description: EN_DESC,
  keywords: [
    "Banijjo",
    "Banijjo Studio",
    "বাণিজ্য",
    "বাণিজ্য স্টুডিও",
    "ready ecommerce website bangladesh",
    "buy ecommerce website Bangladesh",
    "website banate chai",
    "ecommerce website banate chai",
    "website development company in Bangladesh",
    "best web development company Dhaka",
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
    title: "Build an E-Commerce Website in BD | Banijjo (বাণিজ্য)",
    description: EN_DESC,
    url: `${SITE_URL}/en/`,
    siteName: "Banijjo Studio",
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
        alt: "Banijjo Studio (বাণিজ্য স্টুডিও): E-Commerce & Custom Websites in Bangladesh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Build an E-Commerce Website in BD | Banijjo (বাণিজ্য)",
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
