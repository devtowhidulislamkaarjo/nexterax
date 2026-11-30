"use client";

import React, { useState } from "react";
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

export default function AboutNexteraxPage() {
  const [lang, setLang] = useState<Lang>("bn");

  return (
    <div className="min-h-screen flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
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
              href="/ecommerce-website-price-bangladesh/"
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "ই-কমার্স খরচ" : "E-Commerce Pricing"}
            </Link>
            <Link
              href="/live-store/"
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "লাইভ ডেমো" : "Live Demos"}
            </Link>
            <Link
              href="/services/"
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "সার্ভিসসমূহ" : "Services"}
            </Link>
            <Link
              href="/services/crm-erp-software/"
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "CRM ও ERP" : "CRM & ERP"}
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
                ? "NexteraX Digital ও Banijjo Studio — বাংলাদেশের ব্র্যান্ড ও প্রতিষ্ঠানের নিজস্ব প্রযুক্তি পার্টনার"
                : "NexteraX Digital & Banijjo Studio — Software You Own Outright"}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#665C62] leading-relaxed max-w-3xl">
              {lang === "bn"
                ? "আমরা বিশ্বাস করি কোনো উচ্চাকাঙ্ক্ষী ব্র্যান্ড বা প্রতিষ্ঠানের ভবিষ্যৎ স্লো প্লাগইন বা চিরস্থায়ী মাসিক SaaS ভাড়ার হাতে বন্দি থাকা উচিত নয়। ঢাকায় বসে আমরা তৈরি করি ০.৮ সেকেন্ডের Next.js 15 ই-কমার্স স্টোর (Banijjo Studio), কর্পোরেট পোর্টাল, ইন্টারনাল অফিস CRM এবং মডিউলার ERP সফটওয়্যার—১০০% ক্লায়েন্টের নিজস্ব ডোমেইন ও ডাটাবেজে।"
                : "Founded in Dhaka by Towhidul Islam, NexteraX Digital builds sub-second Next.js 15 commerce storefronts (Banijjo Studio), corporate & legal portals, private office CRMs, and modular ERP suites—deployed on your own domain and isolated PostgreSQL 17 database with 0% monthly sales commission."}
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
                Next.js 15, React 19, TypeScript, Node.js 22, PostgreSQL 17 &amp; Docker —{" "}
                {lang === "bn"
                  ? "যাতে মোবাইল ফোর-জি নেটওয়ার্কেও সাইট চোখের পলকে ওপেন হয়।"
                  : "delivering sub-second mobile performance across Bangladesh."}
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
                  ? "কোনো শেয়ার্ড ডাটাবেজ বা অর্ডারের ওপর কমিশন নেই। আপনার কাস্টমার ও ব্যবসার ডেটা শতভাগ আপনার নিয়ন্ত্রণে।"
                  : "Isolated PostgreSQL databases and custom domains owned by your business—zero recurring sales tax or per-seat lock-in."}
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
                  ? "Argon2id পাসওয়ার্ড হ্যাশিং, 2FA, AES-256-GCM API ভল্ট এবং ঢাকার কোর ইঞ্জিনিয়ারিং টিমের সরাসরি সাপোর্ট।"
                  : "Role-based staff permissions, Owner 2FA, AES-256-GCM encrypted API vaults, and direct engineer-to-founder support."}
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
                alt="Towhidul Islam — Founder & CEO, NexteraX Digital"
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
                    ? "প্রতিটি প্রজেক্টে জেনেরিক সেলস এজেন্টের বদলে আমি এবং আমাদের কোর ইঞ্জিনিয়াররা সরাসরি আপনার বিজনেস মডেল, অ্যাড ফানেল বা অফিস ওয়ার্কফ্লো বুঝে আর্কিটেকচার ডিজাইন করি।"
                    : "Every client works directly with me and our core engineers in Dhaka—from architecture discovery and live store setup to post-launch scaling."}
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
                <span>Dhaka, Bangladesh</span>
              </p>

              <div className="pt-3 flex flex-wrap gap-2">
                <Link
                  href="/ecommerce-website-price-bangladesh/"
                  className="inline-flex items-center gap-1 rounded-[6px] bg-[#FBF6EC] border border-[#DAD1C7] px-3 py-1.5 text-xs font-semibold text-[#650039]"
                >
                  <span>E-Commerce Pricing</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/services/"
                  className="inline-flex items-center gap-1 rounded-[6px] bg-[#FBF6EC] border border-[#DAD1C7] px-3 py-1.5 text-xs font-semibold text-[#650039]"
                >
                  <span>Custom Services</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#DAD1C7] bg-white py-10 text-xs text-[#665C62]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p>
            © 2026 NexteraX Digital · Banijjo Studio ·{" "}
            <span>
              Last updated: <time dateTime="2026-11-30">November 30, 2026</time>
            </span>
          </p>
          <nav className="flex flex-wrap items-center gap-4">
            <Link href="/" className="hover:text-[#650039]">
              Home
            </Link>
            <Link href="/ecommerce-website-price-bangladesh/" className="hover:text-[#650039]">
              Pricing Guide
            </Link>
            <Link href="/services/" className="hover:text-[#650039]">
              Services
            </Link>
            <Link href="/privacy/" className="hover:text-[#650039]">
              Privacy
            </Link>
            <Link href="/terms/" className="hover:text-[#650039]">
              Terms
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
