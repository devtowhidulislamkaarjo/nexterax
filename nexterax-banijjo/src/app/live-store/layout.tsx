import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

const LIVE_STORE_DESC =
  "বাণিজ্য স্টুডিওর ৬টি লাইভ ই-কমার্স স্টোরফ্রন্ট ও দ্রুত ক্যাশ অন ডেলিভারি চেকআউট সরাসরি মোবাইল ও ডেস্কটপে চালিয়ে দেখুন।";

export const metadata: Metadata = {
  title: "৬টি লাইভ ই-কমার্স ডেমো স্টোর | Banijjo Studio",
  description: LIVE_STORE_DESC,
  keywords: [
    "live ecommerce demo Bangladesh",
    "ই-কমার্স ওয়েবসাইট ডেমো",
    "সুপার শপ ওয়েবসাইট ডেমো",
    "super shop website Bangladesh",
    "আইটি ও গ্যাজেট শপ ওয়েবসাইট",
    "IT gadget shop website Bangladesh",
    "ফ্যাশন ও বুটিক ওয়েবসাইট ডেমো",
    "fashion boutique website Bangladesh",
    "অর্গানিক ফুড ওয়েবসাইট ডেমো",
    "organic food ecommerce website Bangladesh",
    "Banijjo Studio live store",
  ],
  alternates: {
    canonical: `${SITE_URL}/live-store/`,
    languages: {
      "bn-BD": `${SITE_URL}/live-store/`,
      en: `${SITE_URL}/en/live-store/`,
      "en-US": `${SITE_URL}/en/live-store/`,
      "x-default": `${SITE_URL}/live-store/`,
    },
  },
  openGraph: {
    title: "৬টি লাইভ ই-কমার্স ডেমো স্টোর | Banijjo Studio",
    description: LIVE_STORE_DESC,
    url: `${SITE_URL}/live-store/`,
    siteName: "Banijjo Studio",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/banijjo-social-preview.jpg",
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Banijjo Studio Live Demo Storefronts",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "৬টি লাইভ ই-কমার্স ডেমো স্টোর | Banijjo Studio",
    description: LIVE_STORE_DESC,
    images: ["/banijjo-social-preview.jpg"],
  },
};

export default function LiveStoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
