"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  ChevronDown,
  Database,
  Layers,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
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

const CRM_MODULES = [
  {
    titleBn: "প্রায়োরিটি লিড পাইপলাইন ও অটো ফলোআপ রিমাইন্ডার",
    titleEn: "Priority Lead Pipelines and Scheduled Follow Up Alerts",
    descBn:
      "Facebook Ads, ওয়েবসাইট বা ফোনে আসা লিডগুলোকে আগ্রহের মাত্রা অনুযায়ী সাজিয়ে নিন। কোন এক্সিকিউটিভের আজ কয়টি ফলোআপ বাকি আছে তা ড্যাশবোর্ডে সাথে সাথে দেখতে পাবেন।",
    descEn:
      "Segment incoming Facebook ad, website, and phone leads by buyer intent with automated overdue follow up queues so paid leads never get lost in spreadsheets.",
  },
  {
    titleBn: "এক্সিকিউটিভ কল লগ ও প্রতিদিনের টিম পারফরম্যান্স বোর্ড",
    titleEn: "Executive Call Logs and Daily Conversion KPI Board",
    descBn:
      "কোন কাউন্সেলর বা সেলস মেম্বার আজ কয়টি কল করেছেন, কতক্ষণ সক্রিয় ছিলেন এবং কতটি লিড কনভার্ট করেছেন তা ম্যানেজমেন্ট এক স্ক্রিনেই ট্র্যাক করতে পারে।",
    descEn:
      "Monitor daily call counts, active session hours, follow up notes, and conversion ratios for every team member from a single supervisor dashboard.",
  },
  {
    titleBn: "কিস্তি কালেকশন ও বকেয়া হিসাবের পূর্ণাঙ্গ লেজার",
    titleEn: "Installment Schedules and Outstanding Due Collection Ledger",
    descBn:
      "অ্যাডমিশন, কনসালটেন্সি বা কর্পোরেট প্রজেক্টে কে কত টাকা জমা দিয়েছেন, কার কোন তারিখে কিস্তি বাকি এবং মোট বকেয়া কত তার নির্ভুল হিসাব ও পিডিএফ মানি রিসিট পান।",
    descEn:
      "Track partial payments, upcoming installment due dates, collected revenue, and automated PDF money receipts without manual spreadsheet errors.",
  },
];

const ERP_MODULES = [
  {
    titleBn: "মাল্টি ওয়্যারহাউজ স্টক, ব্যাচ ও পারচেজ অর্ডার ম্যানেজমেন্ট",
    titleEn: "Multi Warehouse Inventory, Batch Tracking and Procurement",
    descBn:
      "একাধিক গোডাউন বা শোরুমের তাৎক্ষণিক স্টক ট্রান্সফার, সাপ্লায়ার লেজার, লো স্টক রিঅর্ডার অ্যালার্ট এবং ড্যামেজ বা রিটার্ন অডিট লগ এক জায়গায় নিয়ন্ত্রণ করুন।",
    descEn:
      "Sync stock in real time across branches and warehouses with purchase orders, supplier payables, batch expiry tracking, and low stock reorder alerts.",
  },
  {
    titleBn: "ডাবল এন্ট্রি একাউন্টস, বিলিং ও শাখাভিত্তিক লাভ ক্ষতির রিপোর্ট",
    titleEn: "Double Entry Accounting, Invoicing and Branch Profit Reports",
    descBn:
      "ভাউচার এন্ট্রি, ব্যাংক ও এমএফএস রিকনসিলিয়েশন, ভ্যাট চালান প্রিন্ট এবং শাখাভিত্তিক মাসিক আয় ও ব্যয়ের নির্ভুল ব্যালেন্স শিট রিপোর্ট তৈরি করুন।",
    descEn:
      "Manage a structured chart of accounts, voucher approvals, bank and MFS reconciliation, VAT challans, and instant branch level profit and loss statements.",
  },
  {
    titleBn: "কর্মীদের হাজিরা, ছুটি ও মাসিক HR Payroll শিট",
    titleEn: "Attendance, Leave Management and Monthly HR Payroll",
    descBn:
      "অফিস ও ফিল্ড স্টাফদের উপস্থিতি, অ্যাডভান্স বা লোন সমন্বয়, সেলস কমিশন হিসাব এবং এক ক্লিকে মাসিক স্যালারি শিট তৈরি করার সুবিধা।",
    descEn:
      "Handle employee attendance, leave approvals, sales incentives, salary advances, and automated monthly payroll sheets inside one unified system.",
  },
];

const CRM_FAQS = [
  {
    q: {
      bn: "বিদেশি মাসিক ভাড়ার CRM এর বদলে নিজস্ব কাস্টম CRM কেন তৈরি করব?",
      en: "Why build a custom internal CRM instead of paying for foreign SaaS CRMs?",
    },
    a: {
      bn: "বিদেশি SaaS CRM সিস্টেমে ১০ থেকে ২০ জন সেলস স্টাফ থাকলে প্রতি মাসে মোটা অঙ্কের ডলার ভাড়া গুনতে হয় এবং বাংলাদেশের বাস্তব ওয়ার্কফ্লো, যেমন কিস্তিতে ফি কালেকশন, বিকাশ পেমেন্ট ভেরিফিকেশন বা সহজ বাংলা ইন্টারফেস মেলানো কঠিন হয়ে পড়ে। আমাদের কাস্টম CRM সিস্টেমে এককালীন খরচেই আপনি আনলিমিটেড স্টাফ একাউন্ট ও শতভাগ নিজস্ব ডাটাবেজের মালিক হন।",
      en: "Per seat SaaS CRMs become expensive as soon as your sales or counseling team grows to 10 or 30 members, and they rarely fit Bangladeshi installment collection, MFS verification, or bilingual workflows. Our custom CRM gives you unlimited staff accounts and full database ownership with zero recurring per user rent.",
    },
  },
  {
    q: {
      bn: "আমাদের অফিসের বর্তমান Excel শিট থেকে পুরনো ক্লায়েন্ট ডেটা কি ইমপোর্ট করা যাবে?",
      en: "Can you migrate our existing Excel or Google Sheets lead and client records?",
    },
    a: {
      bn: "হ্যাঁ, অবশ্যই করা যাবে। সিস্টেম ডেলিভারির সময় আপনার বর্তমান CSV বা Excel শিটের ক্লায়েন্ট তালিকা, পেমেন্ট হিস্ট্রি ও স্টাফ অ্যাসাইনমেন্ট পরিষ্কারভাবে যাচাই করে নতুন PostgreSQL 17 ডাটাবেজে ইমপোর্ট করে দেওয়া হয়।",
      en: "Yes. During deployment we clean, validate, and import your existing Excel or CSV lead lists, payment ledgers, and executive assignments directly into your isolated PostgreSQL 17 database.",
    },
  },
  {
    q: {
      bn: "CRM বা ERP সফটওয়্যারের ডেটা সিকিউরিটি ও স্টাফ পারমিশন কীভাবে নিয়ন্ত্রিত হয়?",
      en: "How do you prevent staff from exporting or deleting sensitive client data?",
    },
    a: {
      bn: "প্রতিটি সিস্টেমে Role Based Access Control, ওনার টু ফ্যাক্টর সিকিউরিটি এবং অপরিবর্তনীয় অ্যাক্টিভিটি অডিট লগ যুক্ত থাকে। ফলে এক্সিকিউটিভরা শুধুমাত্র নিজেদের অ্যাসাইন করা লিড দেখতে পান এবং পুরো ডাটাবেজ ডাউনলোড বা কোনো আর্থিক রেকর্ড মুছে ফেলার সুযোগ থাকে না।",
      en: "Every system enforces strict Role Based Access Control, Owner two factor authentication, and immutable audit logs. Sales executives only view leads assigned to them and cannot bulk export your client list or erase financial history.",
    },
  },
];

export function CrmSoftwareView({ initialLang = "bn" }: { initialLang?: Lang }) {
  const [lang, setLang] = useSiteLanguage(initialLang);
  const [openFaq, setOpenFaq] = useState<number>(0);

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
            <a href="#crm-showcase" className="hover:text-[#650039] transition-colors">
              {lang === "bn" ? "অফিস ও সেলস CRM" : "Office CRM"}
            </a>
            <a href="#erp-modules" className="hover:text-[#650039] transition-colors">
              {lang === "bn" ? "মডিউলার ERP" : "Modular ERP"}
            </a>
            <Link
              href={localizePath("/services/portfolio-website/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "পোর্টফোলিও ওয়েব" : "Portfolio Web"}
            </Link>
            <Link
              href={localizePath("/ecommerce-website-price-bangladesh/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "ই কমার্স খরচ" : "E-Commerce Pricing"}
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <SiteLanguageSwitcher lang={lang} onSelectLang={setLang} />

            <a
              href={buildWhatsAppUrl(
                "Hello NexteraX Digital, we want to discuss building a custom Office CRM / ERP system for our organization."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#FF6633]" strokeWidth={1.75} />
              <span>{lang === "bn" ? "সিস্টেম ডেমো দেখুন" : "Book CRM Demo"}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="py-12 sm:py-20 border-b border-[#DAD1C7] bg-[#FBF6EC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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
                {lang === "bn" ? "কাস্টম CRM ও ERP সফটওয়্যার" : "Custom CRM & ERP Software"}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-semibold text-[#650039]">
                  {lang === "bn"
                    ? "প্রাইভেট ডাটাবেজ · আনলিমিটেড স্টাফ · ০% মাসিক ইউজার ভাড়া"
                    : "Isolated PostgreSQL 17 · Unlimited Seats · 0% Per User Rent"}
                </p>

                <h1 className="brand-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.18] text-[#241C21]">
                  {lang === "bn"
                    ? "বাংলাদেশে কাস্টম অফিস ও সেলস CRM সফটওয়্যার ডেভেলপমেন্ট"
                    : "Custom Internal Office and Sales CRM Software in Bangladesh"}
                </h1>

                <p className="text-sm sm:text-base text-[#665C62] leading-relaxed">
                  {lang === "bn"
                    ? "ছড়িয়ে থাকা Excel শিট ও মিসড ফলোআপের কারণে পেইড লিড হারানো বন্ধ করুন। এডুকেশন ও ভিসা কনসালটেন্সি, রিয়েল এস্টেট এবং সার্ভিস এজেন্সির জন্য আমরা তৈরি করি দ্রুতগতির প্রাইভেট সেলস ও অ্যাডমিশন CRM সফটওয়্যার। ইনভেন্টরি ও একাউন্টস ERP প্রয়োজন হলে আমাদের "
                    : "Replace scattered spreadsheets with a private sales and counseling CRM built around your team's pipeline, executive call KPIs, and installment ledgers. If your business needs full warehouse and accounting ERP, visit our "}
                  <Link
                    href={localizePath("/services/erp-software/", lang)}
                    className="font-semibold text-[#650039] underline decoration-[#DAD1C7] underline-offset-4 hover:decoration-[#650039]"
                  >
                    {lang === "bn"
                      ? "মডিউলার ERP সফটওয়্যার পেজ দেখুন।"
                      : "Modular ERP Software page."}
                  </Link>
                </p>

                <div className="grid grid-cols-3 gap-3 pt-1 tabular-nums">
                  <div className="rounded-[10px] border border-[#DAD1C7] bg-white p-3.5">
                    <div className="text-lg sm:text-xl font-bold text-[#650039]">
                      {lang === "bn" ? "১০ থেকে ১৫ দিন" : "10 to 15d"}
                    </div>
                    <div className="text-[11px] text-[#665C62]">
                      {lang === "bn" ? "CRM ডেলিভারি" : "CRM Delivery"}
                    </div>
                  </div>
                  <div className="rounded-[10px] border border-[#DAD1C7] bg-white p-3.5">
                    <div className="text-lg sm:text-xl font-bold text-[#650039]">
                      ৳0/mo
                    </div>
                    <div className="text-[11px] text-[#665C62]">
                      {lang === "bn" ? "প্রতি ইউজার ভাড়া নেই" : "Per Seat SaaS Fee"}
                    </div>
                  </div>
                  <div className="rounded-[10px] border border-[#DAD1C7] bg-white p-3.5">
                    <div className="text-lg sm:text-xl font-bold text-[#650039]">
                      100%
                    </div>
                    <div className="text-[11px] text-[#665C62]">
                      {lang === "bn" ? "নিজস্ব ডাটাবেজ" : "Owned Database"}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      "Hello NexteraX Digital, please share a live walkthrough of your Custom Sales CRM / ERP architecture."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-6 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#FF6633]" strokeWidth={1.75} />
                    <span>
                      {lang === "bn"
                        ? "ফ্রি ওয়ার্কফ্লো কনসালটেশন নিন"
                        : "Request CRM Consultation"}
                    </span>
                  </a>
                  <a
                    href="#crm-showcase"
                    className="inline-flex items-center gap-2 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-5 py-3 text-sm font-semibold text-[#241C21] transition-colors"
                  >
                    <span>
                      {lang === "bn"
                        ? "FluentLearner CRM কেস স্টাডি"
                        : "See Live CRM Case Study"}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#650039]" />
                  </a>
                </div>
              </div>

              {/* Live Case Study Preview Card */}
              <div className="lg:col-span-6">
                <div className="rounded-[14px] border border-[#DAD1C7] bg-white overflow-hidden shadow-soft-xl">
                  <div className="bg-[#241C21] px-4 py-2.5 flex items-center justify-between text-xs text-white/90">
                    <div className="flex items-center gap-2">
                      <BrandThreeDots size={6} color="#FF6633" />
                      <span className="font-medium truncate">
                        FluentLearner | Internal Sales, Admission &amp; Due Ledger CRM
                      </span>
                    </div>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-[10px]">
                      Production Build
                    </span>
                  </div>
                  <img
                    src="/portfolio/fluentlearner-crm-v2.jpg"
                    alt="FluentLearner Custom Internal Sales and Admission CRM Dashboard engineered by NexteraX Digital"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Internal Office & Sales CRM */}
        <section
          id="crm-showcase"
          className="py-16 sm:py-24 bg-white border-b border-[#DAD1C7]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-xs font-semibold text-[#650039]">
                {lang === "bn"
                  ? "০১ · ইন্টারনাল সেলস ও অ্যাডমিশন CRM (১০ থেকে ১৫ কর্মদিবস)"
                  : "01 · Internal Sales, Counseling & Office CRM (10 to 15 Days)"}
              </p>
              <h2 className="brand-title mt-2 text-2xl sm:text-3xl font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "পেইড অ্যাড লিড থেকে ফাইনাল পেমেন্ট পর্যন্ত পুরো সেলস টিম এক ড্যাশবোর্ডে পরিচালনা করুন"
                  : "Track every lead, executive call, and installment due from one private hub"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CRM_MODULES.map((mod, idx) => (
                <ScrollReveal
                  key={idx}
                  variant="fade-up"
                  className="rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC]/70 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-white border border-[#DAD1C7] text-[#650039] mb-4">
                      {idx === 0 ? (
                        <Users className="h-5 w-5" />
                      ) : idx === 1 ? (
                        <BarChart3 className="h-5 w-5" />
                      ) : (
                        <Database className="h-5 w-5" />
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#241C21]">
                      {lang === "bn" ? mod.titleBn : mod.titleEn}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#665C62] leading-relaxed">
                      {lang === "bn" ? mod.descBn : mod.descEn}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="mt-8 rounded-[12px] border border-[#DAD1C7] bg-white p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#241C21]">
                <span className="font-semibold text-[#650039]">
                  {lang === "bn" ? "যাদের জন্য আদর্শ:" : "Ideal for:"}
                </span>
                {[
                  lang === "bn" ? "এডুকেশন ও ভিসা ফার্ম" : "Education & Visa Consultancies",
                  lang === "bn" ? "কোচিং ও এডটেক একাডেমি" : "EdTech & Coaching Academies",
                  lang === "bn" ? "রিয়েল এস্টেট ও প্রপার্টি সেলস" : "Real Estate Sales Desks",
                  lang === "bn" ? "বি২বি ও সার্ভিস এজেন্সি" : "B2B & Digital Agencies",
                ].map((tag, i) => (
                  <span
                    key={i}
                    className="rounded-[6px] bg-[#FBF6EC] border border-[#DAD1C7] px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Modular SME & Enterprise ERP */}
        <section
          id="erp-modules"
          className="py-16 sm:py-24 bg-[#FBF6EC] border-b border-[#DAD1C7]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-semibold text-[#650039]">
                  {lang === "bn"
                    ? "০২ · মডিউলার SME ও এন্টারপ্রাইজ ERP (৩ থেকে ৬ সপ্তাহ)"
                    : "02 · Unified Inventory, Accounts & HR ERP (3 to 6 Weeks)"}
                </p>
                <h2 className="brand-title text-2xl sm:text-3xl font-semibold text-[#241C21]">
                  {lang === "bn"
                    ? "ইনভেন্টরি, সাপ্লায়ার পারচেজ, একাউন্টস ও HR Payroll এক কেন্দ্রীয় সিস্টেমে যুক্ত করুন"
                    : "Connect warehouses, procurement, accounting, and payroll without bloated legacy ERP fees"}
                </h2>
                <p className="text-sm text-[#665C62] leading-relaxed">
                  {lang === "bn"
                    ? "ভারী ও জটিল রেডিমেড ERP সফটওয়্যারে অপ্রয়োজনীয় মডিউলের জন্য লাখ লাখ টাকা বার্ষিক লাইসেন্স না দিয়ে শুধুমাত্র আপনার প্রতিষ্ঠানের প্রয়োজনীয় মডিউলগুলো নিয়ে কাস্টমাইজড PostgreSQL 17 ERP তৈরি করুন।"
                    : "Skip rigid legacy ERPs that charge recurring seat licenses for bloated screens your staff never use. We architect clean, fast ERP modules around your exact chart of accounts and warehouse operations."}
                </p>

                <ul className="space-y-2 text-xs sm:text-sm text-[#241C21] pt-2">
                  {[
                    lang === "bn"
                      ? "এডমিন, ব্রাঞ্চ ম্যানেজার, একাউন্টস ও স্টোরকিপারের জন্য আলাদা পারমিশন কন্ট্রোল।"
                      : "Granular RBAC permissions for Admin, Accounts, Branch, and Warehouse staff.",
                    lang === "bn"
                      ? "ACID মানসম্পন্ন PostgreSQL 17 ট্রানজেকশন এবং অটোমেটিক ক্লাউড ব্যাকআপ।"
                      : "ACID compliant PostgreSQL 17 ledger integrity with daily encrypted backups.",
                    lang === "bn"
                      ? "Banijjo Studio ই কমার্স স্টোরফ্রন্ট ও শোরুম POS এর সাথে সরাসরি স্টক সিঙ্ক সুবিধা।"
                      : "Optional live inventory sync with Banijjo Studio e-commerce and showroom POS.",
                  ].map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#650039] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-[14px] border border-[#DAD1C7] bg-white overflow-hidden shadow-soft-xl">
                  <div className="bg-[#241C21] px-4 py-2.5 flex items-center justify-between text-xs text-white/90">
                    <div className="flex items-center gap-2">
                      <BrandThreeDots size={6} color="#FF6633" />
                      <span className="font-medium truncate">
                        NexteraX Unified ERP | Multi Warehouse, Accounts &amp; HR Suite
                      </span>
                    </div>
                  </div>
                  <img
                    src="/images/services/enterprise-erp-suite.jpg"
                    alt="NexteraX Unified ERP Software for Inventory, Accounts and HR Payroll in Bangladesh"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ERP_MODULES.map((mod, idx) => (
                <div
                  key={idx}
                  className="rounded-[12px] border border-[#DAD1C7] bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-[#FBF6EC] border border-[#DAD1C7] text-[#650039] mb-4">
                    {idx === 0 ? (
                      <Layers className="h-5 w-5" />
                    ) : idx === 1 ? (
                      <Building2 className="h-5 w-5" />
                    ) : (
                      <ShieldCheck className="h-5 w-5" />
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#241C21]">
                    {lang === "bn" ? mod.titleBn : mod.titleEn}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#665C62] leading-relaxed">
                    {lang === "bn" ? mod.descBn : mod.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 sm:py-24 bg-white border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="brand-title text-2xl sm:text-3xl font-semibold text-[#241C21] mb-8">
              {lang === "bn"
                ? "কাস্টম CRM ও ERP ডেভেলপমেন্ট সম্পর্কে সাধারণ প্রশ্নোত্তর"
                : "Frequently Asked Questions on Custom CRM and ERP Engineering"}
            </h2>

            <div className="space-y-3">
              {CRM_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-[10px] border border-[#DAD1C7] bg-[#FBF6EC]/50 overflow-hidden"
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
                      <div className="px-5 pb-5 text-xs sm:text-sm text-[#665C62] leading-relaxed bg-white border-t border-[#DAD1C7]/60 pt-3">
                        {item.a[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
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
                    ? "আপনার অফিসের বর্তমান ওয়ার্কফ্লো বুঝিয়ে লিখিত প্রপোজাল ও বাজেট নিন"
                    : "Share your current workflow for a written architecture scope and fixed quote"}
                </h2>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  {lang === "bn"
                    ? "কোনো মধ্যস্বত্বভোগী সেলস কল ছাড়াই সরাসরি আমাদের মূল ইঞ্জিনিয়ারিং টিমের সাথে কথা বলুন।"
                    : "Speak directly with Founder Towhidul Islam and our core engineering team in Dhaka."}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0 tabular-nums">
                <a
                  href={buildWhatsAppUrl(
                    "Hello NexteraX Digital, we want a written proposal and timeline for a Custom CRM / ERP build."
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
