"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Database,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  EMAIL_ADDRESS,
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

export function AboutNexteraxView({ initialLang = "bn" }: { initialLang?: Lang }) {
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
              href={localizePath("/ecommerce-website-price-bangladesh/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "ই কমার্স খরচ" : "E-Commerce Pricing"}
            </Link>
            <Link
              href={localizePath("/live-store/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "লাইভ ডেমো" : "Live Demos"}
            </Link>
            <Link
              href={localizePath("/services/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "সার্ভিসসমূহ" : "Services"}
            </Link>
            <Link
              href={localizePath("/services/crm-erp-software/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "CRM ও ERP" : "CRM & ERP"}
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <SiteLanguageSwitcher lang={lang} onSelectLang={setLang} />

            <a
              href={buildWhatsAppUrl(
                "Hello Towhidul & NexteraX Digital team, I visited your About page and would like to discuss a project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#FF6633]" strokeWidth={1.75} />
              <span>{lang === "bn" ? "যোগাযোগ করুন" : "Contact Team"}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-14 sm:py-20 border-b border-[#DAD1C7] bg-[#FBF6EC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold text-[#650039]">
              {lang === "bn"
                ? "আমাদের পরিচয় ও ইঞ্জিনিয়ারিং নীতি · ঢাকা, বাংলাদেশ"
                : "Who We Are & How We Engineer · Dhaka, Bangladesh"}
            </p>
            <h1 className="brand-display mt-3 text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[#241C21]">
              {lang === "bn"
                ? "NexteraX Digital ও Banijjo Studio: বাংলাদেশের ব্র্যান্ড ও প্রতিষ্ঠানের নিজস্ব প্রযুক্তি পার্টনার"
                : "NexteraX Digital and Banijjo Studio: Custom Software You Own Outright"}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#665C62] leading-relaxed max-w-3xl">
              {lang === "bn"
                ? "আমরা বিশ্বাস করি কোনো উচ্চাকাঙ্ক্ষী ব্র্যান্ড বা প্রতিষ্ঠানের ভবিষ্যৎ ধীরগতির প্লাগইন কিংবা চিরস্থায়ী মাসিক ভাড়ার সফটওয়্যারের হাতে বন্দি থাকা উচিত নয়। ঢাকায় বসে আমরা তৈরি করি দ্রুতগতির Next.js 15 ই কমার্স স্টোর Banijjo Studio, কর্পোরেট পোর্টাল, ইন্টারনাল অফিস CRM এবং মডিউলার ERP সফটওয়্যার, যা শতভাগ ক্লায়েন্টের নিজস্ব ডোমেইন ও ডাটাবেজে পরিচালিত হয়।"
                : "Founded in Dhaka by Towhidul Islam, NexteraX Digital builds fast Next.js 15 commerce storefronts through Banijjo Studio alongside corporate portals, private office CRMs, and modular ERP suites deployed on your own domain and isolated PostgreSQL 17 database with zero monthly sales commission."}
            </p>
          </div>
        </section>

        {/* Engineering Pillars */}
        <section className="py-16 bg-white border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC]/70 p-6">
              <Code2 className="h-5 w-5 text-[#650039] mb-3" />
              <h2 className="text-base font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "আধুনিক প্রোডাকশন স্ট্যাক"
                  : "Compiled Modern Stack"}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#665C62] leading-relaxed">
                {lang === "bn"
                  ? "আমরা Next.js 15, React 19, TypeScript, Node.js 22, PostgreSQL 17 এবং Docker ব্যবহার করি, যাতে মোবাইল ফোরজি নেটওয়ার্কেও আপনার ওয়েবসাইট চোখের পলকে খুলে যায়।"
                  : "We engineer with Next.js 15, React 19, TypeScript, Node.js 22, PostgreSQL 17, and Docker to deliver fast mobile performance across Bangladesh."}
              </p>
            </div>

            <div className="rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC]/70 p-6">
              <Database className="h-5 w-5 text-[#650039] mb-3" />
              <h2 className="text-base font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "১০০% মালিকানা ও ০% কমিশন"
                  : "100% Asset Ownership"}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#665C62] leading-relaxed">
                {lang === "bn"
                  ? "আমাদের সিস্টেমে কোনো শেয়ার্ড ডাটাবেজ বা বিক্রয়ের ওপর কমিশন নেই। আপনার কাস্টমার তালিকা ও ব্যবসার সকল ডেটা শতভাগ আপনার নিজের নিয়ন্ত্রণে থাকে।"
                  : "Every client receives an isolated PostgreSQL database and custom domain owned by their company with zero recurring sales commission or per user lock in."}
              </p>
            </div>

            <div className="rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC]/70 p-6">
              <ShieldCheck className="h-5 w-5 text-[#650039] mb-3" />
              <h2 className="text-base font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "নিরাপত্তা ও দীর্ঘমেয়াদী সাপোর্ট"
                  : "Enterprise Security & Support"}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#665C62] leading-relaxed">
                {lang === "bn"
                  ? "Argon2id পাসওয়ার্ড হ্যাশিং, টু ফ্যাক্টর সিকিউরিটি, এনক্রিপ্টেড এপিআই ভল্ট এবং ঢাকার মূল ইঞ্জিনিয়ারিং টিমের সরাসরি টেকনিক্যাল সাপোর্ট আমরা নিশ্চিত করি।"
                  : "We protect your operations with role based staff permissions, Owner two factor security, encrypted API vaults, and direct support from our core engineers in Dhaka."}
              </p>
            </div>
          </div>
        </section>

        {/* Founder & Verified Contact */}
        <section className="py-16 bg-[#FBF6EC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 rounded-[14px] border border-[#DAD1C7] bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-6">
              <img
                src="/towhidul-islam-founder.png"
                alt="Towhidul Islam, Founder and CEO of NexteraX Digital"
                className="h-24 w-24 rounded-[12px] object-cover border border-[#DAD1C7] shrink-0"
              />
              <div className="space-y-2.5">
                <BrandThreeDots size={6} color="#FF6633" />
                <h2 className="text-xl font-semibold text-[#241C21]">
                  Towhidul Islam
                </h2>
                <p className="text-xs font-semibold text-[#650039]">
                  Founder &amp; CEO · NexteraX Digital &amp; Banijjo Studio
                </p>
                <p className="text-xs sm:text-sm text-[#665C62] leading-relaxed">
                  {lang === "bn"
                    ? "প্রতিটি প্রজেক্টে সাধারণ সেলস এজেন্টের বদলে আমি এবং আমাদের মূল ইঞ্জিনিয়াররা সরাসরি আপনার বিজনেস মডেল, অ্যাড ফানেল ও অফিস ওয়ার্কফ্লো বুঝে সিস্টেম আর্কিটেকচার তৈরি করি।"
                    : "Every client works directly with me and our core engineers in Dhaka from initial architecture planning and live store setup through long term scaling."}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[14px] border border-[#DAD1C7] bg-white p-6 sm:p-8 space-y-3 text-xs sm:text-sm tabular-nums">
              <h3 className="text-base font-semibold text-[#241C21]">
                {lang === "bn" ? "সরাসরি যোগাযোগ" : "Verified Contact Details"}
              </h3>
              <p className="flex items-center gap-2.5 text-[#241C21]">
                <Phone className="h-4 w-4 text-[#650039]" />
                <a href={`tel:+${WHATSAPP_NUMBER}`} className="hover:underline font-medium">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-[#241C21]">
                <Mail className="h-4 w-4 text-[#650039]" />
                <a href={`mailto:${EMAIL_ADDRESS}`} className="hover:underline">
                  {EMAIL_ADDRESS}
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-[#665C62]">
                <MapPin className="h-4 w-4 text-[#650039]" />
                <span>{lang === "bn" ? "ঢাকা, বাংলাদেশ" : "Dhaka, Bangladesh"}</span>
              </p>

              <div className="pt-3 flex flex-wrap gap-2">
                <Link
                  href={localizePath("/ecommerce-website-price-bangladesh/", lang)}
                  className="inline-flex items-center gap-1 rounded-[6px] bg-[#FBF6EC] border border-[#DAD1C7] px-3 py-1.5 text-xs font-semibold text-[#650039]"
                >
                  <span>{lang === "bn" ? "ই কমার্স খরচ" : "E-Commerce Pricing"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={localizePath("/services/", lang)}
                  className="inline-flex items-center gap-1 rounded-[6px] bg-[#FBF6EC] border border-[#DAD1C7] px-3 py-1.5 text-xs font-semibold text-[#650039]"
                >
                  <span>{lang === "bn" ? "কাস্টম সার্ভিস" : "Custom Services"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteMainFooter lang={lang} />
    </div>
  );
}
