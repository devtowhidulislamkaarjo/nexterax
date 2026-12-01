export type Lang = "en" | "bn";

export const WHATSAPP_NUMBER = "8801601401607";
export const PHONE_DISPLAY = "+880 1601-401607";
export const EMAIL_ADDRESS = "info@nexterax-digital.com";

export const LIVE_DEMO_CONFIG = {
  storefrontUrl: "",
  adminPanelUrl: "",
  foodPresetUrl: "",
  fashionPresetUrl: "",
  cosmeticsPresetUrl: "",
  demoOwnerEmail: "owner@banijjostore.com",
  demoOwnerPassword: "Available on WhatsApp Request",
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface FeaturePillar {
  id: string;
  badge: { en: string; bn: string };
  title: { en: string; bn: string };
  subtitle: { en: string; bn: string };
  highlights: { en: string[]; bn: string[] };
  metrics: { label: { en: string; bn: string }; value: string }[];
  mockupType:
    | "builder"
    | "storefront"
    | "categories"
    | "inventory"
    | "admin"
    | "security"
    | "seo"
    | "ownership";
}

export const FEATURE_PILLARS: FeaturePillar[] = [
  {
    id: "visual-builder",
    badge: { en: "Visual Brand Studio", bn: "ভিজ্যুয়াল ব্র্যান্ড স্টুডিও" },
    title: {
      en: "Launch Campaigns and Redesign Pages in Minutes Without Developers",
      bn: "ডেভেলপারের অপেক্ষায় না থেকে নিজের ব্র্যান্ডের ক্যাম্পেইন সাজান নিজের হাতেই",
    },
    subtitle: {
      en: "Drop a new Eid collection at midnight or launch a flash sale in five minutes. Rearrange 12+ conversion tested sections, preview live across mobile and desktop, and roll back anytime with one click.",
      bn: "রাত ১২টায় নতুন ঈদ কালেকশন হোক বা হঠাৎ ফ্ল্যাশ সেল, ১২টির বেশি রেডি সেকশন দিয়ে মাত্র ৫ মিনিটে হোমপেজ ও ক্যাম্পেইন পেজ লাইভ করুন। প্রয়োজনে এক ক্লিকেই আগের ডিজাইনে ফিরে যেতে পারবেন।",
    },
    highlights: {
      en: [
        "12+ high converting blocks including Hero Sliders, Drop Timers, Lookbook Grids, Combo Banners, and Social Proof.",
        "Safe Draft, Live Mobile Preview, Instant Publish, and single click Design Rollback.",
        "Rolling back a layout never touches your live orders, inventory, or customer database.",
        "Global Brand Identity Controls for custom colors, typography, button geometry, and 5 product card styles.",
        "Smart Collection Picker to spotlight bestsellers or new arrivals dynamically without editing code.",
      ],
      bn: [
        "১২টির বেশি রেডি সেকশন, যার মধ্যে হিরো স্লাইডার, ফ্ল্যাশ সেল ব্যানার, বেস্টসেলার গ্রিড, ভিডিও ও রিভিউ ব্লক রয়েছে।",
        "ড্রাফট সেভ, মোবাইল প্রিভিউ, তাৎক্ষণিক পাবলিশ এবং এক ক্লিকে নিরাপদ রোলব্যাক সুবিধা।",
        "ডিজাইন রোলব্যাক করলেও আপনার লাইভ অর্ডার, স্টক বা কাস্টমার ডেটা শতভাগ অক্ষত থাকে।",
        "গ্লোবাল ব্র্যান্ড কন্ট্রোলের মাধ্যমে লোগো, ব্র্যান্ড কালার, ফন্ট ও ৫ ধরনের প্রোডাক্ট কার্ড স্টাইল নির্বাচন।",
        "স্মার্ট কালেকশন পিকার দিয়ে যেকোনো ক্যাটাগরি বা জনপ্রিয় পণ্য এক ক্লিকেই হোমপেজে হাইলাইট করুন।",
      ],
    },
    metrics: [
      { label: { en: "Ready Blocks", bn: "রেডি ব্লক" }, value: "12+" },
      { label: { en: "Niche Themes", bn: "প্রো থিম" }, value: "6 Presets" },
      { label: { en: "Design Restore", bn: "নিরাপদ রোলব্যাক" }, value: "1 Click" },
    ],
    mockupType: "builder",
  },
  {
    id: "storefront-checkout",
    badge: { en: "Fast COD Checkout", bn: "১৫ সেকেন্ডে COD চেকআউট" },
    title: {
      en: "Turn Paid Ad Clicks Into Confirmed COD Orders in Under 15 Seconds",
      bn: "অ্যাডে ক্লিক করা ক্রেতাকে মাত্র ১৫ সেকেন্ডে কনফার্মড অর্ডারে রূপান্তর করুন",
    },
    subtitle: {
      en: "Every extra second of page load hurts your Facebook and TikTok return on ad spend. Built on Next.js 15, your store opens rapidly on mobile and lets shoppers order via Cash on Delivery without forced signups.",
      bn: "ধীরগতির সাইটের কারণে বিজ্ঞাপনের মূল্যবান ক্লিক যেন নষ্ট না হয়। Next.js 15 প্রযুক্তিতে তৈরি আপনার স্টোর দ্রুত খুলে যায় এবং পাসওয়ার্ড বা লগইনের ঝামেলা ছাড়াই ক্রেতারা সরাসরি অর্ডার কনফার্ম করতে পারেন।",
    },
    highlights: {
      en: [
        "Single tap Buy Now and Slide Out Cart built around real Bangladeshi mobile shopping habits.",
        "Smart 11 digit Bangladeshi phone validation and automatic Inside, Suburb, and Outside Dhaka shipping calculation.",
        "Rich multi variant selector for size, weight, shade, and combo packs with live stock badges.",
        "Bilingual Bangla and English storefront with BDT pricing and free shipping thresholds.",
        "Token protected Order Tracking links so customers check parcel status without messaging your inbox.",
      ],
      bn: [
        "এক ট্যাপে Buy Now এবং স্লাইড আউট কার্ট, যা মোবাইল ক্রেতাদের দ্রুত অর্ডারের জন্য তৈরি।",
        "অটোমেটিক ১১ ডিজিট মোবাইল নম্বর যাচাই এবং ঢাকা, সাব এরিয়া ও সারাদেশের ডেলিভারি চার্জ হিসাব।",
        "সাইজ, ওজন, শেড বা কম্বো প্যাক ভ্যারিয়েন্ট সিলেক্টর এবং লাইভ স্টক স্ট্যাটাস ব্যাজ।",
        "ফ্রি ডেলিভারি প্রোগ্রেস বার, যা ক্রেতাদের গড় অর্ডারের পরিমাণ স্বাভাবিকভাবে বাড়িয়ে দেয়।",
        "নিরাপদ অর্ডার ট্র্যাকিং লিংক, যাতে ক্রেতারা ইনবক্সে নক না করেই পার্সেলের সর্বশেষ অবস্থান দেখতে পান।",
      ],
    },
    metrics: [
      { label: { en: "Order Flow", bn: "চেকআউট সময়" }, value: "< 15 Sec" },
      { label: { en: "Architecture", bn: "ফ্রন্টএন্ড ইঞ্জিন" }, value: "Next.js 15" },
      { label: { en: "Guest COD", bn: "লগইন ছাড়া অর্ডার" }, value: "100% Native" },
    ],
    mockupType: "storefront",
  },
  {
    id: "categories-menus",
    badge: { en: "Smart Catalog & Menus", bn: "স্মার্ট ক্যাটালগ ও মেগা মেনু" },
    title: {
      en: "Scale From 10 Hero Products to 10,000 SKUs Without Losing Structure",
      bn: "১০টি পণ্য হোক বা ১০,০০০, আপনার পুরো ক্যাটালগ থাকুক নিখুঁতভাবে গোছানো",
    },
    subtitle: {
      en: "Give shoppers an effortless browsing experience with unlimited nested categories, custom desktop Mega Menus, mobile app style drawers, and automatic SEO link protection.",
      bn: "বড় ব্র্যান্ডের মতো আনলিমিটেড প্যারেন্ট ও সাব ক্যাটাগরি, আকর্ষণীয় মেগা মেনু এবং মোবাইল ড্রয়ার সাজান। ক্যাটাগরির লিংক বদলালেও অটোমেটিক রিডাইরেক্ট আপনার অ্যাড ও এসইও লিংক অক্ষত রাখে।",
    },
    highlights: {
      en: [
        "Drag and drop nested category tree with custom cover banners, icons, and circular thumbnails.",
        "Automatic 308 SEO Redirects whenever you rename or move a category so running campaign links never break.",
        "Safe catalog editing where reorganizing categories never deletes your product records.",
        "Independent Header Mega Menu, Footer, and Mobile Drawer builders for campaign ready navigation.",
        "Assign products to multiple collections with clean breadcrumb navigation.",
      ],
      bn: [
        "ড্র্যাগ অ্যান্ড ড্রপ ক্যাটাগরি ট্রি, সাব ক্যাটাগরি, কভার ব্যানার ও থাম্বনেইল কন্ট্রোল।",
        "ক্যাটাগরির লিংক বদলালে অটোমেটিক ৩০৮ রিডাইরেক্ট কাজ করে, তাই চলমান অ্যাডের লিংক কখনো নষ্ট হয় না।",
        "নিরাপদ ক্যাটালগ সিস্টেমে ক্যাটাগরি পরিবর্তন করলেও পণ্যের ডেটা কখনো মুছে যায় না।",
        "ডেস্কটপ মেগা মেনু, ফুটার এবং মোবাইল মেনু আলাদাভাবে সাজানোর পূর্ণ স্বাধীনতা।",
        "একই পণ্য একাধিক ক্যাম্পেইন কালেকশনে রাখার সহজ সুবিধা।",
      ],
    },
    metrics: [
      { label: { en: "Hierarchy", bn: "ক্যাটাগরি লেভেল" }, value: "Unlimited" },
      { label: { en: "Ad Link Safety", bn: "অটো রিডাইরেক্ট" }, value: "308 Safe" },
      { label: { en: "Menu Zones", bn: "মেনু কন্ট্রোল" }, value: "3 Zones" },
    ],
    mockupType: "categories",
  },
  {
    id: "commerce-integrity",
    badge: { en: "Flash Sale Protection", bn: "জিরো ওভারসেল ও ফ্রড গার্ড" },
    title: {
      en: "Built for Viral Drops With Zero Overselling and Zero Duplicate Orders",
      bn: "ভাইরাল ক্যাম্পেইন বা ফ্ল্যাশ সেলেও জিরো ওভারসেলিং এবং জিরো ডুপ্লিকেট অর্ডার",
    },
    subtitle: {
      en: "Powered by PostgreSQL 17 ACID locks and server verified math. Even if 100 buyers tap Order on your last piece at the exact same second, only one succeeds and double taps never create duplicate parcels.",
      bn: "ধীরগতির নেটে ক্রেতা বারবার বাটনে চাপ দিলেও ডুপ্লিকেট অর্ডার তৈরি হবে না। আর স্টকের শেষ ১টি পণ্যে ১০০ জন একসাথে ক্লিক করলেও PostgreSQL অ্যাটমিক লক ওভারসেলিং শতভাগ প্রতিরোধ করে।",
    },
    highlights: {
      en: [
        "Idempotency Order Guard eliminates accidental double or triple orders on unstable mobile networks.",
        "Row level Atomic Stock Lock ensures you never sell an out of stock size during busy campaigns.",
        "Server side price verification blocks browser price tampering and coupon abuse.",
        "Smart single restock logic restores inventory once whenever an order is cancelled or returned.",
        "Immutable invoice snapshots keep historical order totals accurate even after future price changes.",
      ],
      bn: [
        "ডাবল ক্লিক প্রোটেকশন থাকার কারণে মোবাইল নেটওয়ার্কে বারবার ট্যাপ করলেও কখনো দুটি ডুপ্লিকেট অর্ডার পড়ে না।",
        "অ্যাটমিক স্টক লকের মাধ্যমে শেষ পিসটি বিক্রি হওয়ামাত্র লক হয়ে যায়, তাই ক্রেতাকে স্টক নেই বলতে হয় না।",
        "সার্ভার ভেরিফাইড প্রাইসিং থাকার ফলে ব্রাউজার থেকে কেউ দাম, কুপন বা ডেলিভারি চার্জ পরিবর্তন করতে পারে না।",
        "অর্ডার ক্যানসেল বা রিটার্ন হলে ইনভেন্টরিতে নিখুঁতভাবে একবারই স্টক ফেরত যোগ হয়।",
        "পরে পণ্যের দাম বা নাম বদলালেও পুরনো অর্ডারের ইনভয়েস রেকর্ড সবসময় অপরিবর্তিত থাকে।",
      ],
    },
    metrics: [
      { label: { en: "Oversell Rate", bn: "ওভারসেল ঝুঁকি" }, value: "0%" },
      { label: { en: "Duplicate Guard", bn: "ডাবল অর্ডার" }, value: "Blocked" },
      { label: { en: "Engine", bn: "ডাটাবেজ ইঞ্জিন" }, value: "Postgres 17" },
    ],
    mockupType: "inventory",
  },
  {
    id: "admin-analytics",
    badge: { en: "Real COD Cashflow", bn: "আসল COD ক্যাশফ্লো ট্র্যাকার" },
    title: {
      en: "Stop Confusing Placed Orders With Actual Collected Cash",
      bn: "শুধু অর্ডার প্লেস হওয়া মানেই প্রফিট নয়, দেখুন আপনার ব্যবসার আসল ক্যাশফ্লো",
    },
    subtitle: {
      en: "Generic platforms count uncollected parcels as completed revenue. Banijjo’s Merchant Workspace separates Placed Value, Delivered Sales, Actual Collected Cash, Pending Courier COD, and Returns clearly.",
      bn: "সাধারণ সাইটে সব অর্ডারকে একসাথে বিক্রি হিসেবে দেখায়, ফলে মাসের শেষে হিসাব মেলে না। বাণিজ্য স্টুডিওতে প্লেসড অর্ডার, ডেলিভারড সেলস, হাতে পাওয়া নগদ ক্যাশ এবং কুরিয়ারে বকেয়া COD এক নজরে আলাদা দেখা যায়।",
    },
    highlights: {
      en: [
        "Clear financial breakdown across Placed Value, Delivered Sales, Collected Cash, and Pending COD.",
        "Five stage order pipeline from Pending and Confirmed through Shipped, Delivered, and Returned.",
        "Built in customer CRM showing repeat buyers, lifetime spend, and complete order history.",
        "Flexible promo engine with percentage or fixed discounts, minimum cart rules, and expiry dates.",
        "Automatic media optimizer that converts heavy product photos into fast web images.",
      ],
      bn: [
        "স্বচ্ছ ফিন্যান্স ড্যাশবোর্ডে মোট অর্ডার, ডেলিভারি হওয়া সেলস, সংগৃহীত ক্যাশ ও কুরিয়ারে বকেয়া COD আলাদা থাকে।",
        "পাঁচ ধাপের গোছানো অর্ডার পাইপলাইন দিয়ে পেন্ডিং থেকে ডেলিভারি ও রিটার্ন পর্যন্ত সহজে পরিচালনা করুন।",
        "কাস্টমার সিআরএম প্রোফাইলে কে কতবার অর্ডার করেছেন ও আপনার সেরা রিপিট ক্রেতা কারা তা এক ক্লিকে দেখুন।",
        "শক্তিশালী কুপন ইঞ্জিনে পার্সেন্টেজ বা ফিক্সড ছাড়, সর্বনিম্ন অর্ডার শর্ত এবং মেয়াদ নির্ধারণের সুবিধা।",
        "অটো ইমেজ অপ্টিমাইজার বড় আকারের প্রোডাক্ট ছবি আপলোড করলেও সাইটের গতি সবসময় দ্রুত রাখে।",
      ],
    },
    metrics: [
      { label: { en: "COD Visibility", bn: "ক্যাশফ্লো হিসাব" }, value: "100% Clear" },
      { label: { en: "Order Workflow", bn: "অর্ডার পাইপলাইন" }, value: "5 Stages" },
      { label: { en: "Back Office", bn: "ম্যানেজমেন্ট টুলস" }, value: "22+ Modules" },
    ],
    mockupType: "admin",
  },
  {
    id: "enterprise-security",
    badge: { en: "Team & Vault Security", bn: "টিম রোল ও ভল্ট সিকিউরিটি" },
    title: {
      en: "Delegate Daily Orders to Your Team Without Risking Your Business",
      bn: "পুরো টিমকে নিরাপদে কাজ বুঝিয়ে দিন এবং ব্যবসার পূর্ণ নিয়ন্ত্রণ নিজের হাতে রাখুন",
    },
    subtitle: {
      en: "Scaling beyond solo operations? Give moderators and dispatch staff dedicated logins so they confirm and ship parcels quickly without ever viewing your profit settings or API keys.",
      bn: "প্রতিদিন অর্ডার বাড়লে একা সব সামলানো কঠিন হয়ে পড়ে। তাই মডারেটর বা ডিসপ্যাচ টিমকে আলাদা স্টাফ পারমিশন দিন, যাতে তারা দ্রুত অর্ডার প্রসেস করতে পারে কিন্তু আপনার মূল সেটিংস বা পেমেন্ট কী স্পর্শ করতে না পারে।",
    },
    highlights: {
      en: [
        "Four precision staff roles: Shop Owner, Store Manager, Order Operator, and Content Designer.",
        "Order Operators confirm and dispatch parcels without access to store settings or revenue reports.",
        "Argon2id password hashing, RS256 session tokens, and instant device session revocation.",
        "Google Authenticator two factor security for sensitive Owner actions with backup recovery codes.",
        "AES-256-GCM encrypted vault for bKash, SSLCommerz, and courier API keys plus full audit logs.",
      ],
      bn: [
        "চারটি সুনির্দিষ্ট টিম রোল: Shop Owner, Store Manager, Order Operator এবং Content Editor।",
        "মডারেটররা শুধুমাত্র অর্ডার প্রসেস করতে পারবেন, কিন্তু থিম, প্রাইসিং বা ফিন্যান্সিয়াল রিপোর্ট বদলাতে পারবেন না।",
        "স্টোর ওনারের একাউন্ট সুরক্ষায় Google Authenticator টু ফ্যাক্টর সিকিউরিটি এবং ডিভাইস সেশন কন্ট্রোল।",
        "কুরিয়ার ও পেমেন্ট API Key সুরক্ষিত রাখতে শক্তিশালী AES-256-GCM এনক্রিপ্টেড ভল্ট।",
        "পূর্ণাঙ্গ অডিট লগে কোন স্টাফ কখন কোন অর্ডার বা পণ্য আপডেট করেছেন তার নিখুঁত রেকর্ড থাকে।",
      ],
    },
    metrics: [
      { label: { en: "Team Roles", bn: "টিম রোল" }, value: "4 Roles" },
      { label: { en: "Key Encryption", bn: "ভল্ট এনক্রিপশন" }, value: "AES-256" },
      { label: { en: "Owner Shield", bn: "অ্যাকাউন্ট সুরক্ষা" }, value: "2FA + Audit" },
    ],
    mockupType: "security",
  },
  {
    id: "seo-aeo",
    badge: { en: "Organic & AI Discovery", bn: "Google ও AI সার্চ রেডি" },
    title: {
      en: "Win Free Traffic From Google, AI Search and Social Link Previews",
      bn: "শুধু পেইড অ্যাড নয়, গুগল এবং এআই সার্চ থেকেও নিয়মিত অর্গানিক ক্রেতা আনুন",
    },
    subtitle: {
      en: "Paid ads pause the moment your daily budget stops, while organic search rankings compound over time. Every product page outputs rich Google Schema, clean OpenGraph cards, and structured specifications.",
      bn: "পেইড অ্যাডের পাশাপাশি আপনার ব্র্যান্ডকে গুগল এবং আধুনিক এআই সার্চ ইঞ্জিনে র‍্যাঙ্ক করান, যাতে ক্রেতারা পণ্যের নাম লিখে সার্চ করলেই সহজে আপনার নিজস্ব স্টোর খুঁজে পান।",
    },
    highlights: {
      en: [
        "Custom Meta Title, clean URL slugs, canonical tags, and crisp WhatsApp and Facebook link previews.",
        "Automatic XML Sitemap, Robots.txt, and clean category breadcrumb trails.",
        "Live JSON-LD Product Schema displaying real time BDT price and stock availability on Google.",
        "Structured product specifications, usage guides, and buyer FAQs ready for AI search engines.",
        "Strict draft isolation so upcoming collections never index before launch day.",
      ],
      bn: [
        "হোয়াটসঅ্যাপ বা ফেসবুকে লিংক শেয়ার করলেই পণ্যের ছবি ও দামসহ পরিষ্কার প্রিভিউ কার্ড দেখা যায়।",
        "অটোমেটিক XML Sitemap, Robots.txt এবং এসইও বান্ধব ক্যাটাগরি ব্রেডক্রাম্ব তৈরি হয়।",
        "গুগল সার্চে সরাসরি পণ্যের লাইভ দাম ও স্টক স্ট্যাটাস দেখানোর জন্য অটোমেটিক JSON-LD স্কিমা থাকে।",
        "এআই সার্চ ইঞ্জিন বান্ধব প্রোডাক্ট স্পেসিফিকেশন, ব্যবহারবিধি ও প্রশ্নোত্তর সেকশন যুক্ত থাকে।",
        "ড্রাফট বা আপকামিং কালেকশন পাবলিক করার আগে কখনোই সার্চ ইঞ্জিনে প্রকাশ পায় না।",
      ],
    },
    metrics: [
      { label: { en: "Architecture", bn: "রেন্ডারিং" }, value: "SSR / ISR" },
      { label: { en: "Rich Snippets", bn: "অটো স্কিমা" }, value: "JSON-LD" },
      { label: { en: "AI Search", bn: "এআই ডিসকভারি" }, value: "GEO Ready" },
    ],
    mockupType: "seo",
  },
  {
    id: "whitelabel-ownership",
    badge: { en: "100% Brand Equity", bn: "১০০% নিজস্ব ব্র্যান্ড অ্যাসেট" },
    title: {
      en: "Stop Paying Monthly Rent on Your Own Hard Earned Growth",
      bn: "নিজের পরিশ্রমে গড়া বিক্রয়ের ওপর আজীবন মাসিক ভাড়া বা কমিশন কেন দেবেন?",
    },
    subtitle: {
      en: "Rented SaaS platforms tax your revenue in USD every month. Banijjo Studio deploys on your own domain with an isolated database owned completely by your brand, with 0% commission forever.",
      bn: "শেয়ার্ড প্ল্যাটফর্ম বা মাসিক ডলারের সাবস্ক্রিপশন নয়, বাণিজ্য স্টুডিও চলে আপনার নিজস্ব ডোমেইন ও সম্পূর্ণ আলাদা ডাটাবেজে। আপনার কাস্টমার ডেটা ও মুনাফার শতভাগ মালিক একমাত্র আপনি।",
    },
    highlights: {
      en: [
        "Dedicated single brand deployment on your custom domain with an isolated customer database.",
        "Guided launch setup for store branding, delivery zones, and BDT currency preferences.",
        "Modern two service stack pairing Next.js 15 Frontend with an Express and PostgreSQL 17 API.",
        "Native Bangladesh adapters ready for Steadfast, Pathao, RedX, bKash, and SSLCommerz.",
        "Production Docker containers, Nginx reverse proxy, and automated daily database backups.",
      ],
      bn: [
        "সম্পূর্ণ স্বাধীন সিঙ্গেল ব্র্যান্ড আর্কিটেকচার, যেখানে নিজস্ব ডোমেইন ও ডাটাবেজের পূর্ণ মালিকানা আপনার থাকে।",
        "সহজ সেটআপ উইজার্ড দিয়ে ব্র্যান্ড লোগো, থিম কালার ও ডেলিভারি জোন দ্রুত কনফিগার করা যায়।",
        "আধুনিক টেক স্ট্যাকে রয়েছে Next.js 15 ফ্রন্টএন্ড এবং Express ও PostgreSQL 17 ব্যাকএন্ড।",
        "দেশীয় ইন্টিগ্রেশন হিসেবে Steadfast, Pathao, RedX কুরিয়ার এবং bKash ও SSLCommerz প্রস্তুত থাকে।",
        "ক্লাউড ডকার ডেপ্লয়মেন্ট ও অটোমেটিক ডাটাবেজ ব্যাকআপ সিস্টেম আপনার ব্যবসাকে সবসময় সুরক্ষিত রাখে।",
      ],
    },
    metrics: [
      { label: { en: "Ownership", bn: "ব্র্যান্ড মালিকানা" }, value: "100% Yours" },
      { label: { en: "Sales Fee", bn: "মাসিক কমিশন" }, value: "0% Forever" },
      { label: { en: "Delivery", bn: "রেডি ডেলিভারি" }, value: "3 to 5 Days" },
    ],
    mockupType: "ownership",
  },
];

export interface IndustryPreset {
  id: string;
  name: { en: string; bn: string };
  tagline: { en: string; bn: string };
  accentColor: string;
  badgeText: string;
  sampleCategories: string[];
  sampleProducts: {
    name: string;
    weight: string;
    price: string;
    oldPrice: string;
    tag: string;
    image: string;
  }[];
  bestFor: { en: string; bn: string };
}

export const INDUSTRY_PRESETS: IndustryPreset[] = [
  {
    id: "food",
    name: { en: "Organic Food & Agro", bn: "অর্গানিক ফুড ও এগ্রো ব্র্যান্ড" },
    tagline: {
      en: "High trust farm to table storefront built for fast repeat grocery and sunnah food orders.",
      bn: "প্রথম দেখাতেই বিশুদ্ধতার আস্থা তৈরি করে এবং অর্গানিক ফুড ও গ্রোসারি ব্র্যান্ডের রিপিট অর্ডার বাড়ায়।",
    },
    accentColor: "from-emerald-600 to-teal-700",
    badgeText: "Organic & Grocery Preset",
    sampleCategories: [
      "Sundarban Honey",
      "Artisan Ghee",
      "Cold-Pressed Oils",
      "Premium Dates & Nuts",
      "Combo Value Packs",
    ],
    sampleProducts: [
      {
        name: "Sundarban Khalisha Flower Honey",
        weight: "500g Glass Jar",
        price: "৳590",
        oldPrice: "৳650",
        tag: "Top Seller",
        image: "/images/store/sundarban-honey-hero.jpg",
      },
      {
        name: "Pabna Pure Danadar Cow Ghee",
        weight: "500g Glass Jar",
        price: "৳760",
        oldPrice: "৳820",
        tag: "Lab Verified",
        image: "/images/store/pabna-ghee.jpg",
      },
      {
        name: "Wood-Pressed Mustard Oil",
        weight: "1 Liter Bottle",
        price: "৳310",
        oldPrice: "৳340",
        tag: "Cold-Pressed",
        image: "/images/store/mustard-oil.jpg",
      },
      {
        name: "Madinah Premium Ajwa Dates",
        weight: "500g Gift Box",
        price: "৳880",
        oldPrice: "৳950",
        tag: "Fresh Harvest",
        image: "/images/store/madinah-dates.jpg",
      },
    ],
    bestFor: {
      en: "Built for scaling organic food brands, honey and ghee sellers, gourmet tea and coffee labels, and grocery founders.",
      bn: "অর্গানিক ফুড ব্র্যান্ড, মধু, ঘি ও তেল বিক্রেতা, প্রিমিয়াম ড্রাই ফ্রুটস এবং গ্রোসারি ব্র্যান্ডের দ্রুত বিক্রয় বাড়ানোর জন্য তৈরি।",
    },
  },
  {
    id: "fashion",
    name: { en: "Fashion, Panjabi & Label", bn: "ফ্যাশন, পাঞ্জাবি ও ক্লোদিং লেবেল" },
    tagline: {
      en: "Editorial lookbooks, crisp size pickers, and festive drop layouts that elevate perceived brand value.",
      bn: "প্রিমিয়াম লুকবুক, সাইজ ভ্যারিয়েন্ট ও ফেস্টিভ কালেকশন লেআউট আপনার পোশাক ব্র্যান্ডকে আলাদা মর্যাদা দেয়।",
    },
    accentColor: "from-stone-900 to-stone-800",
    badgeText: "Editorial Fashion Preset",
    sampleCategories: [
      "Signature Panjabi",
      "Artisan Jamdani",
      "Modest Abaya Edit",
      "Mens Smart Casual",
      "Leather & Footwear",
    ],
    sampleProducts: [
      {
        name: "Royal Embroidered Cotton Panjabi",
        weight: "Sizes: M, L, XL, XXL",
        price: "৳2,490",
        oldPrice: "৳2,990",
        tag: "Eid Drop",
        image: "/images/store/mens-panjabi.jpg",
      },
      {
        name: "Handloom Muslin Jamdani Sharee",
        weight: "Signature Weave",
        price: "৳6,800",
        oldPrice: "৳7,500",
        tag: "Limited Piece",
        image: "/images/store/jamdani-saree.jpg",
      },
      {
        name: "Dubai Nidha Pearl Abaya Set",
        weight: "Sizes: 52, 54, 56",
        price: "৳3,200",
        oldPrice: "৳3,800",
        tag: "Bestseller",
        image: "/images/store/organza-kurti.jpg",
      },
      {
        name: "Tailored Oxford Formal Shirt",
        weight: "Slim Fit (S to XXL)",
        price: "৳1,450",
        oldPrice: "৳1,750",
        tag: "Bundle Offer",
        image: "/images/store/mens-shirts-folded.jpg",
      },
    ],
    bestFor: {
      en: "Ideal for modern clothing labels, Panjabi houses, modest fashion boutiques, footwear stores, and leather accessories.",
      bn: "আধুনিক ক্লোদিং ব্র্যান্ড, পাঞ্জাবি ও মেনসওয়্যার লেবেল, মডেস্ট আবায়া ও বুটিক হাউজ এবং ফুটওয়্যার ব্র্যান্ডের জন্য উপযুক্ত।",
    },
  },
  {
    id: "cosmetics",
    name: { en: "Skincare & Beauty Studio", bn: "স্কিনকেয়ার ও বিউটি স্টুডিও" },
    tagline: {
      en: "Clean clinical authority with shade selectors, routine guides, and authenticity proof.",
      bn: "পরিচ্ছন্ন ও আধুনিক বিউটি স্টোরফ্রন্ট, যেখানে শেড সিলেক্টর, স্কিনকেয়ার রুটিন গাইড ও অথেনটিসিটি নোট যুক্ত রয়েছে।",
    },
    accentColor: "from-rose-800 to-rose-900",
    badgeText: "Clean Beauty Preset",
    sampleCategories: [
      "Active Serums",
      "Invisible SPF 50+",
      "K-Beauty Favorites",
      "Botanical Hair Care",
      "Lip & Cheek Tints",
    ],
    sampleProducts: [
      {
        name: "Niacinamide 10% + Zinc Glow Serum",
        weight: "30 ml Dropper",
        price: "৳890",
        oldPrice: "৳1,050",
        tag: "Viral Glow",
        image: "/images/store/serum-dropper.jpg",
      },
      {
        name: "Invisible Gel Sunscreen SPF 50+",
        weight: "50 ml Tube",
        price: "৳1,150",
        oldPrice: "৳1,350",
        tag: "Zero White Cast",
        image: "/images/store/skincare-sunscreen-tube.jpg",
      },
      {
        name: "Rosemary & Biotin Hair Elixir",
        weight: "100 ml Bottle",
        price: "৳780",
        oldPrice: "৳950",
        tag: "Botanical",
        image: "/images/store/skincare-lotion-white.jpg",
      },
      {
        name: "Velvet Matte Lip & Cheek Tint",
        weight: "5 Curated Shades",
        price: "৳650",
        oldPrice: "৳800",
        tag: "Top Rated",
        image: "/images/store/velvet-lip-tint.jpg",
      },
    ],
    bestFor: {
      en: "Crafted for authentic skincare retailers, cosmetics brands, fragrance houses, and wellness labels.",
      bn: "অথেনটিক স্কিনকেয়ার শপ, কসমেটিকস ব্র্যান্ড এবং পারফিউম ও ওয়েলনেস পণ্যের অনলাইন স্টোরের জন্য আদর্শ।",
    },
  },
  {
    id: "tech",
    name: { en: "IT, Tech & Gadgets", bn: "আইটি, টেক ও গ্যাজেট শপ" },
    tagline: {
      en: "Specification driven product cards, official warranty callouts, and high trust gadget layouts.",
      bn: "অফিসিয়াল ওয়ারেন্টি ব্যাজ, টেকনিক্যাল স্পেসিফিকেশন টেবিল এবং গ্যাজেট শপের দ্রুত কনভার্সনের জন্য নির্মিত লেআউট।",
    },
    accentColor: "from-blue-600 to-slate-800",
    badgeText: "Official Tech & IT Preset",
    sampleCategories: [
      "ANC Wireless Audio",
      "AMOLED Smartwatches",
      "Mechanical Keyboards",
      "GaN Chargers & Power",
      "PC & Gaming Gear",
    ],
    sampleProducts: [
      {
        name: "SonicPro 48dB Hybrid ANC Earbuds",
        weight: "1 Year Official Warranty",
        price: "৳2,490",
        oldPrice: "৳3,200",
        tag: "Hot Gadget",
        image: "/images/store/tech-earbuds.jpg",
      },
      {
        name: "ApexFit Ultra 2.0\" AMOLED Watch",
        weight: "Bluetooth Calling • IP68",
        price: "৳3,450",
        oldPrice: "৳4,290",
        tag: "60Hz AMOLED",
        image: "/images/store/tech-smartwatch.jpg",
      },
      {
        name: "KeyCraft K75 Gasket Keyboard",
        weight: "Tri-Mode Wireless RGB",
        price: "৳4,690",
        oldPrice: "৳5,500",
        tag: "Creator Pick",
        image: "/images/store/tech-keyboard.jpg",
      },
      {
        name: "VoltMax 20,000mAh 65W Power Bank",
        weight: "MacBook & Fast PD Support",
        price: "৳2,890",
        oldPrice: "৳3,490",
        tag: "65W Output",
        image: "/images/store/tech-powerbank.jpg",
      },
    ],
    bestFor: {
      en: "Engineered for smart gadget stores, computer and IT retailers, mobile accessory brands, and gaming gear shops.",
      bn: "স্মার্ট গ্যাজেট স্টোর, কম্পিউটার ও আইটি শপ, মোবাইল ডিভাইস রিটেইলার এবং পিসি ও গেমিং গিয়ার বিক্রেতাদের জন্য তৈরি।",
    },
  },
  {
    id: "supershop",
    name: { en: "Super Shop & Daily Mart", bn: "সুপার শপ ও ডেইলি মার্ট" },
    tagline: {
      en: "Rapid multi item cart building, aisle categories, and family saver bundles designed for grocery baskets.",
      bn: "দ্রুত মাল্টি আইটেম কার্ট, ডিপার্টমেন্ট মেনু ও ফ্যামিলি বাজার কম্বো অনলাইন সুপার শপের অর্ডারের গতি বাড়ায়।",
    },
    accentColor: "from-orange-600 to-amber-600",
    badgeText: "Express Super Mart Preset",
    sampleCategories: [
      "Monthly Bazar Combos",
      "Fresh Fruits & Produce",
      "Dairy & Breakfast",
      "Coffee, Tea & Snacks",
      "Cleaning & Baby Care",
    ],
    sampleProducts: [
      {
        name: "Monthly Family Bazar Mega Pack",
        weight: "8 Full-Size Essentials",
        price: "৳2,650",
        oldPrice: "৳3,100",
        tag: "Save ৳450",
        image: "/images/store/supershop-basket.jpg",
      },
      {
        name: "Farm-Fresh Vitamin Fruit Basket",
        weight: "4 kg Assorted Grade-A",
        price: "৳1,380",
        oldPrice: "৳1,620",
        tag: "Picked Today",
        image: "/images/store/supershop-fruits.jpg",
      },
      {
        name: "Colombian 100% Arabica Gold Coffee",
        weight: "200 gm Glass Jar",
        price: "৳850",
        oldPrice: "৳1,020",
        tag: "Imported Hit",
        image: "/images/store/supershop-beverages.jpg",
      },
      {
        name: "SparkleHome Complete Cleaning Pack",
        weight: "4 Full-Size Bottles",
        price: "৳920",
        oldPrice: "৳1,150",
        tag: "20% Off",
        image: "/images/store/supershop-care.jpg",
      },
    ],
    bestFor: {
      en: "Built for local and citywide super shops, express cloud marts, department stores, and wholesale family grocers.",
      bn: "অনলাইন সুপার শপ, ডিপার্টমেন্টাল স্টোর, ক্লাউড মার্ট এবং মাসিক ফ্যামিলি বাজার সাপ্লায়ারদের জন্য কার্যকর সমাধান।",
    },
  },
  {
    id: "electronics",
    name: { en: "Home & Kitchen Appliances", bn: "হোম ও কিচেন অ্যাপ্লায়েন্স" },
    tagline: {
      en: "Clean architectural showcase for kitchen gear, home electronics, and warranty backed appliances.",
      bn: "কিচেন গিয়ার, হোম ইলেকট্রনিক্স ও ওয়ারেন্টি যুক্ত আধুনিক অ্যাপ্লায়েন্স ব্র্যান্ডের জন্য গোছানো থিম।",
    },
    accentColor: "from-teal-700 to-slate-800",
    badgeText: "Smart Home & Living Preset",
    sampleCategories: [
      "Espresso & Coffee Gear",
      "Copper Motor Blenders",
      "Smart Electric Kettles",
      "Nordic Home Lighting",
      "Kitchen Saver Combos",
    ],
    sampleProducts: [
      {
        name: "BaristaPro 20-Bar Espresso Maker",
        weight: "2 Years Official Warranty",
        price: "৳11,900",
        oldPrice: "৳13,800",
        tag: "Save ৳1,900",
        image: "/images/store/appliance-coffee.jpg",
      },
      {
        name: "NutriBlend 1200W Copper Grinder",
        weight: "3 Heavy Stainless Jars",
        price: "৳4,290",
        oldPrice: "৳5,100",
        tag: "Top Rated",
        image: "/images/store/appliance-blender.jpg",
      },
      {
        name: "ThermoSafe 1.8L Cool-Touch Kettle",
        weight: "304 Food-Grade Steel",
        price: "৳1,690",
        oldPrice: "৳2,150",
        tag: "Auto Shut-Off",
        image: "/images/store/appliance-kettle.jpg",
      },
      {
        name: "Nordic Studio Dimmable Desk Lamp",
        weight: "3-Tone Eye-Care LED",
        price: "৳2,190",
        oldPrice: "৳2,700",
        tag: "Aesthetic Pick",
        image: "/images/store/appliance-lamp.jpg",
      },
    ],
    bestFor: {
      en: "Tailored for kitchen appliance brands, home electronics showrooms, interior lighting stores, and lifestyle retailers.",
      bn: "কিচেন ও হোম অ্যাপ্লায়েন্স শোরুম, ইলেকট্রনিক্স ইমপোর্টার, মডার্ন লাইটিং এবং হোম লাইফস্টাইল ব্র্যান্ডের জন্য উপযুক্ত।",
    },
  },
];

export const ALL_20_MODULES = [
  { name: "Auth, JWT (RS256) & Session Rotation", category: "Security" },
  { name: "TOTP 2FA (MFA) & Recovery Codes", category: "Security" },
  { name: "4 Role Staff RBAC & Permission Matrix", category: "Security" },
  { name: "AES-256-GCM Encrypted Integration Vault", category: "Security" },
  { name: "Simple & Multi Variant Products + SKUs", category: "Catalog" },
  { name: "Unlimited Nested Category Tree", category: "Catalog" },
  { name: "Auto 308 Slug Redirect Engine", category: "SEO" },
  { name: "Collections & Brand Management", category: "Catalog" },
  { name: "Header, Footer & Mobile Mega Menus", category: "Builder" },
  { name: "12 Section Visual Website Builder", category: "Builder" },
  { name: "Draft, Preview, Publish & Rollback Engine", category: "Builder" },
  { name: "6 Niche Theme Presets (Food, Fashion, Beauty, IT, Super Shop & Home)", category: "Builder" },
  { name: "Slide Out Cart & Guest COD Checkout", category: "Commerce" },
  { name: "Atomic Stock Reservation & Anti Oversell", category: "Commerce" },
  { name: "Idempotency Key Anti Duplicate Order Guard", category: "Commerce" },
  { name: "Inside/Outside Dhaka Delivery Zone Rules", category: "Commerce" },
  { name: "Coupon & Promo Code Redemption Engine", category: "Commerce" },
  { name: "Secure Tokenized Order Tracking", category: "Commerce" },
  { name: "COD vs Collected Sales Financial Analytics", category: "Admin" },
  { name: "JSON-LD Schema, XML Sitemap & GEO Blocks", category: "SEO" },
  { name: "Sharp Image Optimizer & Media Library", category: "Admin" },
  { name: "Guided Seller Setup Wizard & Audit Logs", category: "Operations" },
];

export interface PricingTier {
  id: string;
  name: { en: string; bn: string };
  badge?: { en: string; bn: string };
  price: { en: string; bn: string };
  deliveryTime: { en: string; bn: string };
  description: { en: string; bn: string };
  features: { en: string[]; bn: string[] };
  popular?: boolean;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: { en: "Starter Launchpad", bn: "স্টার্টার লঞ্চপ্যাড" },
    price: { en: "৳25,000", bn: "৳২৫,০০০" },
    deliveryTime: { en: "Live in 3 to 5 days", bn: "৩ থেকে ৫ দিনেই লাইভ স্টোর" },
    description: {
      en: "Move beyond inbox chaos with a fast, brand owned Next.js store, product and order dashboard, and guest COD checkout.",
      bn: "ফেসবুক পেজ থেকে নিজের নামে প্রফেশনাল অনলাইন ব্র্যান্ড শুরু করার পূর্ণাঙ্গ ও দ্রুতগতির স্টোরফ্রন্ট প্যাকেজ।",
    },
    features: {
      en: [
        "Dedicated Next.js 15 Storefront and Express/PostgreSQL 17 Engine",
        "1 Conversion Tested Niche Theme (IT, Super Shop, Food, Fashion, Beauty, or Home)",
        "Unlimited Nested Categories and Custom Mega Menus",
        "15 Second Guest COD Checkout and Dhaka or Nationwide Zones",
        "Merchant Workspace, Order Pipeline, and Promo Code Engine",
        "Live Onboarding and Team Walkthrough Session",
      ],
      bn: [
        "নিজস্ব ডোমেইনে দ্রুতগতির Next.js 15 স্টোরফ্রন্ট ও PostgreSQL ব্যাকএন্ড",
        "যেকোনো ১টি ইন্ডাস্ট্রি থিম (আইটি, সুপার শপ, ফুড, ফ্যাশন, বিউটি বা হোম)",
        "আনলিমিটেড ক্যাটাগরি ট্রি ও কাস্টম মেগা মেনু",
        "১৫ সেকেন্ডে গেস্ট COD চেকআউট ও ডেলিভারি জোন রুলস",
        "অর্ডার ও ক্যাশফ্লো ড্যাশবোর্ড এবং প্রোমো কুপন ইঞ্জিন",
        "ফ্রি ইনিশিয়াল সেটআপ ও সরাসরি লাইভ ট্রেনিং সেশন",
      ],
    },
  },
  {
    id: "growth",
    name: { en: "Business Pro Scaler", bn: "বিজনেস প্রো স্কেলার" },
    badge: { en: "Most Selected", bn: "সবচেয়ে জনপ্রিয়" },
    price: { en: "৳45,000", bn: "৳৪৫,০০০" },
    deliveryTime: { en: "5 to 7 days turnkey setup", bn: "৫ থেকে ৭ দিনে ফুল রেডি লঞ্চ" },
    description: {
      en: "Our most popular turnkey setup for brands running paid Meta or TikTok ads who want the visual store builder, couriers, payments, and catalog launch.",
      bn: "যাঁরা নিয়মিত বিজ্ঞাপন চালান এবং ভিজ্যুয়াল স্টোর বিল্ডার, কুরিয়ার, পেমেন্ট, Server CAPI ও প্রোডাক্ট সেটআপসহ সম্পূর্ণ প্রস্তুত স্টোর চান তাঁদের জন্য সেরা প্ল্যান।",
    },
    popular: true,
    features: {
      en: [
        "Everything in Starter Launchpad",
        "Visual Brand Studio with 12+ Drag and Drop Sections and Single Click Rollback",
        "All 6 Niche Themes Unlocked with Tailored Brand Palette and Styling",
        "Courier Integration (Steadfast, Pathao, RedX) plus bKash and SSLCommerz",
        "4 Staff Roles (Owner, Manager, Moderator, Designer) plus 2FA Security",
        "Ad Ready Meta Pixel, Server CAPI, Google Schema, and Sitemap",
        "Done For You Upload of First 30 Products and Category Structure",
        "90 Days Priority Engineering Support and Automated Cloud Backups",
      ],
      bn: [
        "স্টার্টার লঞ্চপ্যাডের সকল ফিচার অন্তর্ভুক্ত",
        "১২টির বেশি সেকশনসহ ভিজ্যুয়াল স্টোর বিল্ডার ও এক ক্লিকে নিরাপদ রোলব্যাক",
        "৬টি প্রো থিম আনলক এবং আপনার ব্র্যান্ড গাইডলাইন অনুযায়ী কাস্টম স্টাইলিং",
        "Steadfast, Pathao ও RedX কুরিয়ার এবং bKash ও SSLCommerz গেটওয়ে ইন্টিগ্রেশন",
        "মডারেটর ও টিমের জন্য ৪টি আলাদা রোল এবং ওনার টু ফ্যাক্টর সিকিউরিটি",
        "অ্যাড কনভার্সন বাড়াতে Facebook Pixel, Server CAPI ও গুগল এসইও সেটআপ",
        "আমাদের টিমের হাতে প্রথম ৩০টি প্রোডাক্ট ও ক্যাটাগরি প্রফেশনাল সেটআপ",
        "৯০ দিনের প্রায়োরিটি ইঞ্জিনিয়ারিং সাপোর্ট ও অটোমেটিক ক্লাউড ব্যাকআপ",
      ],
    },
  },
  {
    id: "enterprise",
    name: { en: "Enterprise Flagship", bn: "এন্টারপ্রাইজ ফ্ল্যাগশিপ" },
    price: { en: "৳85,000+", bn: "৳৮৫,০০০+" },
    deliveryTime: { en: "Custom architecture & SLA", bn: "কাস্টম স্কেল ও SLA" },
    description: {
      en: "Engineered for established retail houses, high traffic flash sales, and brands needing ERP or POS sync and custom workflows.",
      bn: "বড় রিটেইল ব্র্যান্ড, হাই ভলিউম ফ্ল্যাশ সেল এবং কাস্টম ERP বা POS ইন্টিগ্রেশনের জন্য ডেডিকেটেড আর্কিটেকচার।",
    },
    features: {
      en: [
        "Everything in Business Pro plus Bespoke Storefront Components",
        "High Concurrency Cloud VPS Cluster and Redis Edge Caching",
        "Custom POS, ERP, and Multi Warehouse Inventory Sync",
        "Zero Downtime Migration From WooCommerce or Shopify",
        "Dedicated Load Testing, Security Hardening, and Restore Drills",
        "1 Full Year VIP Engineering SLA and Priority Feature Channel",
      ],
      bn: [
        "বিজনেস প্রো প্ল্যানের সবকিছু এবং কাস্টম ইন্টারফেস ও ফিচার ডেভেলপমেন্ট",
        "হাই ট্রাফিক Docker ও VPS ক্লাউড আর্কিটেকচার এবং Redis ক্যাশিং",
        "শোরুম POS, ERP বা মাল্টি ওয়্যারহাউজ ইনভেন্টরি সিঙ্ক",
        "পুরনো WooCommerce বা Shopify থেকে ডাউনটাইম ছাড়াই পূর্ণ ডেটা মাইগ্রেশন",
        "লোড টেস্টিং, সিকিউরিটি অডিট এবং ১ বছরের VIP ইঞ্জিনিয়ারিং SLA",
        "মাল্টি ব্র্যান্ড বা হোয়াইট লেবেল এন্টারপ্রাইজ লাইসেন্স সুবিধা",
      ],
    },
  },
];

export const COMPARISON_ROWS = [
  {
    feature: { en: "Ad Landing Speed & Conversion", bn: "অ্যাড ল্যান্ডিং স্পিড ও কনভার্সন" },
    banijjo: { en: "Compiled Next.js 15 instant mobile render", bn: "Next.js 15 প্রযুক্তিতে মোবাইলে দ্রুত লোডিং" },
    woocommerce: { en: "Slow PHP plugin lag wastes ad clicks", bn: "প্লাগইনের কারণে ধীর লোডিংয়ে অ্যাডের ক্লিক নষ্ট হয়" },
    shopify: { en: "Fast base, but extra apps slow checkout", bn: "দ্রুত, তবে অতিরিক্ত অ্যাপে চেকআউট ধীর হয়ে যায়" },
  },
  {
    feature: { en: "Monthly USD Rent & Sales Fee", bn: "মাসিক ডলার ভাড়া ও সেলস কমিশন" },
    banijjo: { en: "0% Commission with one time ownership", bn: "০% কমিশন এবং এককালীন খরচে নিজস্ব মালিকানা" },
    woocommerce: { en: "Paid plugins plus frequent maintenance bills", bn: "পেইড প্লাগইন ও সাইট ক্র্যাশ ঠিক করার নিয়মিত খরচ" },
    shopify: { en: "Monthly USD subscription plus per sale fees", bn: "প্রতি মাসে ডলারে ভাড়া এবং প্রতিটি অর্ডারে চার্জ" },
  },
  {
    feature: { en: "Visual Campaign & Page Studio", bn: "ভিজ্যুয়াল ক্যাম্পেইন ও পেজ বিল্ডার" },
    banijjo: { en: "12+ Blocks with safe single click rollback", bn: "১২টির বেশি রেডি ব্লক ও এক ক্লিকে নিরাপদ রোলব্যাক" },
    woocommerce: { en: "Heavy Elementor layouts break on updates", bn: "ভারী Elementor প্লাগইনে আপডেট দিলেই ডিজাইন ভেঙে যায়" },
    shopify: { en: "Locked unless buying expensive paid themes", bn: "দামি পেইড থিম ও অ্যাপ ছাড়া কাস্টমাইজেশন সীমিত" },
  },
  {
    feature: { en: "15 Second Bangladeshi COD Flow", bn: "বাংলাদেশি ১৫ সেকেন্ড COD ফ্লো" },
    banijjo: { en: "Native Guest COD and 11 digit phone check", bn: "বিল্ট ইন গেস্ট COD এবং ১১ ডিজিট নম্বর যাচাই" },
    woocommerce: { en: "Patchwork third party checkout plugins", bn: "আলাদা থার্ড পার্টি প্লাগইন জোড়াতালি দিতে হয়" },
    shopify: { en: "Requires paid monthly external COD form app", bn: "প্রতি মাসে আলাদা পেইড COD অ্যাপ কিনতে হয়" },
  },
  {
    feature: { en: "Real COD Cashflow Accounting", bn: "আসল COD ক্যাশফ্লো হিসাব (Paid ও Pending)" },
    banijjo: { en: "Separates Placed, Paid, and Pending COD", bn: "প্লেসড, Paid ক্যাশ ও বকেয়া COD সম্পূর্ণ আলাদা দেখায়" },
    woocommerce: { en: "Mixes uncollected COD into total revenue", bn: "বকেয়া ও আদায়কৃত টাকা একসাথে গুলিয়ে ফেলে" },
    shopify: { en: "Built for cards, unclear on courier COD", bn: "কার্ড পেমেন্টের জন্য তৈরি, দেশীয় COD হিসাব অস্পষ্ট" },
  },
  {
    feature: { en: "Flash Sale Oversell & Double Tap Guard", bn: "ফ্ল্যাশ সেল ওভারসেল ও ডাবল অর্ডার গার্ড" },
    banijjo: { en: "PostgreSQL Atomic Lock and Idempotency", bn: "অ্যাটমিক স্টক লক ও ডুপ্লিকেট অর্ডার প্রোটেকশন" },
    woocommerce: { en: "Creates duplicate orders on unstable 4G", bn: "ধীর নেটে প্রায়ই ডাবল অর্ডার ও ওভারসেল হয়ে যায়" },
    shopify: { en: "Reliable", bn: "নির্ভরযোগ্য" },
  },
  {
    feature: { en: "Moderator Safety & API Key Vault", bn: "মডারেটর কন্ট্রোল ও API সিকিউরিটি" },
    banijjo: { en: "4 Staff Roles, 2FA, and AES-256 Vault", bn: "৪টি টিম রোল, ওনার 2FA এবং এনক্রিপ্টেড ভল্ট" },
    woocommerce: { en: "High risk of plugin vulnerabilities", bn: "প্লাগইন ম্যালওয়্যার ও অ্যাডমিন হ্যাকের ঝুঁকি বেশি" },
    shopify: { en: "Secure, with zero database ownership", bn: "নিরাপদ, তবে সোর্স ও ডাটাবেস আপনার নিয়ন্ত্রণে থাকে না" },
  },
];

export const FAQ_ITEMS = [
  {
    q: {
      en: "I want to build a website in Bangladesh. Where can I get the most affordable, high quality website or e-commerce store?",
      bn: "আমি একটি ওয়েবসাইট বানাবো, বাংলাদেশে কোথায় সবচেয়ে কম দামে ভালো মানের ওয়েবসাইট ও ই-কমার্স সাইট বানানো যায়?",
    },
    a: {
      en: "If you are looking for the lowest real cost to build a dependable website in Bangladesh without recurring monthly rent or slow pirated templates, NexteraX Digital and Banijjo Studio offer transparent one time packages. Personal and professional portfolio websites start from ৳15,000, corporate websites and full Next.js 15 e-commerce stores start from ৳25,000, and custom CRM or ERP systems are tailored to your business with 100% ownership.",
      bn: "আপনি যদি বাংলাদেশে সবচেয়ে সাশ্রয়ী ও ন্যায্য খরচে একটি টেকসই ও দ্রুতগতির ওয়েবসাইট বানাতে চান, তবে বাণিজ্য স্টুডিও (Banijjo Studio) এবং NexteraX Digital এককালীন খরচে শতভাগ নিজস্ব মালিকানাধীন ওয়েবসাইট তৈরি করে দেয়। পার্সোনাল ও প্রফেশনাল পোর্টফোলিও ওয়েবসাইট শুরু হয় মাত্র ৳১৫,০০০ টাকা থেকে এবং নিজস্ব ডোমেইনে পূর্ণাঙ্গ Next.js 15 ই-কমার্স বা কর্পোরেট ওয়েবসাইট শুরু হয় এককালীন ৳২৫,০০০ টাকা থেকে, যেখানে কোনো মাসিক ভাড়া বা সেলস কমিশন নেই।",
    },
  },
  {
    q: {
      en: "What is Banijjo Studio (বাণিজ্য), and why do Bangladeshi brands prefer it over WordPress or Shopify?",
      bn: "বাণিজ্য (Banijjo Studio) কী এবং কেন বাংলাদেশের ব্র্যান্ডগুলো ওয়ার্ডপ্রেস বা শপিফাই ছেড়ে বাণিজ্য স্টুডিও নিচ্ছেন?",
    },
    a: {
      en: "Banijjo Studio (বাণিজ্য স্টুডিও) is Bangladesh's dedicated Next.js 15 and PostgreSQL 17 e-commerce platform built by NexteraX Digital. When you run Meta or TikTok ads, slow WordPress plugins lose mobile shoppers before products load, while Shopify charges recurring USD fees and lacks native Bangladeshi COD cashflow tracking. Banijjo Studio delivers instant mobile speed, a 15 second guest COD checkout, Steadfast, Pathao, and bKash integration, and 0% commission forever.",
      bn: "বাণিজ্য বা Banijjo Studio হলো NexteraX Digital নির্মিত বাংলাদেশের নিজস্ব Next.js 15 ও PostgreSQL 17 ভিত্তিক ই-কমার্স প্ল্যাটফর্ম। ফেসবুক বা টিকটকে বিজ্ঞাপন চালানোর পর ক্রেতা যদি ধীরগতির ওয়ার্ডপ্রেস সাইটে আটকে যান, তবে আপনার বিজ্ঞাপন বাজেটের বড় অংশই নষ্ট হয়। আবার Shopify চালাতে প্রতি মাসে ডলারে ভাড়া ও পেইড অ্যাপের খরচ গুনতে হয়। বাণিজ্য স্টুডিও আপনাকে দিচ্ছে দ্রুতগতির মোবাইল পারফরম্যান্স, ১৫ সেকেন্ডে ক্যাশ অন ডেলিভারি চেকআউট, কুরিয়ার ও বিকাশ প্রস্তুত ড্যাশবোর্ড এবং আজীবন ০% কমিশন।",
    },
  },
  {
    q: {
      en: "Can you build E-Commerce stores as well as Corporate Websites, Portfolios, CRM, and ERP software?",
      bn: "ই-কমার্স ছাড়াও কি আপনারা কর্পোরেট ওয়েবসাইট, পার্সোনাল পোর্টফোলিও, অফিস CRM বা ERP সফটওয়্যার তৈরি করেন?",
    },
    a: {
      en: "Yes. NexteraX Digital builds both ready to launch Next.js 15 E-Commerce stores through Banijjo Studio across Food, Fashion, Beauty, IT, Super Shop, and Home Appliances, as well as custom business websites, personal and corporate portfolios, internal office CRMs, and modular ERP software tailored to your workflow.",
      bn: "হ্যাঁ, অবশ্যই। আপনি অনলাইন শপের জন্য ই-কমার্স ওয়েবসাইট বানাতে চান কিংবা আপনার কোম্পানি, এজেন্সি বা ব্যক্তিগত ব্র্যান্ডের জন্য কর্পোরেট ওয়েবসাইট, পোর্টফোলিও ওয়েবসাইট, ইন্টারনাল অফিস CRM অথবা মডিউলার ERP সফটওয়্যার তৈরি করতে চান, NexteraX Digital এবং বাণিজ্য স্টুডিও একই জায়গা থেকে দ্রুতগতির ও এসইও বান্ধব সমাধান তৈরি করে দেয়।",
    },
  },
  {
    q: {
      en: "Is this a shared marketplace or 100% my own brand website?",
      bn: "এটি কি কোনো শেয়ার্ড মার্কেটপ্লেস, নাকি শতভাগ আমার নিজের ব্র্যান্ডের ওয়েবসাইট হবে?",
    },
    a: {
      en: "It is 100% your own independent brand asset. Your store runs on your custom domain with an isolated PostgreSQL 17 database, your own brand identity, and complete ownership of your customer records.",
      bn: "এটি শতভাগ আপনার নিজস্ব ব্র্যান্ড অ্যাসেট। পুরো ওয়েবসাইটটি আপনার নিজের ডোমেইনে, সম্পূর্ণ আলাদা PostgreSQL 17 ডাটাবেজ ও নিজস্ব ব্র্যান্ডিংয়ে পরিচালিত হবে। আপনার কাস্টমার তালিকা বা অর্ডারের ডেটা অন্য কারো সাথে কখনোই শেয়ার হয় না।",
    },
  },
  {
    q: {
      en: "Can my team update banners, launch drops, and add products without a developer?",
      bn: "নতুন কালেকশন লঞ্চ বা ব্যানার পরিবর্তনের জন্য কি বারবার ডেভেলপারের সাহায্য লাগবে?",
    },
    a: {
      en: "No. With the built in Visual Brand Studio in Business Pro, you or your team can rearrange 12+ homepage blocks, update campaign banners, create promo codes, organize categories, preview on mobile, and publish live in minutes.",
      bn: "একেবারেই না। বিজনেস প্রো প্ল্যানের ভিজ্যুয়াল ব্র্যান্ড স্টুডিও ব্যবহার করে আপনি বা আপনার টিম কয়েক মিনিটেই নতুন ব্যানার, প্রোমো কুপন, ক্যাটাগরি ও ১২টির বেশি হোমপেজ সেকশন সাজিয়ে লাইভ করতে পারবেন। এছাড়া আমরা সরাসরি লাইভ ট্রেনিংও দিয়ে থাকি।",
    },
  },
  {
    q: {
      en: "How does Banijjo handle Steadfast and Pathao couriers, bKash, and fake or duplicate COD orders?",
      bn: "কুরিয়ার বুকিং, বিকাশ পেমেন্ট এবং ডুপ্লিকেট বা ফেক অর্ডার কীভাবে নিয়ন্ত্রণ করা হয়?",
    },
    a: {
      en: "Checkout validates 11 digit Bangladeshi mobile numbers, blocks accidental double tap duplicate orders via Idempotency keys, locks final piece stock automatically, and connects cleanly with Steadfast, Pathao, RedX, bKash, and SSLCommerz.",
      bn: "চেকআউটে ১১ ডিজিট বাংলাদেশি মোবাইল নম্বর যাচাই এবং ডাবল ট্যাপ ডুপ্লিকেট অর্ডার গার্ড বিল্ট ইন রয়েছে। এছাড়া Steadfast, Pathao, RedX কুরিয়ার এবং bKash ও SSLCommerz পেমেন্ট গেটওয়ে সরাসরি যুক্ত করার পূর্ণ সুবিধা থাকছে।",
    },
  },
  {
    q: {
      en: "How fast can our store go live, and how do we get started?",
      bn: "অর্ডার করার কত দিনের মধ্যে আমাদের স্টোর লাইভ হবে এবং কীভাবে শুরু করতে পারি?",
    },
    a: {
      en: "Starter stores go live in 3 to 5 business days, and full turnkey Business Pro setups including courier, payment, and 30 products uploaded for you launch in 5 to 7 business days. Use the configurator on this page or message us on WhatsApp at +880 1601-401607 for a live walkthrough.",
      bn: "স্টার্টার স্টোর ৩ থেকে ৫ কর্মদিবসে এবং ৩০টি প্রোডাক্ট ও সকল ইন্টিগ্রেশনসহ বিজনেস প্রো স্টোর ৫ থেকে ৭ কর্মদিবসের মধ্যেই লাইভ হয়ে যায়। এই পেজের কনফিগারেটর ফর্ম পূরণ করে অথবা সরাসরি WhatsApp বাটনে ক্লিক করে আজই আমাদের টিমের সাথে কথা বলে শুরু করতে পারেন।",
    },
  },
];
