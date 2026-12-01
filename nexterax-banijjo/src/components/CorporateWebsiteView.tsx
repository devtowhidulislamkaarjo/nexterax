"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Check,
  Globe,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  type Lang,
} from "@/data/banijjo-data";
import {
  localizePath,
  SiteLanguageSwitcher,
  useSiteLanguage,
} from "@/lib/i18n-routing";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SiteMainFooter } from "@/components/SiteMainFooter";

const CORPORATE_SOLUTIONS = [
  {
    icon: Building2,
    timelineBn: "৫ থেকে ৮ কর্মদিবস",
    timelineEn: "5 to 8 business days",
    titleBn: "কর্পোরেট, ল ফার্ম ও প্রতিষ্ঠান প্রোফাইল ওয়েবসাইট",
    titleEn: "Corporate, Advisory & Institutional Portals",
    descBn:
      "আইন ও ট্যাক্স চেম্বার, রিয়েল এস্টেট, কনস্ট্রাকশন, গার্মেন্টস এক্সপোর্টার ও কনসালটেন্সি প্রতিষ্ঠানের জন্য দ্বিভাষিক কর্পোরেট পোর্টাল। এতে সার্ভিস ডিরেক্টরি, লিডারশিপ টিম, কেস স্টাডি ও ইন্টারঅ্যাক্টিভ ক্যালকুলেটর যুক্ত থাকে।",
    descEn:
      "Authoritative company websites for law and tax firms, real estate developers, exporters, and consultancies complete with service directories, team profiles, compliance PDFs, and custom calculators.",
    pointsBn: [
      "বাংলা ও ইংরেজি দ্বিভাষিক ইন্টারফেস এবং কোম্পানি প্রোফাইল PDF ডাউনলোড",
      "কাস্টম ট্যাক্স ও ইএমআই ক্যালকুলেটর এবং প্রপোজাল বা টেন্ডার ইনকোয়ারি ফর্ম",
      "দ্রুতগতির Next.js 15 লোডিং, গুগল স্কিমা এবং কর্পোরেট এসইও কাঠামো",
    ],
    pointsEn: [
      "Bilingual Bangla and English experience with downloadable company profiles",
      "Custom calculators for tax or fees plus structured RFQ inquiry forms",
      "Fast Next.js 15 Core Web Vitals and structured Google schema markup",
    ],
    liveTitle: "thelegalmax.com · Corporate Legal & Tax Portal",
    liveUrl: "https://thelegalmax.com/",
    image: "/portfolio/legalmax-website.jpg",
  },
  {
    icon: Globe,
    timelineBn: "৫ থেকে ৭ কর্মদিবস",
    timelineEn: "5 to 7 business days",
    titleBn: "বিজনেস ও সার্ভিস ব্র্যান্ড ওয়েবসাইট ডেভেলপমেন্ট",
    titleEn: "High Converting Business & Service Websites",
    descBn:
      "ক্লিনিক, এজেন্সি, রেস্টুরেন্ট, হসপিটালিটি ও লোকাল সার্ভিস ব্যবসার জন্য মোবাইল বান্ধব ওয়েবসাইট। ভিজিটররা দ্রুত প্রয়োজনীয় তথ্য দেখে সরাসরি কল, ফর্ম অথবা WhatsApp মাধ্যমে যোগাযোগ করতে পারেন।",
    descEn:
      "Fast, mobile friendly business websites engineered without bloated plugins so visitors immediately find your services and contact you via phone, form, or WhatsApp.",
    pointsBn: [
      "সহজ অ্যাডমিন প্যানেল থেকে টেক্সট, ছবি, নোটিশ ও সার্ভিস আপডেট করার সুবিধা",
      "সরাসরি WhatsApp, ওয়ান ট্যাপ কল এবং GA4 ও GTM লিড ফর্ম ট্র্যাকিং",
      "শতভাগ নিজস্ব ডোমেইন ও নিরাপদ ক্লাউড হোস্টিং, কোনো মাসিক লুকানো ফি নেই",
    ],
    pointsEn: [
      "Simple content management controls to update services, notices, and photos",
      "Direct click to call, inquiry forms, and GA4 conversion event tracking",
      "100% owned custom domain with zero fragile plugin maintenance",
    ],
    liveTitle: "nexaamartbd.com · Multi Category Brand Web",
    liveUrl: "https://nexaamartbd.com/",
    image: "/portfolio/nexaamart-website.jpg",
  },
];

export function CorporateWebsiteView({
  initialLang = "bn",
}: {
  initialLang?: Lang;
}) {
  const [lang, setLang] = useSiteLanguage(initialLang);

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
              {lang === "bn" ? "হোম" : "Home"}
            </Link>
            <Link href={localizePath("/services/", lang)} className="hover:text-[#650039] transition-colors">
              {lang === "bn" ? "সকল সার্ভিস" : "All Services"}
            </Link>
            <Link
              href={localizePath("/services/portfolio-website/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "পার্সোনাল পোর্টফোলিও" : "Personal Portfolio"}
            </Link>
            <Link
              href={localizePath("/services/crm-erp-software/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "অফিস CRM" : "Office CRM"}
            </Link>
            <Link
              href={localizePath("/services/erp-software/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "ইআরপি সফটওয়্যার" : "ERP Software"}
            </Link>
            <Link href={localizePath("/blog/", lang)} className="hover:text-[#650039] transition-colors">
              {lang === "bn" ? "ব্লগ" : "Blog"}
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <SiteLanguageSwitcher lang={lang} onSelectLang={setLang} />

            <a
              href={buildWhatsAppUrl(
                "Hello NexteraX Digital, we want to build a Corporate / Business website and would like scope & pricing details."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#FF6633]" strokeWidth={1.75} />
              <span>{lang === "bn" ? "কর্পোরেট কোটেশন নিন" : "Request Quote"}</span>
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
              <Link href={localizePath("/services/", lang)} className="hover:text-[#650039]">
                {lang === "bn" ? "সার্ভিসসমূহ" : "Services"}
              </Link>
              <span>/</span>
              <span className="text-[#241C21] font-medium">
                {lang === "bn"
                  ? "কর্পোরেট ও বিজনেস ওয়েবসাইট"
                  : "Corporate & Business Websites"}
              </span>
            </nav>

            <p className="text-xs font-semibold text-[#650039]">
              {lang === "bn"
                ? "Next.js 15 কর্পোরেট ইঞ্জিনিয়ারিং, ৫ থেকে ৮ কর্মদিবসে ডেলিভারি"
                : "Next.js 15 Corporate Web, Delivered in 5 to 8 Business Days"}
            </p>

            <h1 className="brand-display mt-3 text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[#241C21]">
              {lang === "bn"
                ? "বাংলাদেশে প্রফেশনাল কর্পোরেট ও বিজনেস ওয়েবসাইট ডেভেলপমেন্ট"
                : "Professional Corporate & Business Website Development in Bangladesh"}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#665C62] leading-relaxed max-w-3xl">
              {lang === "bn"
                ? "দেশি ও বিদেশি ক্লায়েন্ট, ব্যাংক, টেন্ডার কিংবা কর্পোরেট পার্টনারদের সামনে আপনার প্রতিষ্ঠানের বিশ্বাসযোগ্যতা তুলে ধরতে আমরা তৈরি করি দ্রুতগতির, দ্বিভাষিক এবং সার্চ ইঞ্জিন বান্ধব কর্পোরেট ওয়েবসাইট।"
                : "Present your company, advisory firm, or trading group with lasting credibility through fast Next.js 15 speed, bilingual content, interactive tools, and search engine ready architecture."}
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-white border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
            {CORPORATE_SOLUTIONS.map((item, idx) => {
              const Icon = item.icon;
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
                          ? `সময়সীমা: ${item.timelineBn}`
                          : `Timeline: ${item.timelineEn}`}
                      </span>
                    </div>

                    <h2 className="brand-title text-2xl sm:text-3xl font-semibold text-[#241C21]">
                      {lang === "bn" ? item.titleBn : item.titleEn}
                    </h2>

                    <p className="text-sm sm:text-base text-[#665C62] leading-relaxed">
                      {lang === "bn" ? item.descBn : item.descEn}
                    </p>

                    <ul className="space-y-2.5 pt-2 text-xs sm:text-sm text-[#241C21]">
                      {(lang === "bn" ? item.pointsBn : item.pointsEn).map(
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
                          `Hello NexteraX Digital, we want to build: *${item.titleEn}*. Please share scope and pricing.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                        <span>
                          {lang === "bn"
                            ? "প্রজেক্ট প্রপোজাল নিন"
                            : "Request Proposal"}
                        </span>
                      </a>

                      <a
                        href={item.liveUrl}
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
                            {item.liveTitle}
                          </span>
                        </div>
                      </div>
                      <img
                        src={item.image}
                        alt={item.liveTitle}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}

            <div className="rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#241C21]">
                  {lang === "bn"
                    ? "কোম্পানির বদলে ডাক্তার, আইনজীবী বা ফাউন্ডারের ব্যক্তিগত পোর্টফোলিও খুঁজছেন?"
                    : "Looking for an individual executive, doctor, or advocate personal portfolio instead?"}
                </p>
                <p className="mt-1 text-xs text-[#665C62]">
                  {lang === "bn"
                    ? "আমাদের ডেডিকেটেড পার্সোনাল পোর্টফোলিও ওয়েবসাইট সার্ভিস পেজটি দেখুন।"
                    : "Explore our dedicated personal portfolio and digital profile page."}
                </p>
              </div>
              <Link
                href={localizePath("/services/portfolio-website/", lang)}
                className="rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2.5 text-xs font-semibold text-white shrink-0"
              >
                {lang === "bn" ? "পার্সোনাল পোর্টফোলিও পেজ →" : "Personal Portfolios →"}
              </Link>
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
                    ? "আপনার প্রতিষ্ঠানের প্রোফাইল পাঠিয়ে লিখিত কোটেশন ও টাইমলাইন নিন"
                    : "Share your company brief for a fixed scope proposal & timeline"}
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0 tabular-nums">
                <a
                  href={buildWhatsAppUrl(
                    "Hello NexteraX Digital, please share a quote for our Corporate / Business website."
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
