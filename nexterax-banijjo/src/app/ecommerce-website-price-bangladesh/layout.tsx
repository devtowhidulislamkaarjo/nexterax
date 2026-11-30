import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

const PAGE_URL = `${SITE_URL}/ecommerce-website-price-bangladesh/`;
const PAGE_DESC =
  "বাংলাদেশে ই-কমার্স ওয়েবসাইট বানানোর খরচ কত? Banijjo Studio (Next.js 15) রেডি ও কাস্টম ই-কমার্স ওয়েবসাইটের এককালীন প্যাকেজ ৳২৫,০০০–৳৮৫,০০০+ (০% মাসিক কমিশন), Steadfast/Pathao/bKash ইন্টিগ্রেশন এবং WordPress ও Shopify-এর সাথে ৩ বছরের খরচের পূর্ণাঙ্গ তুলনা দেখুন।";

export const metadata: Metadata = {
  title: "Banijjo Studio — E-Commerce Website Price in BD",
  description: PAGE_DESC,
  keywords: [
    "ই-কমার্স ওয়েবসাইট বানানোর খরচ কত",
    "ওয়েবসাইট বানানোর খরচ কত বাংলাদেশ",
    "ecommerce website price in bangladesh",
    "ready ecommerce website bangladesh",
    "online shop website banate koto khoroch",
    "shopify alternative in bangladesh",
    "f-commerce website builder bangladesh",
    "facebook page to website bangladesh",
    "ecommerce website with steadfast pathao courier",
    "Next.js ecommerce website price bd",
    "Banijjo Studio pricing",
    "NexteraX Digital ecommerce package",
  ],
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
      "Banijjo Studio — ই-কমার্স ওয়েবসাইট বানানোর খরচ ও তুলনা (E-Commerce Website Price BD)",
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
        alt: "E-Commerce Website Price in Bangladesh — Banijjo Studio by NexteraX Digital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "E-Commerce Website Price in Bangladesh (৳25,000–৳85,000+) — Banijjo Studio",
    description:
      "Transparent one-time Next.js 15 e-commerce packages in Bangladesh with 0% sales commission, 15s COD checkout, and 3-year TCO comparison vs. WooCommerce & Shopify.",
    images: ["/banijjo-social-preview.jpg"],
  },
  other: {
    "article:published_time": "2026-11-30T00:00:00+06:00",
    "article:modified_time": "2026-11-30T00:00:00+06:00",
  },
};

const pricingPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "ই-কমার্স ওয়েবসাইট বানানোর খরচ কত? E-Commerce Website Price in Bangladesh",
      description: PAGE_DESC,
      datePublished: "2026-11-30T00:00:00+06:00",
      dateModified: "2026-11-30T00:00:00+06:00",
      inLanguage: ["bn-BD", "en-US"],
      isPartOf: { "@id": `${SITE_URL}/#website` },
      author: {
        "@type": "Person",
        name: "Towhidul Islam",
        jobTitle: "Founder & CEO, NexteraX Digital",
        url: `${SITE_URL}/about/`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "E-Commerce Website Price in Bangladesh",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Product",
      "@id": `${PAGE_URL}#ecommerce-packages`,
      name: "Banijjo Studio — Ready & Custom Next.js 15 E-Commerce Website Packages",
      description: PAGE_DESC,
      image: `${SITE_URL}/banijjo-social-preview.jpg`,
      brand: {
        "@type": "Organization",
        name: "NexteraX Digital",
        url: `${SITE_URL}/`,
      },
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "25000",
        highPrice: "85000",
        priceCurrency: "BDT",
        offerCount: "3",
        offers: [
          {
            "@type": "Offer",
            name: "Starter Launchpad (স্টার্টার লঞ্চপ্যাড)",
            price: "25000",
            priceCurrency: "BDT",
            availability: "https://schema.org/InStock",
            url: PAGE_URL,
          },
          {
            "@type": "Offer",
            name: "Business Pro Scaler (বিজনেস প্রো স্কেলার)",
            price: "45000",
            priceCurrency: "BDT",
            availability: "https://schema.org/InStock",
            url: PAGE_URL,
          },
          {
            "@type": "Offer",
            name: "Enterprise Flagship (এন্টারপ্রাইজ ফ্ল্যাগশিপ)",
            price: "85000",
            priceCurrency: "BDT",
            availability: "https://schema.org/InStock",
            url: PAGE_URL,
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#pricing-faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "বাংলাদেশে একটি ভালো মানের ই-কমার্স ওয়েবসাইট বানানোর খরচ কত?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "NexteraX Digital-এর Banijjo Studio (Next.js 15) প্ল্যাটফর্মে স্টার্টার লঞ্চপ্যাড এককালীন ২৫,০০০ টাকা, কুরিয়ার-বিকাশ-Server CAPI ও ৩০টি প্রোডাক্ট সেটআপসহ বিজনেস প্রো স্কেলার ৪৫,০০০ টাকা এবং কাস্টম এন্টারপ্রাইজ ফ্ল্যাগশিপ ৮৫,০০০+ টাকা। কোনো মাসিক কমিশন বা লুকানো সাবস্ক্রিপশন ফি নেই।",
          },
        },
        {
          "@type": "Question",
          name: "কম দামের WordPress বা মাসিক F-Commerce বিল্ডারের চেয়ে Banijjo Studio কেন সাশ্রয়ী?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "সাধারণ WordPress সাইট স্লো হওয়ায় Facebook/TikTok অ্যাডের ৩০–৫০% ক্লিক নষ্ট হয় এবং পেইড প্লাগইন ও সাইট ফিক্সিংয়ে প্রতি বছর বাড়তি খরচ হয়। অন্যদিকে মাসিক F-Commerce SaaS বা Shopify-তে ৩ বছরে ৭০,০০০–১,৫০,০০০+ টাকা ভাড়া দিয়েও নিজের ডাটাবেজের মালিকানা পাওয়া যায় না। Banijjo Studio-তে এককালীন খরচেই ০.৮ সেকেন্ডের Next.js স্টোর ও ১০০% নিজস্ব মালিকানা পাওয়া যায়।",
          },
        },
        {
          "@type": "Question",
          name: "ডোমেইন ও ক্লাউড হোস্টিং খরচ কীভাবে কাজ করে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ডোমেইন শতভাগ আপনার নিজের নামে রেজিস্ট্রেশন থাকে। আপনার ট্রাফিক ও অর্ডার ভলিউম অনুযায়ী স্ট্যান্ডার্ড ক্লাউড হোস্টিং বা ডেডিকেটেড VPS কনফিগার করা হয়, যাতে ফ্ল্যাশ সেলেও সাইট কখনো ডাউন না হয়।",
          },
        },
      ],
    },
  ],
};

export default function EcommercePricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingPageSchema) }}
      />
      {children}
    </>
  );
}
