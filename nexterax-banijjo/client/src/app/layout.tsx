import type { Metadata } from "next";
import Script from "next/script";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { LiveChatWidget } from "@/components/LiveChatWidget";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://banijjostudio.com";

const PRIMARY_DESCRIPTION =
  "বাংলাদেশে এককালীন খরচে ও ০% কমিশনে নিজস্ব ই-কমার্স স্টোর, বিজনেস ও পোর্টফোলিও ওয়েবসাইট তৈরি করুন বাণিজ্য স্টুডিওতে।";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ই-কমার্স ওয়েবসাইট বানান বাংলাদেশে | বাণিজ্য (Banijjo)",
  description: PRIMARY_DESCRIPTION,
  keywords: [
    "বাণিজ্য",
    "Banijjo",
    "Banijjo Studio",
    "বাণিজ্য স্টুডিও",
    "ই-কমার্স",
    "ই-কমার্স ওয়েবসাইট বানাতে চাই",
    "ওয়েবসাইট বানাতে চাই",
    "ওয়েবসাইট তৈরি করতে চাই",
    "ready ecommerce website bangladesh",
    "buy ecommerce website Bangladesh",
    "website development company in Bangladesh",
    "best web development company Dhaka",
  ],
  authors: [{ name: "Towhidul Islam | Banijjo Studio", url: `${SITE_URL}/about/` }],
  creator: "Banijjo Studio",
  publisher: "Banijjo Studio",
  category: "Web Development, E-Commerce Platform & Custom Software",
  icons: {
    icon: "/banijjo-favicon.png",
    shortcut: "/banijjo-favicon.png",
    apple: "/banijjo-favicon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: {
      "bn-BD": `${SITE_URL}/`,
      en: `${SITE_URL}/en/`,
      "en-US": `${SITE_URL}/en/`,
      "x-default": `${SITE_URL}/`,
    },
    types: {
      "application/rss+xml": `${SITE_URL}/feed.xml`,
    },
  },
  openGraph: {
    title: "ই-কমার্স ওয়েবসাইট বানান বাংলাদেশে | বাণিজ্য (Banijjo)",
    description: PRIMARY_DESCRIPTION,
    type: "website",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    url: `${SITE_URL}/`,
    siteName: "Banijjo Studio",
    images: [
      {
        url: "/banijjo-social-preview.jpg",
        secureUrl: `${SITE_URL}/banijjo-social-preview.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "বাণিজ্য স্টুডিও (Banijjo Studio): বাংলাদেশে নিজস্ব ই-কমার্স ও প্রফেশনাল ওয়েবসাইট তৈরি",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ই-কমার্স ওয়েবসাইট বানান বাংলাদেশে | বাণিজ্য (Banijjo)",
    description: PRIMARY_DESCRIPTION,
    images: [
      {
        url: "/banijjo-social-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Banijjo Studio (বাণিজ্য স্টুডিও) Homepage Preview",
      },
    ],
  },
  other: {
    "google-adsense-account": "ca-pub-4428299010888936",
    "article:published_time": "2026-01-15T00:00:00+06:00",
    "article:modified_time": "2026-12-01T00:00:00+06:00",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Banijjo Studio",
      alternateName: [
        "বাণিজ্য",
        "Banijjo",
        "বাণিজ্য স্টুডিও",
        "Banijjo BD",
        "বাণিজ্য ই-কমার্স",
      ],
      description: PRIMARY_DESCRIPTION,
      inLanguage: ["bn-BD", "en-US"],
      datePublished: "2026-01-15",
      dateModified: "2026-12-01",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "Brand",
      "@id": `${SITE_URL}/#brand`,
      name: "Banijjo Studio",
      alternateName: ["বাণিজ্য", "Banijjo", "বাণিজ্য স্টুডিও", "Banijjo E-Commerce"],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/banijjo-logo-horizontal.png`,
      description:
        "বাণিজ্য স্টুডিও (Banijjo Studio) হলো বাংলাদেশের দ্রুতগতির ই-কমার্স ও সাশ্রয়ী ওয়েবসাইট তৈরির প্ল্যাটফর্ম।",
    },
    {
      "@type": ["ProfessionalService", "Organization"],
      "@id": `${SITE_URL}/#organization`,
      name: "Banijjo Studio",
      alternateName: [
        "বাণিজ্য",
        "Banijjo",
        "বাণিজ্য স্টুডিও",
        "Banijjo Studio Bangladesh",
      ],
      brand: { "@id": `${SITE_URL}/#brand` },
      description: PRIMARY_DESCRIPTION,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/banijjo-logo-horizontal.png`,
      image: `${SITE_URL}/banijjo-social-preview.jpg`,
      telephone: "+8801601401607",
      email: "info@banijjostudio.com",
      priceRange: "৳15,000 to ৳85,000+",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 23.8103,
        longitude: 90.4125,
      },
      areaServed: [
        { "@type": "Country", name: "Bangladesh" },
        { "@type": "Place", name: "Worldwide" },
      ],
      founder: {
        "@type": "Person",
        "@id": `${SITE_URL}/#founder`,
        name: "Towhidul Islam",
        jobTitle: "Founder & CEO",
        url: `${SITE_URL}/about/`,
        worksFor: { "@id": `${SITE_URL}/#organization` },
      },
      sameAs: [
        "https://wa.me/8801601401607",
        "https://nexaamartbd.com/",
        "https://thelegalmax.com/",
        "https://foliobd.com/",
      ],
      knowsAbout: [
        "Website Development in Bangladesh",
        "E-Commerce Website Development",
        "বাণিজ্য স্টুডিও (Banijjo Studio)",
        "ই-কমার্স ওয়েবসাইট তৈরি (E-Commerce Website Development)",
        "কম দামে ভালো ওয়েবসাইট বানানো (Affordable Website Development in Bangladesh)",
        "ওয়েবসাইট বানাবো গাইড (How to Build a Website in Bangladesh)",
        "Personal Portfolio Website Development",
        "Organizational & Corporate Website Development",
        "Custom Internal Office CRM Software",
        "Enterprise ERP Software Development",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+8801601401607",
        contactType: "sales",
        areaServed: ["BD", "Worldwide"],
        availableLanguage: ["Bengali", "English"],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className="overflow-x-hidden scroll-smooth"
    >
      <head suppressHydrationWarning>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/bangla-digits.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Hind+Siliguri:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/banijjo-favicon.png" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="বাণিজ্য স্টুডিও (Banijjo Studio) Updates & Guides"
          href="https://banijjostudio.com/feed.xml"
        />
        <noscript>
          <style>{`.seo-reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#FBF6EC] text-[#241C21] antialiased selection:bg-[#650039] selection:text-white"
      >
        <Script
          id="google-consent-default"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
(function(){
  var state = 'granted';
  try {
    var saved = window.localStorage.getItem('banijjo_cookie_consent_v1');
    if (saved === 'essential') state = 'denied';
  } catch (e) {}
  gtag('consent', 'default', {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
    wait_for_update: 500
  });
})();
gtag('js', new Date());`,
          }}
        />
        <Script
          id="google-adsense"
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4428299010888936"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PBSZLL7T"
          strategy="afterInteractive"
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PBSZLL7T"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <CookieConsentBanner />
        <LiveChatWidget />
      </body>
    </html>
  );
}
