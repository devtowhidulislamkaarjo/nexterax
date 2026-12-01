import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const PAGE_URL = `${SITE_URL}/blog/`;
const EN_PAGE_URL = `${SITE_URL}/en/blog/`;
const PAGE_DESC =
  "বাংলাদেশে ই-কমার্স স্টোর পরিচালনা, কুরিয়ার অটোমেশন, পেমেন্ট গেটওয়ে ও ফেসবুক অ্যাড ট্র্যাকিং নিয়ে বাস্তব গাইড পড়ুন।";

export const metadata: Metadata = {
  title: "ই-কমার্স ও ওয়েব গাইড ব্লগ | Banijjo Studio",
  description: PAGE_DESC,
  keywords: [
    "ওয়েবসাইট বানাবো",
    "কোথায় সবচেয়ে কম দামে ওয়েবসাইট বানানো যায়",
    "Banijjo Studio blog",
    "বাণিজ্য স্টুডিও ব্লগ",
    "ecommerce website guide bangladesh",
    "steadfast pathao courier api",
    "bkash sslcommerz payment gateway bangladesh",
    "facebook server capi bangladesh",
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
    title: "ই-কমার্স ও ওয়েব গাইড ব্লগ | Banijjo Studio",
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: "Banijjo Studio",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/banijjo-social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Banijjo Studio: Bangladesh E-Commerce and Website Blog",
      },
    ],
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
