import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";
const PAGE_URL = `${SITE_URL}/blog/`;
const EN_PAGE_URL = `${SITE_URL}/en/blog/`;
const PAGE_DESC =
  "বাংলাদেশে ই কমার্স ওয়েবসাইট খরচ, Next.js বনাম WordPress, কুরিয়ার অটোমেশন ও Server CAPI নিয়ে বাস্তব গাইড পড়ুন।";

export const metadata: Metadata = {
  title: "ই-কমার্স ও ওয়েব ইঞ্জিনিয়ারিং ব্লগ | Banijjo Studio",
  description: PAGE_DESC,
  keywords: [
    "ই-কমার্স ওয়েবসাইট বানানোর খরচ কত",
    "ওয়েবসাইট বানাবো",
    "কোথায় সবচেয়ে কম দামে ওয়েবসাইট বানানো যায়",
    "বাণিজ্য",
    "Banijjo Studio blog",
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
    title: "ই কমার্স ও ওয়েব ইঞ্জিনিয়ারিং ব্লগ | Banijjo Studio",
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: "Banijjo Studio | NexteraX Digital",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/banijjo-social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Banijjo Studio by NexteraX Digital: Bangladesh E-Commerce and Engineering Blog",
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
