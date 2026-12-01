"use client";

import React from "react";
import Link from "next/link";
import {
  Building2,
  Check,
  Layers,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  type Lang,
} from "@/data/banijjo-data";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { SiteMainFooter } from "@/components/SiteMainFooter";
import {
  localizePath,
  SiteLanguageSwitcher,
  useSiteLanguage,
} from "@/lib/i18n-routing";

const ERP_PILLARS = [
  {
    icon: Layers,
    titleBn: "মাল্টি ওয়্যারহাউজ ইনভেন্টরি, ব্যাচ ও পারচেজ অর্ডার",
    titleEn: "Multi Warehouse Stock, Batch Tracking and Procurement",
    descBn:
      "একাধিক গোডাউন, ফ্যাক্টরি বা শোরুমের তাৎক্ষণিক স্টক ট্রান্সফার, সাপ্লায়ার লেজার, লো স্টক রিঅর্ডার অ্যালার্ট এবং ড্যামেজ বা রিটার্ন অডিট লগ এক প্যানেলেই নিয়ন্ত্রণ করুন।",
    descEn:
      "Track raw materials and finished stock across warehouses and showrooms with purchase order approvals, supplier payables, batch expiry dates, and reorder alerts.",
  },
  {
    icon: Building2,
    titleBn: "ডাবল এন্ট্রি একাউন্টস, ভ্যাট চালান ও লাভ ক্ষতির রিপোর্ট",
    titleEn: "Double Entry Accounting, Billing and Branch Profit Reports",
    descBn:
      "ভাউচার অ্যাপ্রুভাল, ব্যাংক ও এমএফএস রিকনসিলিয়েশন, কাস্টমার ইনভয়েসিং এবং শাখাভিত্তিক মাসিক আয় ও ব্যয়ের পূর্ণাঙ্গ ব্যালেন্স শিট রিপোর্ট তৈরি করুন।",
    descEn:
      "Manage a complete chart of accounts, voucher workflows, bank and bKash reconciliation, VAT challans, and real time branch level profit and loss statements.",
  },
  {
    icon: ShieldCheck,
    titleBn: "কর্মীদের হাজিরা, ছুটি ও মাসিক HR Payroll মডিউল",
    titleEn: "Attendance, Leave Management and Monthly HR Payroll",
    descBn:
      "অফিস ও ফিল্ড টিমের উপস্থিতি, লোন ও অ্যাডভান্স সমন্বয়, সেলস কমিশন এবং এক ক্লিকে মাসিক স্যালারি শিট তৈরির সুবিধা একই সিস্টেমে সংযুক্ত থাকে।",
    descEn:
      "Manage staff attendance, leave approvals, salary advances, sales incentives, and automated monthly payroll sheets inside the same unified system.",
  },
];

export function ErpSoftwareView({ initialLang = "bn" }: { initialLang?: Lang }) {
  const [lang, setLang] = useSiteLanguage(initialLang);

  return (
    <div className="min-h-screen flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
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
              {lang === "bn" ? "অফিস ও সেলস CRM" : "Office CRM"}
            </Link>
            <Link
              href={localizePath("/services/corporate-website/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "কর্পোরেট ওয়েব" : "Corporate Web"}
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
                "Hello NexteraX Digital, we want to discuss a Custom Modular ERP Software build for our organization."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#FF6633]" strokeWidth={1.75} />
              <span>{lang === "bn" ? "ERP ডেমো বুক করুন" : "Book ERP Demo"}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-12 sm:py-20 border-b border-[#DAD1C7] bg-[#FBF6EC]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <nav
                aria-label="Breadcrumb"
                className="text-xs text-[#665C62] flex items-center gap-2"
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
                  {lang === "bn" ? "ইআরপি সফটওয়্যার" : "ERP Software"}
                </span>
              </nav>

              <p className="text-xs font-semibold text-[#650039]">
                {lang === "bn"
                  ? "ACID PostgreSQL 17 · ০% প্রতি ইউজার মাসিক ভাড়া · ৩ থেকে ৬ সপ্তাহে ডেলিভারি"
                  : "ACID PostgreSQL 17 · 0% Per Seat Monthly Rent · 3 to 6 Weeks Delivery"}
              </p>

              <h1 className="brand-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.18] text-[#241C21]">
                {lang === "bn"
                  ? "বাংলাদেশে কাস্টম মডিউলার ERP সফটওয়্যার ডেভেলপমেন্ট কোম্পানি"
                  : "Custom Modular ERP Software Development Company in Bangladesh"}
              </h1>

              <p className="text-sm sm:text-base text-[#665C62] leading-relaxed">
                {lang === "bn"
                  ? "ম্যানুফ্যাকচারিং, হোলসেল ডিস্ট্রিবিউশন, ইমপোর্ট ও এক্সপোর্ট এবং মাল্টি ব্রাঞ্চ রিটেইল প্রতিষ্ঠানের ইনভেন্টরি, সাপ্লায়ার পারচেজ, ডাবল এন্ট্রি একাউন্টস ও HR Payroll এক কেন্দ্রীয় সিস্টেমে সংযুক্ত করুন। এতে প্রতি ইউজার অনুযায়ী কোনো বার্ষিক লাইসেন্স ফি গুনতে হয় না।"
                  : "Unify multi warehouse inventory, supplier procurement, double entry accounting, and HR payroll inside one fast web ERP owned completely by your company, with zero recurring per user seat fees."}
              </p>

              <ul className="space-y-2 text-xs sm:text-sm text-[#241C21] pt-1">
                {[
                  lang === "bn"
                    ? "শাখা ও বিভাগ অনুযায়ী Role Based Access Control এবং ওনার টু ফ্যাক্টর সিকিউরিটি।"
                    : "Department and branch Role Based Access Control paired with Owner two factor security.",
                  lang === "bn"
                    ? "Banijjo Studio ই কমার্স স্টোরফ্রন্ট ও শোরুম POS এর সাথে সরাসরি স্টক সিঙ্ক সুবিধা।"
                    : "Optional real time inventory sync with your showroom POS and e-commerce storefront.",
                  lang === "bn"
                    ? "শতভাগ নিজস্ব সার্ভার ও ডাটাবেজ মালিকানা এবং অডিট প্রস্তুত ফিন্যান্সিয়াল রিপোর্ট এক্সপোর্ট।"
                    : "Full isolated database ownership with immutable financial audit trails and exports.",
                ].map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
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
                      NexteraX Unified ERP | Inventory, Accounts &amp; HR Payroll
                    </span>
                  </div>
                </div>
                <img
                  src="/images/services/enterprise-erp-suite.jpg"
                  alt="NexteraX Unified ERP Software for Inventory, Accounts and HR in Bangladesh"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-white border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ERP_PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC]/70 p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-[8px] bg-white border border-[#DAD1C7] text-[#650039] mb-4">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="text-base sm:text-lg font-semibold text-[#241C21]">
                      {lang === "bn" ? item.titleBn : item.titleEn}
                    </h2>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#665C62] leading-relaxed">
                      {lang === "bn" ? item.descBn : item.descEn}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#241C21]">
                  {lang === "bn"
                    ? "পূর্ণাঙ্গ ERP সিস্টেমের বদলে শুধু সেলস টিম ও লিড ফলোআপের জন্য অফিস CRM খুঁজছেন?"
                    : "Need a focused Sales and Admission Lead Pipeline CRM instead of a full ERP?"}
                </p>
                <p className="mt-1 text-xs text-[#665C62]">
                  {lang === "bn"
                    ? "আমাদের FluentLearner CRM আর্কিটেকচার ও ইন্টারনাল অফিস CRM সার্ভিস পেজটি দেখুন।"
                    : "Explore our dedicated Internal Office and Sales CRM page featuring FluentLearner CRM."}
                </p>
              </div>
              <Link
                href={localizePath("/services/crm-erp-software/", lang)}
                className="rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2.5 text-xs font-semibold text-white shrink-0"
              >
                {lang === "bn" ? "অফিস ও সেলস CRM দেখুন →" : "Office & Sales CRM →"}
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
                    ? "আপনার প্রতিষ্ঠানের প্রয়োজনীয় মডিউল অনুযায়ী মাইলস্টোন প্ল্যান ও বাজেট নিন"
                    : "Request a modular ERP scope and fixed milestone proposal"}
                </h2>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0 tabular-nums">
                <a
                  href={buildWhatsAppUrl(
                    "Hello NexteraX Digital, please share a modular ERP scope & consultation."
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
