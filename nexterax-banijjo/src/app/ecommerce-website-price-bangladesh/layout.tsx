import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

const PAGE_URL = `${SITE_URL}/ecommerce-website-price-bangladesh/`;
const EN_PAGE_URL = `${SITE_URL}/en/ecommerce-website-price-bangladesh/`;
const PAGE_DESC =
  "বাংলাদেশে ই-কমার্স ও বিজনেস ওয়েবসাইট বানানোর প্যাকেজ খরচ (৳২৫,০০০ থেকে, ০% কমিশন) এবং ৩ বছরের খরচের তুলনা দেখুন।";

export const metadata: Metadata = {
  title: "ই-কমার্স ওয়েবসাইট বানানোর খরচ কত? | Banijjo Studio",
  description: PAGE_DESC,
  keywords: [
    "ই-কমার্স ওয়েবসাইট বানানোর খরচ কত",
    "ওয়েবসাইট বানানোর খরচ কত",
    "ওয়েবসাইট বানানোর খরচ কত বাংলাদেশ",
    "ecommerce website price in bangladesh",
    "online shop website banate koto khoroch",
    "website toiri korte koto taka lage",
    "shopify alternative in bangladesh",
    "f-commerce website builder bangladesh",
    "facebook page to website bangladesh",
    "ecommerce website with steadfast pathao courier",
    "Banijjo Studio pricing",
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
    title: "ই-কমার্স ওয়েবসাইট বানানোর খরচ কত? | Banijjo Studio",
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
        alt: "ই-কমার্স ওয়েবসাইট বানানোর খরচ বাংলাদেশ | Banijjo Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ই-কমার্স ওয়েবসাইট বানানোর খরচ কত? | Banijjo Studio",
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
      name: "ই-কমার্স ওয়েবসাইট বানানোর খরচ কত? E-Commerce Website Price in Bangladesh",
      description: PAGE_DESC,
      datePublished: "2026-11-30T00:00:00+06:00",
      dateModified: "2026-12-01T00:00:00+06:00",
      inLanguage: ["bn-BD", "en-US"],
      isPartOf: { "@id": `${SITE_URL}/#website` },
      author: {
        "@type": "Person",
        name: "Towhidul Islam",
        jobTitle: "Founder & CEO, Banijjo Studio",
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
          name: "ই-কমার্স ওয়েবসাইট বানানোর খরচ",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "Product",
      "@id": `${PAGE_URL}#ecommerce-packages`,
      name: "Banijjo Studio (বাণিজ্য স্টুডিও) E-Commerce Website Packages",
      description: PAGE_DESC,
      image: `${SITE_URL}/banijjo-social-preview.jpg`,
      brand: {
        "@type": "Brand",
        name: "Banijjo Studio",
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
            name: "Starter Launchpad (স্টার্টার লঞ্চপ্যাড)",
            price: "25000",
            minDays: 3,
            maxDays: 5,
          },
          {
            name: "Business Pro Scaler (বিজনেস প্রো স্কেলার)",
            price: "45000",
            minDays: 4,
            maxDays: 5,
          },
          {
            name: "Enterprise Flagship (এন্টারপ্রাইজ ফ্ল্যাগশিপ)",
            price: "85000",
            minDays: 7,
            maxDays: 10,
          },
        ].map((tier) => ({
          "@type": "Offer",
          name: tier.name,
          price: tier.price,
          priceCurrency: "BDT",
          validFrom: "2026-01-15",
          priceValidUntil: "2027-12-31",
          availability: "https://schema.org/InStock",
          url: PAGE_URL,
          hasMerchantReturnPolicy: {
            "@type": "MerchantReturnPolicy",
            applicableCountry: "BD",
            returnPolicyCategory:
              "https://schema.org/MerchantReturnFiniteReturnWindow",
            merchantReturnDays: 1,
            returnMethod: "https://schema.org/ReturnByMail",
            returnFees: "https://schema.org/FreeReturn",
            merchantReturnLink: `${SITE_URL}/refund-policy/`,
          },
          shippingDetails: {
            "@type": "OfferShippingDetails",
            shippingRate: {
              "@type": "MonetaryAmount",
              value: "0",
              currency: "BDT",
            },
            shippingDestination: {
              "@type": "DefinedRegion",
              addressCountry: "BD",
            },
            deliveryTime: {
              "@type": "ShippingDeliveryTime",
              handlingTime: {
                "@type": "QuantitativeValue",
                minValue: 0,
                maxValue: 1,
                unitCode: "DAY",
              },
              transitTime: {
                "@type": "QuantitativeValue",
                minValue: tier.minDays,
                maxValue: tier.maxDays,
                unitCode: "DAY",
              },
            },
          },
        })),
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
            text: "বাণিজ্য স্টুডিও (Banijjo Studio) প্ল্যাটফর্মে স্টার্টার লঞ্চপ্যাড এককালীন ২৫,০০০ টাকা, কুরিয়ার, বিকাশ, Server CAPI ও ৩০টি প্রোডাক্ট সেটআপসহ বিজনেস প্রো স্কেলার ৪৫,০০০ টাকা এবং কাস্টম এন্টারপ্রাইজ ফ্ল্যাগশিপ ৮৫,০০০+ টাকা থেকে শুরু হয়। কোনো মাসিক ভাড়া বা সেলস কমিশন নেই।",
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
