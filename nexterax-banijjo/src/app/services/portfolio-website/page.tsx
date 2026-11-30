"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  FileText,
  Globe,
  MessageCircle,
  Phone,
  UserCheck,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  type Lang,
} from "@/data/banijjo-data";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { ScrollReveal } from "@/components/ScrollReveal";

const PORTFOLIO_CATEGORIES = [
  {
    icon: Briefcase,
    timelineBn: "৫–৮ কর্মদিবস",
    timelineEn: "5–8 business days",
    titleBn: "কর্পোরেট ও অর্গানাইজেশনাল পোর্টফোলিও ওয়েবসাইট",
    titleEn: "Corporate & Institutional Portfolio Websites",
    descBn:
      "ল’ ও ট্যাক্স ফার্ম, কনস্ট্রাকশন ও রিয়েল এস্টেট, গার্মেন্টস বায়িং হাউজ, কনসালটেন্সি এবং এজেন্সির জন্য দ্বিভাষিক (বাংলা + English) কর্পোরেট পোর্টাল—যেখানে সার্ভিস ডিরেক্টরি, লিডারশিপ টিম, কেস স্টাডি ও ইন্টারঅ্যাক্টিভ ক্যালকুলেটর যুক্ত থাকে।",
    descEn:
      "Built for law & tax chambers, real estate groups, exporters, agencies, and institutes—complete with structured service directories, leadership profiles, compliance downloads, and interactive tools.",
    pointsBn: [
      "দ্বিভাষিক (বাংলা ও English) ইন্টারফেস ও কোম্পানি প্রোফাইল PDF ডাউনলোড",
      "কাস্টম ইন্টারঅ্যাক্টিভ টুল (যেমন ট্যাক্স/ইএমআই ক্যালকুলেটর বা প্রপোজাল ফর্ম)",
      "দ্রুতগতির Next.js 15 লোডিং, Google স্কিমা ও কর্পোরেট SEO স্ট্রাকচার",
    ],
    pointsEn: [
      "Bilingual Bangla & English experience with downloadable company profiles",
      "Interactive calculators (e.g., tax/fee estimators) and RFQ inquiry flows",
      "Sub-second Next.js 15 Core Web Vitals and structured Google schema",
    ],
    liveTitle: "thelegalmax.com — Legal & Tax Advisory Portal",
    liveUrl: "https://thelegalmax.com/",
    image: "/portfolio/legalmax-website.jpg",
  },
  {
    icon: UserCheck,
    timelineBn: "৩–৫ কর্মদিবস",
    timelineEn: "3–5 business days",
    titleBn: "পার্সোনাল পোর্টফোলিও ও এক্সিকিউটিভ প্রোফাইল (.com)",
    titleEn: "Personal Portfolio & Executive Brand Domains",
    descBn:
      "ফাউন্ডার, ডাক্তার, আইনজীবী, আর্কিটেক্ট, কনসালটেন্ট ও ক্রিয়েটিভ পেশাজীবীদের নিজের নামে একটি পরিপাটি ওয়েবসাইট—যেখানে ক্যারিয়ার প্রোফাইল, প্রজেক্ট আর্কাইভ, পাবলিকেশন ও অ্যাপয়েন্টমেন্ট বুকিং এক জায়গায় সাজানো থাকে।",
    descEn:
      "A calm, authoritative personal domain for founders, physicians, advocates, architects, and consultants to showcase credentials, selected work, publications, and direct consultation booking.",
    pointsBn: [
      "নিজের নামে কাস্টম ডোমেইন, বায়ো ও ভেরিফাইড ক্রেডেনশিয়াল টাইমলাইন",
      "অ্যাপয়েন্টমেন্ট রিকোয়েস্ট, CV ডাউনলোড ও স্মার্ট QR / NFC শেয়ারিং",
      "সহজ কনটেন্ট আপডেট প্যানেল—নিজেই নতুন আর্টিকেল বা প্রজেক্ট যোগ করুন",
    ],
    pointsEn: [
      "Custom personal domain with structured biography and project case studies",
      "Direct appointment booking, downloadable CV, and QR/NFC sharing",
      "Simple admin controls to publish articles, talks, and new work",
    ],
    liveTitle: "foliobd.com — Smart Digital Portfolio & NFC Platform",
    liveUrl: "https://foliobd.com/",
    image: "/portfolio/foliobd-og.jpg",
  },
  {
    icon: Globe,
    timelineBn: "৫–৭ কর্মদিবস",
    timelineEn: "5–7 business days",
    titleBn: "বিজনেস ও সার্ভিস ওয়েবসাইট ডেভেলপমেন্ট",
    titleEn: "Fast Business & Service Brand Websites",
    descBn:
      "সাধারণ ভারী টেমপ্লেটের বাইরে আপনার সার্ভিস বিজনেস, ক্লিনিক, রেস্টুরেন্ট বা রিটেইল ব্র্যান্ডের জন্য মোবাইল-ফার্স্ট ওয়েবসাইট—যাতে ভিজিটররা ১ সেকেন্ডে তথ্য পেয়ে সরাসরি কল বা WhatsApp করতে পারেন।",
    descEn:
      "Mobile-first websites for clinics, hospitality, trading, and local service brands engineered to convert search and social visitors into direct calls and WhatsApp inquiries.",
    pointsBn: [
      "১ সেকেন্ডের কম সময়ে মোবাইল লোডিং ও পরিচ্ছন্ন সার্ভিস প্রেজেন্টেশন",
      "সরাসরি WhatsApp, ওয়ান-ট্যাপ কল এবং ইনকোয়ারি ফর্ম ট্র্যাকিং (GA4 + Pixel)",
      "কোনো ভারী পেইড প্লাগইন ছাড়াই নিরাপদ ও দীর্ঘস্থায়ী কোডবেস",
    ],
    pointsEn: [
      "Under-1-second mobile load speed with distraction-free layout",
      "Direct WhatsApp, click-to-call, and GA4/Pixel lead tracking",
      "Zero fragile third-party plugin dependencies",
    ],
    liveTitle: "nexaamartbd.com — Live Multi-Category Brand Web",
    liveUrl: "https://nexaamartbd.com/",
    image: "/portfolio/nexaamart-website.jpg",
  },
];

export default function PortfolioWebsitePage() {
  const [lang, setLang] = useState<Lang>("bn");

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
              {lang === "bn" ? "হোম" : "Home"}
            </Link>
            <Link
              href="/services/"
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "সকল সার্ভিস" : "All Services"}
            </Link>
            <Link
              href="/services/crm-erp-software/"
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "কাস্টম CRM ও ERP" : "Custom CRM & ERP"}
            </Link>
            <Link
              href="/ecommerce-website-price-bangladesh/"
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "ই-কমার্স খরচ" : "E-Commerce Pricing"}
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
                "Hello NexteraX Digital, I want to build a Corporate / Personal Portfolio website and would like pricing & timeline details."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#FF6633]" strokeWidth={1.75} />
              <span>{lang === "bn" ? "পোর্টফোলিও কোটেশন নিন" : "Get Portfolio Quote"}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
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
              <Link href="/services/" className="hover:text-[#650039]">
                {lang === "bn" ? "সার্ভিসসমূহ" : "Services"}
              </Link>
              <span>/</span>
              <span className="text-[#241C21] font-medium">
                {lang === "bn"
                  ? "কর্পোরেট ও পার্সোনাল পোর্টফোলিও ওয়েবসাইট"
                  : "Portfolio & Corporate Websites"}
              </span>
            </nav>

            <p className="text-xs font-semibold text-[#650039]">
              {lang === "bn"
                ? "Next.js 15 আর্কিটেকচার · ৩–৮ কর্মদিবসে ডেলিভারি · ১০০% নিজস্ব ডোমেইন"
                : "Next.js 15 Architecture · 3–8 Day Delivery · 100% Owned Domain"}
            </p>

            <h1 className="brand-display mt-3 text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[#241C21]">
              {lang === "bn"
                ? "কর্পোরেট ওয়েবসাইট ও পার্সোনাল পোর্টফোলিও ডেভেলপমেন্ট বাংলাদেশ"
                : "Corporate & Personal Portfolio Website Development in Bangladesh"}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#665C62] leading-relaxed max-w-3xl">
              {lang === "bn"
                ? "দেশি-বিদেশি ক্লায়েন্ট, কর্পোরেট টেন্ডার কিংবা ব্যক্তিগত পেশাগত পরিচয়ের জন্য আমরা তৈরি করি পরিচ্ছন্ন, দ্রুতগতির এবং SEO-প্রস্তুত পোর্টফোলিও ও বিজনেস ওয়েবসাইট—কোনো ধীরগতির রেডিমেড থিম ছাড়াই।"
                : "Present your firm, chamber, agency, or executive career on a calm, sub-second custom domain engineered from scratch in Dhaka—complete with bilingual support, case studies, and interactive client tools."}
            </p>
          </div>
        </section>

        {/* 3 Detailed Portfolio & Corporate Solutions with Live Client Proof */}
        <section className="py-16 sm:py-24 bg-white border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
            {PORTFOLIO_CATEGORIES.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <ScrollReveal
                  key={idx}
                  variant="fade-up"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-[#DAD1C7] last:border-b-0 last:pb-0"
                >
                  <div className="lg:col-span-6 space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-[6px] bg-[#FBF6EC] border border-[#DAD1C7] px-3 py-1 text-xs font-semibold text-[#650039]">
                      <Icon className="h-3.5 w-3.5" />
                      <span>
                        {lang === "bn"
                          ? `সময়সীমা: ${cat.timelineBn}`
                          : `Delivery: ${cat.timelineEn}`}
                      </span>
                    </div>

                    <h2 className="brand-title text-2xl sm:text-3xl font-semibold text-[#241C21]">
                      {lang === "bn" ? cat.titleBn : cat.titleEn}
                    </h2>

                    <p className="text-sm sm:text-base text-[#665C62] leading-relaxed">
                      {lang === "bn" ? cat.descBn : cat.descEn}
                    </p>

                    <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-[#241C21]">
                      {(lang === "bn" ? cat.pointsBn : cat.pointsEn).map(
                        (pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2.5">
                            <Check className="h-4 w-4 text-[#650039] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        )
                      )}
                    </ul>

                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello NexteraX Digital, I am interested in building: *${cat.titleEn}*. Please share scope and pricing.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                        <span>
                          {lang === "bn"
                            ? "প্রজেক্ট বাজেট জানুন"
                            : "Discuss this build"}
                        </span>
                      </a>

                      <a
                        href={cat.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#241C21] transition-colors"
                      >
                        <span>
                          {lang === "bn"
                            ? "লাইভ ক্লায়েন্ট সাইট দেখুন"
                            : "Visit live client site"}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#650039]" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="rounded-[14px] border border-[#DAD1C7] bg-[#FBF6EC] overflow-hidden shadow-soft-xl">
                      <div className="bg-[#241C21] px-4 py-2.5 flex items-center justify-between text-xs text-white/90">
                        <div className="flex items-center gap-2 min-w-0">
                          <BrandThreeDots size={6} color="#FF6633" />
                          <span className="font-medium truncate">
                            {cat.liveTitle}
                          </span>
                        </div>
                        <FileText className="h-3.5 w-3.5 text-white/60 shrink-0" />
                      </div>
                      <img
                        src={cat.image}
                        alt={cat.liveTitle}
                        loading="lazy"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-16 bg-[#FBF6EC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="surface-dark rounded-[16px] bg-[#650039] text-white p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <BrandThreeDots size={7} color="#FF6633" />
                <h2 className="text-xl sm:text-2xl font-semibold text-white pt-1">
                  {lang === "bn"
                    ? "আপনার প্রতিষ্ঠান বা ব্যক্তিগত ব্র্যান্ডের জন্য একটি পরিচ্ছন্ন ওয়েবসাইট শুরু করতে চান?"
                    : "Ready to launch an authoritative corporate or personal portfolio?"}
                </h2>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {lang === "bn"
                    ? "WhatsApp-এ আপনার প্রতিষ্ঠান বা প্রোফাইলের সংক্ষিপ্ত বিবরণ পাঠান — আমরা স্পষ্ট বাজেট ও টাইমলাইন জানিয়ে দেব।"
                    : "Message us on WhatsApp with your profile or company details for a clear fixed-price scope."}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0 tabular-nums">
                <a
                  href={buildWhatsAppUrl(
                    "Hello NexteraX Digital, please share pricing & timeline for a Portfolio / Corporate website."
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

      <footer className="border-t border-[#DAD1C7] bg-white py-10 text-xs text-[#665C62]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-[#241C21]">
              NexteraX Digital · Corporate &amp; Portfolio Web Engineering · Dhaka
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
            <Link href="/ecommerce-website-price-bangladesh/" className="hover:text-[#650039]">
              E-Commerce Pricing
            </Link>
            <Link href="/services/" className="hover:text-[#650039]">
              All Services
            </Link>
            <Link href="/services/crm-erp-software/" className="hover:text-[#650039]">
              CRM &amp; ERP
            </Link>
            <Link href="/about/" className="hover:text-[#650039]">
              About
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
