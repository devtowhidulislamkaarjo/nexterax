"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Cpu,
  Home,
  MessageCircle,
  Phone,
  ShieldCheck,
  Shirt,
  ShoppingCart,
  Sparkles,
  Sprout,
  Zap,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  PRICING_TIERS,
  WHATSAPP_NUMBER,
  type Lang,
} from "@/data/banijjo-data";
import type { PresetCode } from "@/data/live-store-presets";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { ScrollReveal } from "@/components/ScrollReveal";

const TCO_COMPARISON_ROWS = [
  {
    criterion: {
      bn: "প্রাথমিক সেটআপ খরচ",
      en: "Initial setup investment",
    },
    banijjo: {
      bn: "৳২৫,০০০ – ৳৪৫,০০০ (এককালীন)",
      en: "৳25,000 – ৳45,000 (one-time)",
    },
    wordpress: {
      bn: "৳১৫,০০০ – ৳৪০,০০০ + পেইড প্লাগইন",
      en: "৳15,000 – ৳40,000 + paid plugins",
    },
    fcommerceSaas: {
      bn: "৳০ – ৳৫,০০০ সেটআপ + মাসিক ভাড়া",
      en: "৳0 – ৳5,000 setup + monthly rent",
    },
    shopify: {
      bn: "থিম ও সেটআপ + ডলারে কার্ড পেমেন্ট",
      en: "Theme setup + USD card billing",
    },
  },
  {
    criterion: {
      bn: "মাসিক প্ল্যাটফর্ম ভাড়া ও সেলস কমিশন",
      en: "Monthly platform rent & sales fee",
    },
    banijjo: {
      bn: "৳০ মাসিক ভাড়া · ০% সেলস কমিশন আজীবন",
      en: "৳0 platform rent · 0% commission forever",
    },
    wordpress: {
      bn: "প্লাগইন রিনিউ ও ডেভেলপার মেইনটেন্যান্স বিল",
      en: "Annual plugin renewals + developer fix bills",
    },
    fcommerceSaas: {
      bn: "প্রতি মাসে ৳১,০০০–৳৩,৫০০ + অর্ডার লিমিট চার্জ",
      en: "৳1,000–৳3,500/mo + order tier upgrades",
    },
    shopify: {
      bn: "$29–$99/মাস + পেইড COD অ্যাপ + ২% গেটওয়ে ফি",
      en: "$29–$99/mo + paid COD apps + 2% tx fee",
    },
  },
  {
    criterion: {
      bn: "৩ বছরের মোট আনুমানিক খরচ (3-Year TCO)",
      en: "Estimated 3-year total cost (TCO)",
    },
    banijjo: {
      bn: "সবচেয়ে সাশ্রয়ী — শুধুমাত্র ডোমেইন ও সার্ভার রিনিউ",
      en: "Lowest — standard domain & server renewal only",
    },
    wordpress: {
      bn: "৳৭৫,০০০ – ৳১,২০,০০০+ (স্লো সাইট ফিক্স ও অ্যাড লসসহ)",
      en: "৳75,000 – ৳1,20,000+ (fixes + wasted ad clicks)",
    },
    fcommerceSaas: {
      bn: "৳৫৫,০০০ – ৳১,৩০,০০০+ (ভাড়া বন্ধ করলে স্টোর বন্ধ)",
      en: "৳55,000 – ৳1,30,000+ (stop paying, store shuts down)",
    },
    shopify: {
      bn: "৳১,৬০,০০০ – ৳৩,৫০,০০০+ (ডলার এনডোর্সমেন্টসহ)",
      en: "৳1,60,000 – ৳3,50,000+ (in recurring USD)",
    },
  },
  {
    criterion: {
      bn: "মোবাইল পেজ ওপেন স্পিড (Ad ROAS)",
      en: "Mobile load speed (Meta/TikTok ROAS)",
    },
    banijjo: {
      bn: "Next.js 15 (< ০.৮ সেকেন্ডে ইনস্ট্যান্ট ওপেন)",
      en: "Next.js 15 (< 0.8s instant load)",
    },
    wordpress: {
      bn: "৪–৮ সেকেন্ড PHP লোডিং (ক্রেতা ফিরে যায়)",
      en: "4–8s heavy PHP/Elementor delay",
    },
    fcommerceSaas: {
      bn: "শেয়ার্ড সার্ভার — পিক আওয়ারে ধীরগতি",
      en: "Shared multi-tenant server throttling",
    },
    shopify: {
      bn: "দ্রুত, তবে থার্ড-পার্টি COD অ্যাপে ধীর হয়",
      en: "Fast core, slowed by external COD widgets",
    },
  },
  {
    criterion: {
      bn: "১৫-সেকেন্ড বাংলাদেশি COD ও কুরিয়ার হিসাব",
      en: "15-sec BD COD & courier cashflow ledger",
    },
    banijjo: {
      bn: "বিল্ট-ইন ১১-ডিজিট নম্বর যাচাই, Steadfast/Pathao ও Paid/Pending হিসাব",
      en: "Native 11-digit guard, Steadfast/Pathao & Paid vs Pending COD",
    },
    wordpress: {
      bn: "আলাদা প্লাগইন জোড়াতালি; বকেয়া COD হিসাব মেলে না",
      en: "Patchwork plugins; mixes uncollected COD with cash",
    },
    fcommerceSaas: {
      bn: "বেসিক কুরিয়ার আছে, তবে কাস্টমাইজেশন সীমিত",
      en: "Basic courier sync, rigid checkout layout",
    },
    shopify: {
      bn: "দেশীয় COD ক্যাশ রিকনসিলিয়েশন বিল্ট-ইন নেই",
      en: "Built for cards, blind to Bangladeshi COD cycles",
    },
  },
  {
    criterion: {
      bn: "ডোমেইন ও ডাটাবেজের মালিকানা",
      en: "Domain & customer database ownership",
    },
    banijjo: {
      bn: "১০০% আপনার নিজস্ব ডোমেইন ও পৃথক PostgreSQL 17 ডাটাবেজ",
      en: "100% owned domain & isolated PostgreSQL 17 DB",
    },
    wordpress: {
      bn: "নিজস্ব হোস্টিং, কিন্তু প্লাগইন ম্যালওয়্যারের ঝুঁকি",
      en: "Self-hosted, high plugin vulnerability surface",
    },
    fcommerceSaas: {
      bn: "ভেন্ডরের শেয়ার্ড ডাটাবেজে লকড থাকে",
      en: "Locked inside vendor's shared SaaS database",
    },
    shopify: {
      bn: "সোর্স কোড বা ডাটাবেজ মালিকানা নেই",
      en: "Proprietary SaaS — zero backend ownership",
    },
  },
];

const INDUSTRY_DEMOS: {
  code: PresetCode;
  icon: React.ElementType;
  bn: string;
  en: string;
  descBn: string;
  descEn: string;
}[] = [
  {
    code: "food",
    icon: Sprout,
    bn: "অর্গানিক ফুড ও গ্রোসারি স্টোর",
    en: "Organic Food & Grocery Store",
    descBn: "মধু, খেজুর, ঘি ও ওজন ভ্যারিয়েন্ট প্যাক",
    descEn: "Honey, dates, ghee & weight pack variants",
  },
  {
    code: "fashion",
    icon: Shirt,
    bn: "ফ্যাশন, পাঞ্জাবি ও বুটিক লেবেল",
    en: "Fashion, Panjabi & Boutique",
    descBn: "S–XXL লাইভ সাইজ লক ও ফেস্টিভ কালেকশন",
    descEn: "Live S–XXL stock lock & seasonal lookbooks",
  },
  {
    code: "cosmetics",
    icon: Sparkles,
    bn: "স্কিনকেয়ার ও কসমেটিকস স্টুডিও",
    en: "Skincare & Cosmetics Studio",
    descBn: "সিরাম, শেড সিলেক্টর ও ডিসকাউন্ট কুপন",
    descEn: "Shade pickers, ingredient tabs & promo codes",
  },
  {
    code: "tech",
    icon: Cpu,
    bn: "আইটি, মোবাইল ও গ্যাজেট শপ",
    en: "IT, Mobile & Gadget Shop",
    descBn: "স্পেসিফিকেশন টেবিল ও অফিসিয়াল ওয়ারেন্টি",
    descEn: "Spec comparison tables & warranty badges",
  },
  {
    code: "supershop",
    icon: ShoppingCart,
    bn: "সুপার শপ ও ডেইলি মার্ট",
    en: "Super Shop & Daily Mart",
    descBn: "মাসের বাজার বান্ডেল ও দ্রুত ক্যাটাগরি ফিল্টার",
    descEn: "High-SKU grocery cart & express zones",
  },
  {
    code: "electronics",
    icon: Home,
    bn: "হোম ও কিচেন অ্যাপ্লায়েন্স",
    en: "Home & Kitchen Appliances",
    descBn: "এসপ্রেসো মেকার, ব্লেন্ডার ও সার্ভিস ওয়ারেন্টি",
    descEn: "Appliances with multi-year warranty details",
  },
];

const PRICING_FAQS = [
  {
    q: {
      bn: "বাংলাদেশে ই-কমার্স ওয়েবসাইট বানানোর খরচ কত থেকে শুরু হয়?",
      en: "What is the starting e-commerce website price in Bangladesh?",
    },
    a: {
      bn: "Banijjo Studio-তে প্রফেশনাল Next.js 15 ই-কমার্স ওয়েবসাইটের এককালীন খরচ শুরু হয় ৳২৫,০০০ (Starter Launchpad — ৩–৫ দিনে লাইভ) থেকে। যারা Steadfast/Pathao কুরিয়ার, bKash/SSLCommerz, Facebook Server CAPI এবং ৩০টি প্রোডাক্ট আপলোডসহ ফুল রেডি সেটআপ চান, তাদের জন্য Business Pro Scaler প্যাকেজ এককালীন ৳৪৫,০০০। বড় রিটেইল ও কাস্টম ERP/POS সিঙ্কের জন্য Enterprise Flagship ৳৮৫,০০০+ থেকে শুরু।",
      en: "With Banijjo Studio, a production Next.js 15 e-commerce store starts at a one-time ৳25,000 (Starter Launchpad, live in 3–5 days). Our most popular turnkey package—Business Pro Scaler at ৳45,000—includes Steadfast/Pathao/RedX courier APIs, bKash/SSLCommerz, Meta Server CAPI, and 30 products uploaded for you. Enterprise Flagship builds start at ৳85,000+.",
    },
  },
  {
    q: {
      bn: "প্রতি মাসে কি কোনো সার্ভিস চার্জ বা অর্ডারের ওপর কমিশন দিতে হবে?",
      en: "Do I pay monthly SaaS fees or per-order commissions?",
    },
    a: {
      bn: "একদমই না। Shopify বা লোকাল F-Commerce সাবস্ক্রিপশন প্ল্যাটফর্মের মতো আমাদের কোনো মাসিক ভাড়া বা পার-অর্ডার কমিশন নেই (০% কমিশন আজীবন)। শুধুমাত্র আপনার নিজস্ব ডোমেইন ও ক্লাউড হোস্টিং সার্ভারের বার্ষিক রিনিউ খরচ থাকে।",
      en: "Never. Unlike Shopify or local monthly F-commerce SaaS builders, Banijjo Studio charges 0% sales commission and zero monthly platform rent. You only renew your own domain and cloud hosting infrastructure annually.",
    },
  },
  {
    q: {
      bn: "৳১৫,০০০ টাকার সাধারণ WordPress সাইটের সাথে ৳২৫,০০০–৳৪৫,০০০ টাকার Next.js স্টোরের পার্থক্য কী?",
      en: "Why invest ৳25,000–৳45,000 in Next.js 15 instead of a cheap ৳15,000 WordPress site?",
    },
    a: {
      bn: "কম দামের WordPress/WooCommerce সাইটে ১০–১৫টি থার্ড-পার্টি প্লাগইন বসানো থাকে, ফলে মোবাইলে ওপেন হতে ৫–৮ সেকেন্ড সময় নেয়। আপনি মাসে ৳২০,০০০ ফেসবুক অ্যাড চালালে স্লো লোডিংয়ের কারণেই প্রতি মাসে কয়েক হাজার টাকার অর্ডার হারান। Next.js 15 ও PostgreSQL 17-এ তৈরি Banijjo Studio ০.৮ সেকেন্ডের নিচে ওপেন হয়, ডাবল-ট্যাপ ফেক/ডুপ্লিকেট অর্ডার আটকায় এবং ১ম মাসের বাড়তি সেল থেকেই নিজের খরচ তুলে আনে।",
      en: "Budget WordPress/WooCommerce builds rely on 10–15 heavy PHP plugins that take 5–8 seconds to load on Bangladeshi 4G—silently wasting 30–50% of your paid Meta/TikTok clicks. Banijjo Studio runs on compiled Next.js 15 and PostgreSQL 17, opening under 0.8 seconds with atomic stock locking and native 15-second COD checkout.",
    },
  },
  {
    q: {
      bn: "আমার ফেসবুক পেজে ইতিমধ্যে প্রোডাক্ট আছে — আমি কীভাবে শুরু করব?",
      en: "I currently sell from a Facebook Page — how fast can we launch?",
    },
    a: {
      bn: "সরাসরি আমাদের WhatsApp (+880 1601-401607)-এ আপনার ফেসবুক পেজের লিংক পাঠিয়ে দিন। আমরা বিনামূল্যে আপনার প্রোডাক্ট ক্যাটাগরি বিশ্লেষণ করে উপযুক্ত লাইভ ডেমো দেখাব এবং ৫–৭ কর্মদিবসের মধ্যে আপনার নিজস্ব ডোমেইনে স্টোর লাইভ করে টিমকে ১-টু-১ ট্রেনিং দিয়ে দেব।",
      en: "Send your Facebook Page link to our WhatsApp (+880 1601-401607). We will review your catalog, walk you through the best industry preset live, and launch your store on your custom domain within 5–7 business days—complete with 1-on-1 team training.",
    },
  },
];

export default function EcommercePricingBangladeshPage() {
  const [lang, setLang] = useState<Lang>("bn");
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="min-h-screen flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-[#DAD1C7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-[72px]">
          <Link href="/" className="flex items-center py-2 shrink-0">
            <img
              src="/banijjo-logo-horizontal.png"
              alt="Banijjo Studio — NexteraX Digital"
              className="h-9 sm:h-10 w-auto min-w-[144px] object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#241C21]">
            <Link href="/" className="hover:text-[#650039] transition-colors">
              {lang === "bn" ? "হোমপেজ" : "Home"}
            </Link>
            <a href="#packages" className="hover:text-[#650039] transition-colors">
              {lang === "bn" ? "প্যাকেজ ও খরচ" : "Packages"}
            </a>
            <a href="#comparison" className="hover:text-[#650039] transition-colors">
              {lang === "bn" ? "খরচের তুলনা" : "3-Year TCO"}
            </a>
            <Link
              href="/live-store/"
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "৬টি লাইভ ডেমো" : "6 Live Demos"}
            </Link>
            <Link
              href="/services/"
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "কাস্টম ওয়েব ও CRM" : "Custom Web & CRM"}
            </Link>
            <Link
              href="/about/"
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "আমাদের সম্পর্কে" : "About"}
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="inline-flex items-center rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setLang("bn")}
                className={`rounded-[6px] px-2.5 py-1 transition-colors ${
                  lang === "bn"
                    ? "bg-white text-[#650039] font-semibold"
                    : "text-[#665C62] hover:text-[#241C21]"
                }`}
              >
                বাংলা
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-[6px] px-2.5 py-1 transition-colors ${
                  lang === "en"
                    ? "bg-white text-[#650039] font-semibold"
                    : "text-[#665C62] hover:text-[#241C21]"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href={buildWhatsAppUrl(
                "Hello Banijjo Studio, I checked your Bangladesh E-Commerce Website Pricing guide and want to discuss launching my store."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#FF6633]" strokeWidth={1.75} />
              <span>{lang === "bn" ? "ফ্রি পরামর্শ নিন" : "Talk on WhatsApp"}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero + Direct Answer Block (RAG & AI Overview Ready) */}
        <section className="py-12 sm:py-20 border-b border-[#DAD1C7] bg-[#FBF6EC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="text-xs text-[#665C62] mb-5 flex items-center gap-2"
            >
              <Link href="/" className="hover:text-[#650039]">
                {lang === "bn" ? "হোম" : "Home"}
              </Link>
              <span>/</span>
              <span className="text-[#241C21] font-medium">
                {lang === "bn"
                  ? "বাংলাদেশে ই-কমার্স ওয়েবসাইট বানানোর খরচ"
                  : "E-Commerce Website Price in Bangladesh"}
              </span>
            </nav>

            <p className="text-xs font-semibold text-[#650039]">
              {lang === "bn"
                ? "স্বচ্ছ এককালীন প্রাইসিং গাইড · আপডেট নভেম্বর ২০২৬"
                : "Transparent One-Time Pricing Guide · Updated November 2026"}
            </p>

            <h1 className="brand-display mt-3 text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[#241C21]">
              {lang === "bn"
                ? "বাংলাদেশে ই-কমার্স ওয়েবসাইট বানানোর খরচ কত? (২০২৬ পূর্ণাঙ্গ গাইড)"
                : "E-Commerce Website Price in Bangladesh (2026 Transparent Guide)"}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#241C21]/90 leading-relaxed max-w-4xl bg-white border border-[#DAD1C7] rounded-[12px] p-5 sm:p-6">
              {lang === "bn" ? (
                <>
                  <strong>সংক্ষিপ্ত উত্তর:</strong> বাংলাদেশে একটি দ্রুতগতির, নিজস্ব মালিকানাধীন{" "}
                  <strong>Next.js 15 ই-কমার্স ওয়েবসাইট</strong> তৈরির এককালীন খরচ{" "}
                  <strong className="text-[#650039] tabular-nums">৳২৫,০০০</strong> (স্টার্টার লঞ্চপ্যাড, ৩–৫ দিনে লাইভ),{" "}
                  <strong className="text-[#650039] tabular-nums">৳৪৫,০০০</strong> (বিজনেস প্রো স্কেলার — Steadfast/Pathao কুরিয়ার, bKash/SSLCommerz, Facebook Server CAPI ও ৩০টি প্রোডাক্ট আপলোডসহ) এবং হাই-ভলিউম কাস্টম এন্টারপ্রাইজ সেটআপের ক্ষেত্রে{" "}
                  <strong className="text-[#650039] tabular-nums">৳৮৫,০০০+</strong>। NexteraX Digital-এর{" "}
                  <strong>Banijjo Studio</strong> প্ল্যাটফর্মে কোনো মাসিক ভাড়া বা অর্ডারের ওপর কমিশন নেই (<strong>০% কমিশন আজীবন</strong>)।
                </>
              ) : (
                <>
                  <strong>Direct Answer:</strong> In Bangladesh, building a sub-second, 100% brand-owned{" "}
                  <strong>Next.js 15 e-commerce website</strong> with NexteraX Digital&apos;s{" "}
                  <strong>Banijjo Studio</strong> costs a one-time{" "}
                  <strong className="text-[#650039] tabular-nums">৳25,000</strong> (Starter Launchpad, live in 3–5 days),{" "}
                  <strong className="text-[#650039] tabular-nums">৳45,000</strong> (Business Pro Scaler — turnkey Steadfast/Pathao courier sync, bKash/SSLCommerz, Meta Server CAPI &amp; 30 products uploaded), or{" "}
                  <strong className="text-[#650039] tabular-nums">৳85,000+</strong> for Enterprise POS/ERP scale—with{" "}
                  <strong>0% monthly sales commission forever</strong>.
                </>
              )}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#packages"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                <span>
                  {lang === "bn" ? "৩টি প্যাকেজ দেখুন" : "Compare 3 packages"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/live-store/"
                className="inline-flex items-center gap-2 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-5 py-3 text-sm font-semibold text-[#241C21] transition-colors"
              >
                <span>
                  {lang === "bn"
                    ? "অর্ডারের আগে ৬টি লাইভ স্টোর টেস্ট করুন"
                    : "Test all 6 live stores first"}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#650039]" />
              </Link>
            </div>
          </div>
        </section>

        {/* 3 Transparent Packages */}
        <section id="packages" className="py-16 sm:py-24 bg-white border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold text-[#650039]">
                {lang === "bn" ? "এককালীন ইনভেস্টমেন্ট · ০% কমিশন" : "One-Time Investment · 0% Commission"}
              </p>
              <h2 className="brand-title mt-2 text-2xl sm:text-3xl font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "আপনার ব্যবসার পরিধি অনুযায়ী স্পষ্ট প্যাকেজ বেছে নিন"
                  : "Clear, fixed-scope e-commerce packages in BDT"}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#665C62]">
                {lang === "bn"
                  ? "প্রতিটি প্ল্যানেই থাকছে নিজস্ব ডোমেইন, আলাদা PostgreSQL 17 ডাটাবেজ, ১৫-সেকেন্ড গেস্ট COD চেকআউট এবং অর্ডার ও প্রোডাক্ট ড্যাশবোর্ড।"
                  : "Every tier includes your own custom domain, an isolated PostgreSQL 17 database, 15-second guest COD checkout, and merchant order dashboard."}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {PRICING_TIERS.map((tier) => (
                <ScrollReveal
                  key={tier.id}
                  variant="fade-up"
                  className={`rounded-[14px] p-6 sm:p-8 flex flex-col justify-between border ${
                    tier.popular
                      ? "border-[#650039] bg-[#FBF6EC] shadow-soft-xl"
                      : "border-[#DAD1C7] bg-white"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-[#241C21]">
                        {tier.name[lang]}
                      </h3>
                      {tier.badge && (
                        <span className="rounded-[6px] bg-[#650039] px-2.5 py-1 text-[11px] font-semibold text-white">
                          {tier.badge[lang]}
                        </span>
                      )}
                    </div>

                    <div className="mt-4 flex items-baseline gap-2 tabular-nums">
                      <span className="text-3xl sm:text-4xl font-bold text-[#650039]">
                        {tier.price[lang]}
                      </span>
                      <span className="text-xs font-medium text-[#665C62]">
                        {lang === "bn" ? "/ এককালীন" : "/ one-time"}
                      </span>
                    </div>

                    <p className="mt-1.5 text-xs font-semibold text-[#241C21]">
                      {tier.deliveryTime[lang]}
                    </p>

                    <p className="mt-3 text-xs sm:text-sm text-[#665C62] leading-relaxed">
                      {tier.description[lang]}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#DAD1C7] pt-5 text-xs sm:text-sm text-[#241C21]">
                      {tier.features[lang].map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check
                            className="h-4 w-4 text-[#650039] shrink-0 mt-0.5"
                            strokeWidth={2}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Banijjo Studio, I want to book the *${tier.name.en} (${tier.price.en})* e-commerce website package.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-[8px] px-5 py-3 text-sm font-semibold transition-colors ${
                        tier.popular
                          ? "bg-[#650039] hover:bg-[#4D002B] text-white"
                          : "border border-[#241C21] bg-white hover:bg-[#241C21] hover:text-white text-[#241C21]"
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                      <span>
                        {lang === "bn"
                          ? `${tier.name.bn} নিয়ে কথা বলুন`
                          : `Select ${tier.name.en}`}
                      </span>
                    </a>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Way Comparison Table (Next.js Banijjo vs WordPress vs F-Commerce SaaS vs Shopify) */}
        <section id="comparison" className="py-16 sm:py-24 bg-[#FBF6EC] border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-semibold text-[#650039]">
                {lang === "bn"
                  ? "Shopify Alternative & WordPress Comparison BD"
                  : "Shopify Alternative & WordPress TCO Comparison"}
              </p>
              <h2 className="brand-title mt-2 text-2xl sm:text-3xl font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "WordPress, মাসিক F-Commerce SaaS ও Shopify-এর সাথে ৩ বছরের আসল খরচের তুলনা"
                  : "3-Year cost & speed comparison: Banijjo Studio vs. WordPress, F-Commerce SaaS & Shopify"}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#665C62]">
                {lang === "bn"
                  ? "শুধু প্রথম দিনের দাম নয়—অ্যাডের কনভার্সন লস, মাসিক ভাড়া এবং সাইট মেইনটেন্যান্স মিলিয়ে কোথায় আপনার ব্র্যান্ড সবচেয়ে লাভজনক থাকবে দেখুন।"
                  : "Look beyond day-one quotes: compare 3-year total ownership cost, mobile ad speed, and Bangladeshi COD cashflow control."}
              </p>
            </div>

            <div className="overflow-x-auto rounded-[12px] border border-[#DAD1C7] bg-white">
              <table className="w-full min-w-[780px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#DAD1C7] bg-[#241C21] text-white">
                    <th className="py-4 px-4 sm:px-5 font-semibold w-[22%]">
                      {lang === "bn" ? "তুলনার বিষয়" : "Comparison Factor"}
                    </th>
                    <th className="py-4 px-4 sm:px-5 font-semibold bg-[#650039] w-[26%]">
                      Banijjo Studio (Next.js 15)
                    </th>
                    <th className="py-4 px-4 sm:px-5 font-semibold w-[18%]">
                      WordPress / WooCommerce
                    </th>
                    <th className="py-4 px-4 sm:px-5 font-semibold w-[17%]">
                      {lang === "bn" ? "মাসিক F-Commerce SaaS" : "Monthly BD SaaS"}
                    </th>
                    <th className="py-4 px-4 sm:px-5 font-semibold w-[17%]">
                      Shopify (USD)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DAD1C7] tabular-nums">
                  {TCO_COMPARISON_ROWS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#FBF6EC]/60 transition-colors">
                      <td className="py-4 px-4 sm:px-5 font-semibold text-[#241C21]">
                        {row.criterion[lang]}
                      </td>
                      <td className="py-4 px-4 sm:px-5 font-semibold text-[#650039] bg-[#FBF6EC]/70">
                        {row.banijjo[lang]}
                      </td>
                      <td className="py-4 px-4 sm:px-5 text-[#665C62]">
                        {row.wordpress[lang]}
                      </td>
                      <td className="py-4 px-4 sm:px-5 text-[#665C62]">
                        {row.fcommerceSaas[lang]}
                      </td>
                      <td className="py-4 px-4 sm:px-5 text-[#665C62]">
                        {row.shopify[lang]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Key Value Callouts */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-[10px] border border-[#DAD1C7] bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#241C21]">
                  <Zap className="h-4 w-4 text-[#650039]" />
                  <span>
                    {lang === "bn"
                      ? "অ্যাড বাজেট সাশ্রয় (Server CAPI + ০.৮s)"
                      : "Higher Meta & TikTok ROAS"}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#665C62] leading-relaxed">
                  {lang === "bn"
                    ? "অ্যাডে ক্লিক করার ০.৮ সেকেন্ডের মধ্যে প্রোডাক্ট পেজ ওপেন হওয়ায় বাউন্স রেট কমে এবং iOS/Browser ব্লকার এড়িয়ে Facebook Server CAPI নির্ভুল পার্চেজ ডেটা পাঠায়।"
                    : "Sub-second page opens stop ad click drop-off, while built-in Meta Server CAPI feeds accurate conversion events back to your ad account."}
                </p>
              </div>

              <div className="rounded-[10px] border border-[#DAD1C7] bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#241C21]">
                  <ShieldCheck className="h-4 w-4 text-[#650039]" />
                  <span>
                    {lang === "bn"
                      ? "ডুপ্লিকেট অর্ডার ও ওভারসেল গার্ড"
                      : "Zero Oversells & Duplicate Guard"}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#665C62] leading-relaxed">
                  {lang === "bn"
                    ? "দুর্বল মোবাইল নেটওয়ার্কে ক্রেতা বারবার বাটনে ট্যাপ করলেও ডাবল অর্ডার তৈরি হয় না এবং ঈদের ফ্ল্যাশ সেলে শেষ পিস বিক্রি হওয়ামাত্র অটো-লক হয়ে যায়।"
                    : "PostgreSQL 17 atomic stock locking and idempotency keys block accidental double-tap COD orders on unstable 4G connections."}
                </p>
              </div>

              <div className="rounded-[10px] border border-[#DAD1C7] bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#241C21]">
                  <ShoppingCart className="h-4 w-4 text-[#650039]" />
                  <span>
                    {lang === "bn"
                      ? "Steadfast, Pathao, RedX ও bKash রেডি"
                      : "Native BD Couriers & Gateways"}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#665C62] leading-relaxed">
                  {lang === "bn"
                    ? "ওয়ান-ক্লিক কুরিয়ার পার্সেল বুকিং, bKash/Nagad/SSLCommerz পেমেন্ট এবং কুরিয়ারে আটকে থাকা বকেয়া COD বনাম হাতে পাওয়া Paid ক্যাশের আলাদা হিসাব।"
                    : "Dispatch parcels directly to Steadfast, Pathao, or RedX and track Paid Cash separately from Pending Courier COD."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6 Live Industry Storefront Demos */}
        <section className="py-16 sm:py-24 bg-white border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold text-[#650039]">
                  {lang === "bn" ? "৬টি রেডি ইন্ডাস্ট্রি স্টোরফ্রন্ট" : "6 Live Storefront Simulations"}
                </p>
                <h2 className="brand-title mt-2 text-2xl sm:text-3xl font-semibold text-[#241C21]">
                  {lang === "bn"
                    ? "সিদ্ধান্ত নেওয়ার আগে আপনার ব্যবসার ক্যাটাগরির লাইভ দোকান চালিয়ে দেখুন"
                    : "Test a live store in your exact product category before ordering"}
                </h2>
              </div>
              <Link
                href="/live-store/"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#650039] hover:underline shrink-0"
              >
                <span>{lang === "bn" ? "সকল ৬টি ডেমো ডিরেক্টরি" : "Open all 6 demos"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {INDUSTRY_DEMOS.map((demo) => {
                const Icon = demo.icon;
                return (
                  <Link
                    key={demo.code}
                    href={`/live-store/${demo.code}/`}
                    className="group rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC]/60 hover:bg-white hover:border-[#650039] p-5 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-white border border-[#DAD1C7] text-[#650039] group-hover:bg-[#650039] group-hover:text-white transition-colors shrink-0">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-[#241C21] group-hover:text-[#650039] transition-colors">
                          {lang === "bn" ? demo.bn : demo.en}
                        </h3>
                        <p className="mt-1 text-xs text-[#665C62]">
                          {lang === "bn" ? demo.descBn : demo.descEn}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs font-semibold text-[#650039] pt-2 border-t border-[#DAD1C7]/70">
                      <span>
                        {lang === "bn"
                          ? "লাইভ স্টোর ও মোবাইল ভিউ দেখুন"
                          : "Launch live store & mobile view"}
                      </span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Pricing FAQ */}
        <section className="py-16 sm:py-24 bg-[#FBF6EC] border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="brand-title text-2xl sm:text-3xl font-semibold text-[#241C21] mb-8">
              {lang === "bn"
                ? "ই-কমার্স ওয়েবসাইটের খরচ নিয়ে সচরাচর জিজ্ঞাসিত প্রশ্ন"
                : "Frequently asked questions about Bangladesh e-commerce pricing"}
            </h2>

            <div className="space-y-3">
              {PRICING_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-[10px] border border-[#DAD1C7] bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-semibold text-[#241C21]"
                    >
                      <span>{item.q[lang]}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#650039] shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-[#665C62] leading-relaxed border-t border-[#DAD1C7]/60 pt-3">
                        {item.a[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Cross-link to Custom CRM / Portfolio Services */}
            <div className="mt-10 rounded-[12px] border border-[#DAD1C7] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#241C21]">
                  {lang === "bn"
                    ? "ই-কমার্স ছাড়াও কর্পোরেট পোর্টফোলিও বা অফিস CRM সফটওয়্যার প্রয়োজন?"
                    : "Need a corporate portfolio website or internal office CRM/ERP instead?"}
                </p>
                <p className="mt-1 text-xs text-[#665C62]">
                  {lang === "bn"
                    ? "আমাদের ডেডিকেটেড পোর্টফোলিও ওয়েব এবং কাস্টম CRM/ERP ইঞ্জিনিয়ারিং সার্ভিসগুলো দেখুন।"
                    : "Explore our dedicated corporate/personal portfolio and custom CRM/ERP software pages."}
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Link
                  href="/services/portfolio-website/"
                  className="rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] px-4 py-2 text-xs font-semibold text-[#241C21]"
                >
                  {lang === "bn" ? "পোর্টফোলিও ওয়েবসাইট →" : "Portfolio Websites →"}
                </Link>
                <Link
                  href="/services/crm-erp-software/"
                  className="rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] px-4 py-2 text-xs font-semibold text-[#241C21]"
                >
                  {lang === "bn" ? "কাস্টম CRM ও ERP →" : "Custom CRM & ERP →"}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Burgundy CTA */}
        <section className="py-16 bg-[#FBF6EC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="surface-dark rounded-[16px] bg-[#650039] text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <BrandThreeDots size={7} color="#FF6633" />
                <h2 className="text-xl sm:text-2xl font-semibold text-white pt-1">
                  {lang === "bn"
                    ? "আপনার প্রোডাক্ট অনুযায়ী সঠিক প্যাকেজ ও লাইভ অ্যাডমিন প্যানেল দেখতে চান?"
                    : "Want a live 1-on-1 store & admin walkthrough tailored to your products?"}
                </h2>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {lang === "bn"
                    ? "WhatsApp-এ মেসেজ দিন বা সরাসরি কল করুন — ৩ থেকে ৭ কর্মদিবসে আপনার নিজস্ব ব্র্যান্ড স্টোর লাইভ করুন।"
                    : "Message us on WhatsApp or call directly to launch your own flagship store in 3–7 business days."}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0 tabular-nums">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Banijjo Studio, please share a live walkthrough and exact quote for my e-commerce store."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-white hover:bg-[#FBF6EC] px-5 py-3 text-sm font-semibold text-[#650039] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                  <span>WhatsApp: {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-white/30 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-medium text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#FF6633]" strokeWidth={1.75} />
                  <span>{lang === "bn" ? "কল করুন" : "Call Directly"}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#DAD1C7] bg-white py-10 text-xs text-[#665C62]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-[#241C21]">
              Banijjo Studio — A NexteraX Digital Product · Dhaka, Bangladesh
            </p>
            <p className="mt-1">
              WhatsApp: {PHONE_DISPLAY} · {EMAIL_ADDRESS} ·{" "}
              <span>
                Last updated: <time dateTime="2026-11-30">November 30, 2026</time>
              </span>
            </p>
          </div>
          <nav className="flex flex-wrap items-center gap-4">
            <Link href="/" className="hover:text-[#650039]">
              Home
            </Link>
            <Link href="/live-store/" className="hover:text-[#650039]">
              Live Stores
            </Link>
            <Link href="/services/" className="hover:text-[#650039]">
              Services
            </Link>
            <Link href="/services/crm-erp-software/" className="hover:text-[#650039]">
              CRM &amp; ERP
            </Link>
            <Link href="/services/portfolio-website/" className="hover:text-[#650039]">
              Portfolios
            </Link>
            <Link href="/about/" className="hover:text-[#650039]">
              About
            </Link>
            <Link href="/privacy/" className="hover:text-[#650039]">
              Privacy
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
