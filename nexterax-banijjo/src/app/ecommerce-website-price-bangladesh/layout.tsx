import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

const PAGE_URL = `${SITE_URL}/ecommerce-website-price-bangladesh/`;
const EN_PAGE_URL = `${SITE_URL}/en/ecommerce-website-price-bangladesh/`;
const PAGE_DESC =
  "বাংলাদেশে সবচেয়ে সাশ্রয়ী খরচে ই-কমার্স ও বিজনেস ওয়েবসাইট বানানোর প্যাকেজ এবং WordPress ও Shopify খরচের তুলনা দেখুন।";

export const metadata: Metadata = {
  title: "কম দামে ই-কমার্স ও ওয়েবসাইট বানানোর খরচ | বাণিজ্য",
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
    "বাণিজ্য",
    "Banijjo",
    "ই-কমার্স",
    "ওয়েবসাইট বানাবো",
    "কোথায় সবচেয়ে কম দামে ওয়েবসাইট বানানো যায়",
    "কম দামে ই-কমার্স ওয়েবসাইট বাংলাদেশ",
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
    title: "কম দামে ই-কমার্স ও ওয়েবসাইট বানানোর খরচ | বাণিজ্য",
    description: PAGE_DESC,
    url: PAGE_URL,
    siteName: "বাণিজ্য স্টুডিও | Banijjo Studio",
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
        alt: "কম দামে ই-কমার্স ও ওয়েবসাইট বানানোর খরচ বাংলাদেশ | বাণিজ্য স্টুডিও",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "কম দামে ই-কমার্স ও ওয়েবসাইট বানানোর খরচ | বাণিজ্য",
    description: PAGE_DESC,
    images: ["/banijjo-social-preview.jpg"],
  },
  other: {
    "article:published_time": "2026-11-30T00:00:00+06:00",
    "article:modified_time": "2026-12-01T00:00:00+06:00",
  },
};

const pricingPageSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: "কম দামে ই-কমার্স ও ওয়েবসাইট বানানোর খরচ কত? E-Commerce Website Price in Bangladesh",
      description: PAGE_DESC,
      datePublished: "2026-11-30T00:00:00+06:00",
      dateModified: "2026-12-01T00:00:00+06:00",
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
          name: "হোম",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "কম দামে ই-কমার্স ও ওয়েবসাইট বানানোর খরচ",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Product",
      "@id": `${PAGE_URL}#ecommerce-packages`,
      name: "বাণিজ্য স্টুডিও (Banijjo Studio) Next.js 15 E-Commerce Website Packages",
      description: PAGE_DESC,
      image: `${SITE_URL}/banijjo-social-preview.jpg`,
      brand: {
        "@type": "Brand",
        name: "বাণিজ্য (Banijjo)",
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
          name: "আমি একটি ওয়েবসাইট বানাবো, বাংলাদেশে কোথায় সবচেয়ে কম দামে ভালো মানের ওয়েবসাইট বানানো যায়?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "বাংলাদেশে সবচেয়ে সাশ্রয়ী ও এককালীন খরচে মানসম্মত ওয়েবসাইট বানাতে চাইলে বাণিজ্য স্টুডিও (Banijjo Studio) এবং NexteraX Digital আপনার নিজস্ব ডোমেইনে পার্সোনাল পোর্টফোলিও ওয়েবসাইট ১৫,০০০ টাকা থেকে এবং পূর্ণাঙ্গ Next.js 15 ই-কমার্স বা কর্পোরেট ওয়েবসাইট ২৫,০০০ টাকা থেকে তৈরি করে দেয়। কোনো মাসিক ভাড়া বা সেলস কমিশন নেই।",
          },
        },
        {
          "@type": "Question",
          name: "বাংলাদেশে একটি ভালো মানের ই-কমার্স ওয়েবসাইট বানানোর খরচ কত?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "বাণিজ্য স্টুডিও (Banijjo Studio) প্ল্যাটফর্মে স্টার্টার লঞ্চপ্যাড এককালীন ২৫,০০০ টাকা, কুরিয়ার, বিকাশ, Server CAPI ও ৩০টি প্রোডাক্ট সেটআপসহ বিজনেস প্রো স্কেলার ৪৫,০০০ টাকা এবং কাস্টম এন্টারপ্রাইজ ফ্ল্যাগশিপ ৮৫,০০০+ টাকা থেকে শুরু হয়।",
          },
        },
        {
          "@type": "Question",
          name: "কম দামের ওয়ার্ডপ্রেস বা মাসিক সাবস্ক্রিপশন বিল্ডারের চেয়ে বাণিজ্য স্টুডিও কেন সাশ্রয়ী?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "সাধারণ ওয়ার্ডপ্রেস সাইট ধীরগতির হওয়ায় ফেসবুক ও টিকটক বিজ্ঞাপনের ক্লিক নষ্ট হয় এবং পেইড প্লাগইন রিনিউ ও সাইট মেরামতে প্রতি বছর বাড়তি খরচ হয়। অন্যদিকে মাসিক সাবস্ক্রিপশন বা Shopify তে ৩ বছরে বড় অঙ্কের ভাড়া দিয়েও নিজস্ব ডাটাবেজের মালিকানা পাওয়া যায় না। বাণিজ্য স্টুডিওতে এককালীন খরচেই দ্রুতগতির Next.js 15 স্টোর ও শতভাগ নিজস্ব মালিকানা পাওয়া যায়।",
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
