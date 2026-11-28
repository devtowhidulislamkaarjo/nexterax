import type { Metadata } from "next";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export const metadata: Metadata = {
  title:
    "ওয়েবসাইট, পোর্টফোলিও, CRM ও ERP ডেভেলপমেন্ট সার্ভিস — NexteraX Digital | +880 1601-401607",
  description:
    "ব্যবসা বা প্রতিষ্ঠানের জন্য প্রফেশনাল ওয়েবসাইট, পার্সোনাল ও কর্পোরেট পোর্টফোলিও, কাস্টম ওয়েব প্ল্যাটফর্ম, ইন্টারনাল অফিস CRM এবং ERP সফটওয়্যার তৈরি করুন NexteraX Digital-এর সাথে। ০% মাসিক ফি ও ১০০% নিজস্ব মালিকানা।",
  keywords: [
    "ওয়েবসাইট ডেভেলপমেন্ট বাংলাদেশ",
    "ওয়েবসাইট বানাতে চাই",
    "পোর্টফোলিও ওয়েবসাইট তৈরি",
    "কর্পোরেট ওয়েবসাইট ডেভেলপমেন্ট",
    "কাস্টম ওয়েবসাইট ডেভেলপমেন্ট ঢাকা",
    "CRM সফটওয়্যার বাংলাদেশ",
    "ERP সফটওয়্যার ডেভেলপমেন্ট বাংলাদেশ",
    "custom software company Bangladesh",
    "portfolio website development Bangladesh",
    "office CRM software Dhaka",
    "NexteraX Digital services",
  ],
  alternates: {
    canonical: `${SITE_URL}/services/`,
  },
  openGraph: {
    title:
      "কাস্টম ওয়েবসাইট, পোর্টফোলিও, অফিস CRM ও ERP ডেভেলপমেন্ট — NexteraX Digital",
    description:
      "দ্রুতগতির Next.js 15 বিজনেস ওয়েবসাইট, পার্সোনাল ও কর্পোরেট পোর্টফোলিও, সেলস CRM এবং পূর্ণাঙ্গ ERP সিস্টেম — সরাসরি লাইভ প্রজেক্ট দেখুন ও ফ্রি পরামর্শ নিন।",
    url: `${SITE_URL}/services/`,
    siteName: "NexteraX Digital • Banijjo Studio",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/services-social-preview.jpg",
        secureUrl: `${SITE_URL}/services-social-preview.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "NexteraX Digital — Custom Websites, Portfolios, Office CRM & ERP Software Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Websites, Portfolios, CRM & ERP Engineering — NexteraX Digital",
    description:
      "Sub-second business websites, organizational portfolios, internal office CRMs, and unified ERP software built in Dhaka by NexteraX Digital.",
    images: ["/services-social-preview.jpg"],
  },
};

const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE_URL}/services/#engineering-services`,
      name: "Custom Website, Portfolio, CRM & ERP Software Development",
      provider: {
        "@type": "Organization",
        name: "NexteraX Digital",
        url: `${SITE_URL}/`,
        telephone: "+8801601401607",
        email: "info@nexterax-digital.com",
      },
      areaServed: "BD",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "NexteraX Digital Custom Engineering Catalog",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Website Development (ওয়েবসাইট ডেভেলপমেন্ট)",
              url: `${SITE_URL}/services/#website-development`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Personal Portfolio Website Development (পার্সোনাল পোর্টফোলিও ডেভেলপমেন্ট)",
              url: `${SITE_URL}/services/#personal-portfolio`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Organizational Portfolio Website Development (অর্গানাইজেশনাল পোর্টফোলিও ডেভেলপমেন্ট)",
              url: `${SITE_URL}/services/#organizational-portfolio`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom Website Build (কাস্টম ওয়েবসাইট বিল্ড)",
              url: `${SITE_URL}/services/#custom-website-build`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom System Build (সিস্টেম বিল্ড)",
              url: `${SITE_URL}/services/#system-build`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Internal Office CRM Build (ইন্টারনাল অফিস সিআরএম বিল্ড)",
              url: `${SITE_URL}/services/#internal-office-crm`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "ERP Software Build (ইআরপি বিল্ড)",
              url: `${SITE_URL}/services/#erp-build`,
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/services/#services-faq-schema`,
      mainEntity: [
        {
          "@type": "Question",
          name: "একটি ওয়েবসাইট বা সিআরএম তৈরি করতে কত দিন সময় লাগে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "পার্সোনাল বা কর্পোরেট পোর্টফোলিও ওয়েবসাইট ৩–৮ কর্মদিবসে, কাস্টম ওয়েব প্ল্যাটফর্ম ও অফিস সিআরএম ১০–১৫ কর্মদিবসে এবং পূর্ণাঙ্গ ইআরপি সিস্টেম ৩–৬ সপ্তাহে ডেলিভারি দেওয়া হয়।",
          },
        },
        {
          "@type": "Question",
          name: "ডোমেইন, ডাটাবেজ ও সিস্টেমের মালিকানা কার নামে থাকবে?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "১০০% মালিকানা ক্লায়েন্টের নিজস্ব ডোমেইন ও পৃথক PostgreSQL ডাটাবেজে থাকে এবং প্রতি মাসে কোনো কমিশন বা পার-ইউজার ভাড়া দিতে হয় না।",
          },
        },
      ],
    },
  ],
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      {children}
    </>
  );
}
