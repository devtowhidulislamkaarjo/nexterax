"use client";

import React from "react";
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
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  type Lang,
} from "@/data/banijjo-data";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteMainFooter } from "@/components/SiteMainFooter";
import {
  localizePath,
  SiteLanguageSwitcher,
  useSiteLanguage,
} from "@/lib/i18n-routing";

const PORTFOLIO_CATEGORIES = [
  {
    icon: Briefcase,
    timelineBn: "৫ থেকে ৮ কর্মদিবস",
    timelineEn: "5 to 8 business days",
    titleBn: "কর্পোরেট ও প্রাতিষ্ঠানিক পোর্টফোলিও ওয়েবসাইট",
    titleEn: "Corporate and Institutional Portfolio Websites",
    descBn:
      "ল ও ট্যাক্স ফার্ম, কনস্ট্রাকশন ও রিয়েল এস্টেট, গার্মেন্টস বায়িং হাউজ, কনসালটেন্সি এবং এজেন্সির জন্য আমরা দ্বিভাষিক কর্পোরেট পোর্টাল তৈরি করি, যেখানে সার্ভিস ডিরেক্টরি, লিডারশিপ টিম, কেস স্টাডি ও ইন্টারঅ্যাক্টিভ ক্যালকুলেটর সাজানো থাকে।",
    descEn:
      "We build bilingual corporate portals for law and tax chambers, real estate groups, exporters, agencies, and institutes, complete with structured service directories, leadership profiles, compliance downloads, and interactive tools.",
    pointsBn: [
      "বাংলা ও ইংরেজি দ্বিভাষিক ইন্টারফেস এবং কোম্পানি প্রোফাইল পিডিএফ ডাউনলোড সুবিধা।",
      "কাস্টম ইন্টারঅ্যাক্টিভ টুল, যেমন ট্যাক্স বা ফি ক্যালকুলেটর এবং প্রপোজাল ইনকোয়ারি ফর্ম।",
      "দ্রুতগতির Next.js 15 লোডিং, গুগল স্কিমা এবং সম্পূর্ণ কর্পোরেট এসইও কাঠামো।",
    ],
    pointsEn: [
      "Bilingual Bangla and English experience with downloadable company profile documents.",
      "Interactive calculators such as tax or fee estimators alongside structured inquiry forms.",
      "Fast Next.js 15 Core Web Vitals performance paired with verified Google schema markup.",
    ],
    liveTitle: "thelegalmax.com | Legal and Tax Advisory Portal",
    liveUrl: "https://thelegalmax.com/",
    image: "/portfolio/legalmax-website.jpg",
  },
  {
    icon: UserCheck,
    timelineBn: "৩ থেকে ৫ কর্মদিবস",
    timelineEn: "3 to 5 business days",
    titleBn: "পার্সোনাল পোর্টফোলিও ও এক্সিকিউটিভ প্রোফাইল (.com)",
    titleEn: "Personal Portfolio and Executive Brand Domains",
    descBn:
      "ফাউন্ডার, ডাক্তার, আইনজীবী, আর্কিটেক্ট, কনসালটেন্ট ও ক্রিয়েটিভ পেশাজীবীদের নিজের নামে একটি পরিপাটি ওয়েবসাইট গড়ে তুলুন, যেখানে ক্যারিয়ার প্রোফাইল, প্রজেক্ট আর্কাইভ, পাবলিকেশন ও অ্যাপয়েন্টমেন্ট বুকিং এক জায়গায় গোছানো থাকে।",
    descEn:
      "Launch a calm, authoritative personal domain for founders, physicians, advocates, architects, and consultants to present credentials, selected work, publications, and direct consultation booking in one place.",
    pointsBn: [
      "নিজের নামে কাস্টম ডোমেইন, সংক্ষিপ্ত জীবনী এবং ভেরিফাইড ক্রেডেনশিয়াল টাইমলাইন।",
      "অ্যাপয়েন্টমেন্ট বুকিং রিকোয়েস্ট, সিভি ডাউনলোড এবং স্মার্ট QR ও NFC শেয়ারিং সুবিধা।",
      "সহজ কনটেন্ট আপডেট প্যানেল, যাতে আপনি নিজেই নতুন আর্টিকেল বা প্রজেক্ট প্রকাশ করতে পারেন।",
    ],
    pointsEn: [
      "Custom personal domain with a structured biography and verified project case studies.",
      "Direct appointment booking, downloadable CV, and smart QR or NFC profile sharing.",
      "Simple admin controls so you can publish new articles, talks, and work anytime.",
    ],
    liveTitle: "foliobd.com | Smart Digital Portfolio and NFC Platform",
    liveUrl: "https://foliobd.com/",
    image: "/portfolio/foliobd-og.jpg",
  },
  {
    icon: Globe,
    timelineBn: "৫ থেকে ৭ কর্মদিবস",
    timelineEn: "5 to 7 business days",
    titleBn: "বিজনেস ও সার্ভিস ওয়েবসাইট ডেভেলপমেন্ট",
    titleEn: "Fast Business and Service Brand Websites",
    descBn:
      "সাধারণ ভারী টেমপ্লেটের বাইরে আপনার সার্ভিস বিজনেস, ক্লিনিক, রেস্টুরেন্ট বা রিটেইল ব্র্যান্ডের জন্য মোবাইল বান্ধব ওয়েবসাইট তৈরি করুন, যাতে ভিজিটররা এক সেকেন্ডেই তথ্য পেয়ে সরাসরি কল বা WhatsApp মেসেজ করতে পারেন।",
    descEn:
      "We engineer mobile friendly websites for clinics, hospitality brands, trading houses, and local service companies so search and social visitors turn into direct phone calls and WhatsApp inquiries.",
    pointsBn: [
      "এক সেকেন্ডের কম সময়ে মোবাইল লোডিং এবং পরিচ্ছন্ন সার্ভিস প্রেজেন্টেশন।",
      "সরাসরি WhatsApp মেসেজ, এক ট্যাপে কল এবং GA4 ও Meta Pixel লিড ট্র্যাকিং।",
      "কোনো ভারী পেইড প্লাগইন ছাড়াই নিরাপদ এবং দীর্ঘস্থায়ী কাস্টম কোডবেস।",
    ],
    pointsEn: [
      "Sub second mobile load speed paired with a clear, distraction free service layout.",
      "Direct WhatsApp chat, click to call actions, and full GA4 and Pixel lead tracking.",
      "Clean custom codebase with zero fragile third party plugin dependencies.",
    ],
    liveTitle: "nexaamartbd.com | Live Multi Category Brand Web",
    liveUrl: "https://nexaamartbd.com/",
    image: "/portfolio/nexaamart-website.jpg",
  },
];

export function PortfolioWebsiteView({ initialLang = "bn" }: { initialLang?: Lang }) {
  const [lang, setLang] = useSiteLanguage(initialLang);

  return (
    <div className="min-h-screen flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-[#DAD1C7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-[72px]">
          <Link href={localizePath("/", lang)} className="flex items-center py-2 shrink-0">
            <img
              src="/banijjo-logo-horizontal.png"
              alt="Banijjo Studio by NexteraX Digital"
              className="h-9 sm:h-10 w-auto min-w-[144px] object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#241C21]">
            <Link
              href={localizePath("/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "হোম" : "Home"}
            </Link>
            <Link
              href={localizePath("/services/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "সকল সার্ভিস" : "All Services"}
            </Link>
            <Link
              href={localizePath("/services/crm-erp-software/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "কাস্টম CRM ও ERP" : "Custom CRM & ERP"}
            </Link>
            <Link
              href={localizePath("/ecommerce-website-price-bangladesh/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "ই কমার্স খরচ" : "E-Commerce Pricing"}
            </Link>
            <Link
              href={localizePath("/about/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "আমাদের সম্পর্কে" : "About"}
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <SiteLanguageSwitcher lang={lang} onSelectLang={setLang} />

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
              <Link href={localizePath("/", lang)} className="hover:text-[#650039]">
                {lang === "bn" ? "হোম" : "Home"}
              </Link>
              <span>/</span>
              <Link href={localizePath("/services/", lang)} className="hover:text-[#650039]">
                {lang === "bn" ? "সার্ভিসসমূহ" : "Services"}
              </Link>
              <span>/</span>
              <span className="text-[#241C21] font-medium">
                {lang === "bn"
                  ? "পার্সোনাল ও কর্পোরেট পোর্টফোলিও ওয়েবসাইট"
                  : "Portfolio & Executive Websites"}
              </span>
            </nav>

            <p className="text-xs font-semibold text-[#650039]">
              {lang === "bn"
                ? "Next.js 15 আর্কিটেকচার · ৩ থেকে ৮ কর্মদিবসে ডেলিভারি · ১০০% নিজস্ব ডোমেইন"
                : "Next.js 15 Architecture · 3 to 8 Business Days · 100% Owned Domain"}
            </p>

            <h1 className="brand-display mt-3 text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[#241C21]">
              {lang === "bn"
                ? "বাংলাদেশে পার্সোনাল পোর্টফোলিও ও এক্সিকিউটিভ ওয়েবসাইট ডেভেলপমেন্ট"
                : "Personal Portfolio and Executive Website Development in Bangladesh"}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#665C62] leading-relaxed max-w-3xl">
              {lang === "bn"
                ? "ডাক্তার, আইনজীবী, ফাউন্ডার, আর্কিটেক্ট ও পরামর্শকদের নিজস্ব নামে (.com) আমরা পরিচ্ছন্ন, দ্রুতগতির এবং গুগল এসইও বান্ধব পার্সোনাল পোর্টফোলিও ওয়েবসাইট তৈরি করি। প্রতিষ্ঠানের পূর্ণাঙ্গ কর্পোরেট ওয়েবসাইটের জন্য আমাদের "
                : "We build fast, authoritative personal domains (.com) for physicians, advocates, founders, architects, and consultants across Bangladesh. If you need a full company website instead, explore our "}
              <Link
                href={localizePath("/services/corporate-website/", lang)}
                className="font-semibold text-[#650039] underline decoration-[#DAD1C7] underline-offset-4 hover:decoration-[#650039]"
              >
                {lang === "bn"
                  ? "কর্পোরেট ওয়েবসাইট সার্ভিস পেজ দেখুন।"
                  : "Corporate Website service page."}
              </Link>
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
                            : "Discuss This Build"}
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
                            : "Visit Live Client Site"}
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
                    ? "আপনার ব্যক্তিগত ব্র্যান্ড বা প্রতিষ্ঠানের জন্য একটি পরিপাটি ওয়েবসাইট শুরু করতে চান?"
                    : "Ready to launch a clean personal or corporate portfolio website?"}
                </h2>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {lang === "bn"
                    ? "WhatsApp এ আপনার প্রোফাইল বা প্রতিষ্ঠানের সংক্ষিপ্ত বিবরণ পাঠালে আমরা স্পষ্ট বাজেট ও সময়সীমা জানিয়ে দেব।"
                    : "Send your profile or organization brief on WhatsApp and we will share a clear fixed price scope and delivery timeline."}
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

      <SiteMainFooter lang={lang} />
    </div>
  );
}
