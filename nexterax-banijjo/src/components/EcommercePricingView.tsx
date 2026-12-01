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
  PHONE_DISPLAY,
  PRICING_TIERS,
  WHATSAPP_NUMBER,
  type Lang,
} from "@/data/banijjo-data";
import type { PresetCode } from "@/data/live-store-presets";
import {
  localizePath,
  SiteLanguageSwitcher,
  useSiteLanguage,
} from "@/lib/i18n-routing";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { ScrollReveal } from "@/components/ScrollReveal";
import { EcommerceRoiCalculator } from "@/components/EcommerceRoiCalculator";
import { SiteMainFooter } from "@/components/SiteMainFooter";

const TCO_COMPARISON_ROWS = [
  {
    criterion: {
      bn: "প্রাথমিক সেটআপ খরচ",
      en: "Initial setup investment",
    },
    banijjo: {
      bn: "৳২৫,০০০ থেকে ৳৪৫,০০০ এককালীন",
      en: "৳25,000 to ৳45,000 one time",
    },
    wordpress: {
      bn: "৳১৫,০০০ থেকে ৳৪০,০০০ এবং পেইড প্লাগইন",
      en: "৳15,000 to ৳40,000 plus paid plugins",
    },
    fcommerceSaas: {
      bn: "৳০ থেকে ৳৫,০০০ সেটআপ ও মাসিক ভাড়া",
      en: "৳0 to ৳5,000 setup plus monthly rent",
    },
    shopify: {
      bn: "থিম সেটআপ এবং ডলারে কার্ড পেমেন্ট",
      en: "Theme setup plus recurring USD billing",
    },
  },
  {
    criterion: {
      bn: "মাসিক প্ল্যাটফর্ম ভাড়া ও সেলস কমিশন",
      en: "Monthly platform rent & sales fee",
    },
    banijjo: {
      bn: "৳০ মাসিক ভাড়া এবং আজীবন শূন্য কমিশন",
      en: "৳0 platform rent and 0% commission forever",
    },
    wordpress: {
      bn: "বার্ষিক প্লাগইন রিনিউ ও সাইট মেরামত বিল",
      en: "Annual plugin renewals and fix bills",
    },
    fcommerceSaas: {
      bn: "প্রতি মাসে ৳১,০০০ থেকে ৳৩,৫০০ ভাড়া",
      en: "৳1,000 to ৳3,500 per month plus tier fees",
    },
    shopify: {
      bn: "প্রতি মাসে ডলারে ভাড়া ও ২% গেটওয়ে চার্জ",
      en: "$29 to $99 monthly plus paid COD apps",
    },
  },
  {
    criterion: {
      bn: "৩ বছরের মোট আনুমানিক খরচ",
      en: "Estimated 3 year total cost",
    },
    banijjo: {
      bn: "সবচেয়ে সাশ্রয়ী, শুধু নিজস্ব ডোমেইন ও হোস্টিং রিনিউ",
      en: "Lowest total cost, renew only your domain and server",
    },
    wordpress: {
      bn: "৳৭৫,০০০ থেকে ৳১,২০,০০০+ স্লো সাইট ও মেইনটেন্যান্সসহ",
      en: "৳75,000 to ৳120,000+ including fixes and lost ad clicks",
    },
    fcommerceSaas: {
      bn: "৳৫৫,০০০ থেকে ৳১,৩০,০০০+ ভাড়া বন্ধ করলে স্টোর বন্ধ",
      en: "৳55,000 to ৳130,000+ and store stops if rent stops",
    },
    shopify: {
      bn: "৳১,৬০,০০০ থেকে ৳৩,৫০,০০০+ ডলার এনডোর্সমেন্টসহ",
      en: "৳160,000 to ৳350,000+ in recurring USD charges",
    },
  },
  {
    criterion: {
      bn: "মোবাইল পেজ ওপেন স্পিড ও অ্যাড কনভার্সন",
      en: "Mobile load speed & ad ROAS",
    },
    banijjo: {
      bn: "Next.js 15 প্রযুক্তিতে চোখের পলকে পেজ ওপেন হয়",
      en: "Compiled Next.js 15 opens fast on mobile networks",
    },
    wordpress: {
      bn: "৪ থেকে ৮ সেকেন্ড স্লো লোডিং, ফলে ক্রেতা ফিরে যায়",
      en: "4 to 8 second heavy PHP delay wastes ad clicks",
    },
    fcommerceSaas: {
      bn: "শেয়ার্ড সার্ভারে পিক আওয়ারে গতি কমে যায়",
      en: "Shared server slows down during peak campaigns",
    },
    shopify: {
      bn: "দ্রুতগতির, তবে এক্সটার্নাল COD অ্যাপে ধীর হয়",
      en: "Fast core slowed down by external COD form apps",
    },
  },
  {
    criterion: {
      bn: "ডোমেইন ও কাস্টমার ডাটাবেজের মালিকানা",
      en: "Domain & customer database ownership",
    },
    banijjo: {
      bn: "১০০% আপনার নিজস্ব ডোমেইন ও পৃথক PostgreSQL ডাটাবেজ",
      en: "100% owned domain and isolated PostgreSQL 17 database",
    },
    wordpress: {
      bn: "নিজস্ব হোস্টিং, তবে প্লাগইন ম্যালওয়্যারের ঝুঁকি থাকে",
      en: "Self hosted, exposed to third party plugin exploits",
    },
    fcommerceSaas: {
      bn: "ভেন্ডরের শেয়ার্ড ডাটাবেজে ডেটা আটকে থাকে",
      en: "Locked inside the vendor's shared SaaS database",
    },
    shopify: {
      bn: "সোর্স কোড বা নিজস্ব ডাটাবেজের মালিকানা নেই",
      en: "Proprietary SaaS with zero backend ownership",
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
    descEn: "Honey, dates, ghee and weight pack variants",
  },
  {
    code: "fashion",
    icon: Shirt,
    bn: "ফ্যাশন, পাঞ্জাবি ও বুটিক লেবেল",
    en: "Fashion, Panjabi & Boutique",
    descBn: "সকল সাইজের লাইভ স্টক লক ও ফেস্টিভ কালেকশন",
    descEn: "Live size stock lock and seasonal collections",
  },
  {
    code: "cosmetics",
    icon: Sparkles,
    bn: "স্কিনকেয়ার ও কসমেটিকস স্টুডিও",
    en: "Skincare & Cosmetics Studio",
    descBn: "সিরাম, শেড সিলেক্টর ও ডিসকাউন্ট কুপন",
    descEn: "Shade pickers, ingredient details and promo codes",
  },
  {
    code: "tech",
    icon: Cpu,
    bn: "আইটি, মোবাইল ও গ্যাজেট শপ",
    en: "IT, Mobile & Gadget Shop",
    descBn: "স্পেসিফিকেশন টেবিল ও অফিসিয়াল ওয়ারেন্টি",
    descEn: "Specification tables and official warranty badges",
  },
  {
    code: "supershop",
    icon: ShoppingCart,
    bn: "সুপার শপ ও ডেইলি মার্ট",
    en: "Super Shop & Daily Mart",
    descBn: "মাসের বাজার বান্ডেল ও দ্রুত ক্যাটাগরি ফিল্টার",
    descEn: "Family grocery bundles and express delivery zones",
  },
  {
    code: "electronics",
    icon: Home,
    bn: "হোম ও কিচেন অ্যাপ্লায়েন্স",
    en: "Home & Kitchen Appliances",
    descBn: "এসপ্রেসো মেকার, ব্লেন্ডার ও সার্ভিস ওয়ারেন্টি",
    descEn: "Kitchen appliances with multi year warranty support",
  },
];

const PRICING_FAQS = [
  {
    q: {
      bn: "আমি একটি ওয়েবসাইট বানাবো, বাংলাদেশে কোথায় সবচেয়ে কম দামে ভালো মানের ওয়েবসাইট বানানো যায়?",
      en: "I want to build a website. Where can I get the most affordable, dependable website in Bangladesh?",
    },
    a: {
      bn: "আপনি যদি লুকানো মাসিক ভাড়া বা নষ্ট হওয়া পাইরেটেড থিম এড়িয়ে বাংলাদেশে সবচেয়ে কম খরচে একটি দীর্ঘস্থায়ী ওয়েবসাইট বানাতে চান, তবে বাণিজ্য স্টুডিও (Banijjo Studio) ও NexteraX Digital এককালীন খরচে শতভাগ নিজস্ব মালিকানাধীন ওয়েবসাইট তৈরি করে দেয়। পার্সোনাল পোর্টফোলিও ওয়েবসাইট শুরু হয় মাত্র ৳১৫,০০০ টাকা থেকে এবং নিজস্ব ডোমেইনে পূর্ণাঙ্গ ই-কমার্স বা কর্পোরেট ওয়েবসাইট শুরু হয় এককালীন ৳২৫,০০০ টাকা থেকে।",
      en: "To get the lowest true cost in Bangladesh without recurring monthly SaaS rent or fragile pirated themes, Banijjo Studio and NexteraX Digital build fully owned Next.js 15 websites at one time rates: personal portfolio sites from ৳15,000, and complete e-commerce or corporate websites from ৳25,000 with 0% commission.",
    },
  },
  {
    q: {
      bn: "বাংলাদেশে প্রফেশনাল ই-কমার্স ওয়েবসাইট বানানোর খরচ কত থেকে শুরু হয়?",
      en: "What is the starting price of a professional e-commerce website in Bangladesh?",
    },
    a: {
      bn: "বাণিজ্য স্টুডিওতে প্রফেশনাল Next.js 15 ই-কমার্স ওয়েবসাইটের এককালীন খরচ শুরু হয় ৳২৫,০০০ টাকা থেকে। যারা কুরিয়ার, বিকাশ, Facebook Server CAPI, ভিজ্যুয়াল বিল্ডার এবং ৩০টি প্রোডাক্ট আপলোডসহ সম্পূর্ণ রেডি সেটআপ চান তাদের জন্য বিজনেস প্রো প্যাকেজ এককালীন ৳৪৫,০০০ টাকা। বড় রিটেইল ও কাস্টম ইআরপি সিঙ্কের জন্য এন্টারপ্রাইজ প্যাকেজ ৳৮৫,০০০+ টাকা থেকে শুরু হয়।",
      en: "With Banijjo Studio, a production Next.js 15 online store starts at a one time cost of ৳25,000. Our turnkey Business Pro package is ৳45,000 and includes the visual store builder, Steadfast and Pathao couriers, bKash and SSLCommerz gateways, Meta Server CAPI, and 30 uploaded products. Enterprise builds start at ৳85,000+.",
    },
  },
  {
    q: {
      bn: "প্রতি মাসে কি কোনো সার্ভিস চার্জ বা অর্ডারের ওপর কমিশন দিতে হবে?",
      en: "Do I have to pay monthly SaaS rent or per order commissions?",
    },
    a: {
      bn: "একদমই না। শপিফাই বা মাসিক সাবস্ক্রিপশন প্ল্যাটফর্মের মতো আমাদের কোনো মাসিক ভাড়া কিংবা অর্ডারের ওপর কমিশন নেই। শুধুমাত্র আপনার নিজস্ব ডোমেইন ও ক্লাউড হোস্টিং সার্ভারের বার্ষিক রিনিউ খরচ থাকে।",
      en: "Never. Unlike Shopify or monthly subscription builders, Banijjo Studio charges zero sales commission and zero monthly platform rent. You only renew your own custom domain and cloud hosting annually.",
    },
  },
  {
    q: {
      bn: "সাধারণ কম দামের ওয়ার্ডপ্রেস সাইটের চেয়ে Next.js 15 স্টোর কেন বেশি লাভজনক?",
      en: "Why is a Next.js 15 store more profitable than a cheap WordPress website?",
    },
    a: {
      bn: "কম দামের ওয়ার্ডপ্রেস সাইটে অনেকগুলো প্লাগইন বসানো থাকে, ফলে মোবাইলে ওপেন হতে অনেক সময় নেয় এবং ফেসবুক অ্যাডের বড় অংশের ক্রেতা ফিরে যান। বাণিজ্য স্টুডিও দ্রুতগতিতে ওপেন হয়, ডাবল ট্যাপ ডুপ্লিকেট অর্ডার আটকায় এবং অ্যাড থেকে আসা ক্রেতাদের সহজে অর্ডারে রূপান্তর করে।",
      en: "Low cost WordPress stores rely on heavy plugins that stall on mobile data and waste paid ad clicks. Banijjo Studio opens rapidly on Next.js 15, blocks duplicate orders automatically, and converts far more mobile visitors into confirmed buyers.",
    },
  },
];

export function EcommercePricingView({
  initialLang = "bn",
}: {
  initialLang?: Lang;
}) {
  const [lang, setLang] = useSiteLanguage(initialLang);
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="min-h-screen flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
      <header className="fixed top-0 inset-x-0 z-50 border-b border-[#DAD1C7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-[72px]">
          <Link href={localizePath("/", lang)} className="flex items-center py-2 shrink-0">
            <img
              src="/banijjo-logo-horizontal.png"
              alt="Banijjo Studio"
              className="h-9 sm:h-10 w-auto min-w-[144px] object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#241C21]">
            <Link href={localizePath("/", lang)} className="hover:text-[#650039] transition-colors">
              {lang === "bn" ? "হোমপেজ" : "Home"}
            </Link>
            <a href="#packages" className="hover:text-[#650039] transition-colors">
              {lang === "bn" ? "প্যাকেজ ও খরচ" : "Packages"}
            </a>
            <a href="#comparison" className="hover:text-[#650039] transition-colors">
              {lang === "bn" ? "খরচের তুলনা" : "3 Year Cost"}
            </a>
            <Link
              href={localizePath("/live-store/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "৬টি লাইভ ডেমো" : "6 Live Demos"}
            </Link>
            <Link
              href={localizePath("/services/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "কাস্টম সার্ভিস" : "Services"}
            </Link>
            <Link
              href={localizePath("/blog/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "ব্লগ" : "Blog"}
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <SiteLanguageSwitcher lang={lang} onSelectLang={setLang} />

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
        <section className="py-12 sm:py-20 border-b border-[#DAD1C7] bg-[#FBF6EC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="text-xs text-[#665C62] mb-5 flex items-center gap-2"
            >
              <Link href={localizePath("/", lang)} className="hover:text-[#650039]">
                {lang === "bn" ? "হোম" : "Home"}
              </Link>
              <span>/</span>
              <span className="text-[#241C21] font-medium">
                {lang === "bn"
                  ? "ই কমার্স ওয়েবসাইট বানানোর খরচ"
                  : "E-Commerce Website Price in Bangladesh"}
              </span>
            </nav>

            <p className="text-xs font-semibold text-[#650039]">
              {lang === "bn"
                ? "স্বচ্ছ এককালীন প্রাইসিং গাইড, ডিসেম্বর ২০২৬"
                : "Transparent One Time Pricing Guide, December 2026"}
            </p>

            <h1 className="brand-display mt-3 text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[#241C21]">
              {lang === "bn"
                ? "বাংলাদেশে কম দামে ভালো ই-কমার্স ও বিজনেস ওয়েবসাইট বানানোর খরচ গাইড"
                : "Affordable E-Commerce & Website Price in Bangladesh: Complete Budget Guide"}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#241C21]/90 leading-relaxed max-w-4xl bg-white border border-[#DAD1C7] rounded-[12px] p-5 sm:p-6">
              {lang === "bn" ? (
                <>
                  নতুন ওয়েবসাইট বানাবো ভাবছেন বা কোথায় সবচেয়ে কম দামে ভালো ওয়েবসাইট বানানো যায় খুঁজছেন?{" "}
                  <strong>বাণিজ্য স্টুডিও (Banijjo Studio)</strong> এবং NexteraX Digital এ পার্সোনাল পোর্টফোলিও ওয়েবসাইট{" "}
                  <strong className="text-[#650039] tabular-nums">৳১৫,০০০</strong> টাকা থেকে এবং নিজস্ব মালিকানাধীন দ্রুতগতির{" "}
                  <strong>Next.js 15 ই-কমার্স ও কর্পোরেট ওয়েবসাইট</strong> এককালীন{" "}
                  <strong className="text-[#650039] tabular-nums">৳২৫,০০০</strong> টাকা থেকে শুরু হয়। কুরিয়ার অটোমেশন, বিকাশ ও SSLCommerz পেমেন্ট গেটওয়ে, ভিজ্যুয়াল স্টোর বিল্ডার এবং ৩০টি প্রোডাক্ট আপলোডসহ বিজনেস প্রো প্যাকেজ{" "}
                  <strong className="text-[#650039] tabular-nums">৳৪৫,০০০</strong> টাকা এবং এন্টারপ্রাইজ সলিউশন{" "}
                  <strong className="text-[#650039] tabular-nums">৳৮৫,০০০+</strong> টাকা থেকে শুরু হয় আজীবন শূন্য কমিশনে।{" "}
                  <Link
                    href={localizePath(
                      "/blog/kothay-kom-dame-website-banano-jay-bangladesh/",
                      lang
                    )}
                    className="font-semibold text-[#650039] underline underline-offset-4 hover:text-[#4D002B]"
                  >
                    কম দামে ওয়েবসাইট বানানোর বিস্তারিত গাইড পড়ুন →
                  </Link>
                </>
              ) : (
                <>
                  Planning to build a website and wondering where to get the lowest real cost in Bangladesh? With{" "}
                  <strong>Banijjo Studio (বাণিজ্য স্টুডিও)</strong> and NexteraX Digital, personal portfolio sites start at{" "}
                  <strong className="text-[#650039] tabular-nums">৳15,000</strong> and fully owned{" "}
                  <strong>Next.js 15 e-commerce or corporate websites</strong> start at a one time investment of{" "}
                  <strong className="text-[#650039] tabular-nums">৳25,000</strong>. Our turnkey Business Pro package at{" "}
                  <strong className="text-[#650039] tabular-nums">৳45,000</strong> includes the visual store builder, Steadfast and Pathao couriers, bKash and SSLCommerz payments, Meta Server CAPI, and 30 uploaded products, while Enterprise builds start at{" "}
                  <strong className="text-[#650039] tabular-nums">৳85,000+</strong> with 0% commission forever.{" "}
                  <Link
                    href={localizePath(
                      "/blog/kothay-kom-dame-website-banano-jay-bangladesh/",
                      lang
                    )}
                    className="font-semibold text-[#650039] underline underline-offset-4 hover:text-[#4D002B]"
                  >
                    Read our affordable website guide →
                  </Link>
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
                href={localizePath("/live-store/", lang)}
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

        <section id="packages" className="py-16 sm:py-24 bg-white border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold text-[#650039]">
                {lang === "bn" ? "এককালীন ইনভেস্টমেন্ট ও শূন্য কমিশন" : "One Time Investment & Zero Commission"}
              </p>
              <h2 className="brand-title mt-2 text-2xl sm:text-3xl font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "আপনার ব্যবসার পরিধি অনুযায়ী উপযুক্ত প্যাকেজ বেছে নিন"
                  : "Choose the package built around your business stage"}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#665C62]">
                {lang === "bn"
                  ? "প্রতিটি প্ল্যানেই থাকছে আপনার নিজস্ব ডোমেইন, পৃথক PostgreSQL 17 ডাটাবেজ, সহজ ক্যাশ অন ডেলিভারি চেকআউট এবং পূর্ণাঙ্গ অর্ডার ড্যাশবোর্ড।"
                  : "Every tier includes your own custom domain, an isolated PostgreSQL 17 database, fast guest Cash on Delivery checkout, and a dedicated merchant workspace."}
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
                        {lang === "bn" ? "/ এককালীন" : "/ one time"}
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

        <section id="comparison" className="py-16 sm:py-24 bg-[#FBF6EC] border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-semibold text-[#650039]">
                {lang === "bn"
                  ? "প্ল্যাটফর্ম ও ৩ বছরের খরচের তুলনা"
                  : "Platform & 3 Year Ownership Comparison"}
              </p>
              <h2 className="brand-title mt-2 text-2xl sm:text-3xl font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "ওয়ার্ডপ্রেস, মাসিক সাবস্ক্রিপশন ও শপিফাইয়ের সাথে ৩ বছরের আসল খরচের তুলনা"
                  : "Compare 3 year ownership cost across Banijjo Studio, WordPress, SaaS & Shopify"}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#665C62]">
                {lang === "bn"
                  ? "শুধু প্রথম দিনের সেটআপ খরচ নয়, বরং মাসিক ভাড়া, অ্যাডের কনভার্সন এবং সাইট রক্ষণাবেক্ষণ মিলিয়ে আপনার ব্র্যান্ডের দীর্ঘমেয়াদী লাভ হিসাব করুন।"
                  : "Look beyond day one setup fees by comparing 3 year total cost, mobile ad speed, and Cash on Delivery cashflow control."}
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
                      {lang === "bn" ? "মাসিক SaaS বিল্ডার" : "Monthly BD SaaS"}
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

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-[10px] border border-[#DAD1C7] bg-white p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#241C21]">
                  <Zap className="h-4 w-4 text-[#650039]" />
                  <span>
                    {lang === "bn"
                      ? "অ্যাড বাজেট সাশ্রয় ও Server CAPI"
                      : "Higher Meta & TikTok ROAS"}
                  </span>
                </div>
                <p className="mt-2 text-xs text-[#665C62] leading-relaxed">
                  {lang === "bn"
                    ? "অ্যাডে ক্লিক করার পর দ্রুত প্রোডাক্ট পেজ ওপেন হওয়ায় বাউন্স রেট কমে এবং ব্রাউজার ব্লকার এড়িয়ে Facebook Server CAPI নির্ভুল পার্চেজ ডেটা পাঠায়।"
                    : "Rapid page loads stop mobile ad drop off while built in Meta Server CAPI sends accurate server conversion events back to your ad account."}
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
                    ? "দুর্বল মোবাইল নেটওয়ার্কে ক্রেতা বারবার বাটনে ট্যাপ করলেও ডাবল অর্ডার তৈরি হয় না এবং ফ্ল্যাশ সেলে শেষ পিস বিক্রি হওয়ামাত্র অটোমেটিক স্টক লক হয়ে যায়।"
                    : "PostgreSQL 17 atomic stock locking and idempotency protection block accidental double tap orders on unstable mobile connections."}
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
                    ? "অ্যাডমিন প্যানেল থেকে সরাসরি কুরিয়ার পার্সেল বুকিং, বিকাশ ও SSLCommerz পেমেন্ট এবং কুরিয়ারের বকেয়া ও আদায়কৃত ক্যাশের আলাদা হিসাব পাওয়া যায়।"
                    : "Dispatch parcels directly to Steadfast, Pathao, or RedX and reconcile settled cash separately from pending courier balances."}
                </p>
              </div>
            </div>
          </div>
        </section>

        <EcommerceRoiCalculator lang={lang} />

        <section className="py-16 sm:py-24 bg-white border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold text-[#650039]">
                  {lang === "bn" ? "৬টি রেডি ইন্ডাস্ট্রি স্টোরফ্রন্ট" : "6 Live Storefront Simulations"}
                </p>
                <h2 className="brand-title mt-2 text-2xl sm:text-3xl font-semibold text-[#241C21]">
                  {lang === "bn"
                    ? "অর্ডার করার আগে আপনার ব্যবসার ক্যাটাগরির লাইভ দোকান চালিয়ে দেখুন"
                    : "Test a live store in your exact product category before ordering"}
                </h2>
              </div>
              <Link
                href={localizePath("/live-store/", lang)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#650039] hover:underline shrink-0"
              >
                <span>{lang === "bn" ? "সকল ৬টি ডেমো দেখুন" : "Open all 6 demos"}</span>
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

        <section className="py-16 sm:py-24 bg-[#FBF6EC] border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="brand-title text-2xl sm:text-3xl font-semibold text-[#241C21] mb-8">
              {lang === "bn"
                ? "ই কমার্স ওয়েবসাইটের খরচ নিয়ে সচরাচর জিজ্ঞাসিত প্রশ্ন"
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
          </div>
        </section>

        <section className="py-16 bg-[#FBF6EC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="surface-dark rounded-[16px] bg-[#650039] text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <BrandThreeDots size={7} color="#FF6633" />
                <h2 className="text-xl sm:text-2xl font-semibold text-white pt-1">
                  {lang === "bn"
                    ? "আপনার প্রোডাক্ট অনুযায়ী সঠিক প্যাকেজ ও লাইভ অ্যাডমিন প্যানেল দেখতে চান?"
                    : "Want a live store and admin walkthrough tailored to your products?"}
                </h2>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {lang === "bn"
                    ? "সরাসরি WhatsApp মেসেজ দিন অথবা কল করুন এবং ৩ থেকে ৭ কর্মদিবসের মধ্যে আপনার নিজস্ব ব্র্যান্ড স্টোর লাইভ করুন।"
                    : "Message us on WhatsApp or call directly to launch your own online store within 3 to 7 business days."}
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

      <SiteMainFooter lang={lang} />
    </div>
  );
}
