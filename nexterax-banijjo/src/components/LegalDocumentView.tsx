"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Home,
  Menu,
  MessageCircle,
  Shirt,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Sprout,
  X,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  type Lang,
} from "@/data/banijjo-data";
import {
  POLICY_DOCUMENTS,
  POLICY_NAV_ITEMS,
  type PolicySlug,
} from "@/data/policy-compliance-data";
import type { PresetCode } from "@/data/live-store-presets";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { openCookieSettingsModal } from "@/components/CookieConsentBanner";

const LIVE_DEMO_LINKS: {
  code: PresetCode;
  icon: React.ElementType;
  bn: string;
  en: string;
  subBn: string;
  subEn: string;
}[] = [
  {
    code: "food",
    icon: Sprout,
    bn: "অর্গানিক ফুড শপ",
    en: "Organic food shop",
    subBn: "মধু, ঘি ও নিত্যপ্রয়োজনীয় পণ্য",
    subEn: "Honey, ghee & groceries",
  },
  {
    code: "fashion",
    icon: Shirt,
    bn: "পোশাক ও বুটিক শপ",
    en: "Clothing & boutique",
    subBn: "সাইজ ভ্যারিয়েন্ট ও কালেকশন",
    subEn: "Sizes & seasonal collections",
  },
  {
    code: "cosmetics",
    icon: Sparkles,
    bn: "স্কিনকেয়ার ও বিউটি শপ",
    en: "Skincare & beauty",
    subBn: "সিরাম, শেড ও কুপন অর্ডার",
    subEn: "Shades, routines & coupons",
  },
  {
    code: "tech",
    icon: Cpu,
    bn: "আইটি ও গ্যাজেট শপ",
    en: "IT, tech & gadgets",
    subBn: "ইয়ারবাডস, ওয়াচ ও পিসি গিয়ার",
    subEn: "Specs, variants & warranty",
  },
  {
    code: "supershop",
    icon: ShoppingCart,
    bn: "সুপার শপ ও ডেইলি মার্ট",
    en: "Super shop & daily mart",
    subBn: "মাসের বাজার ও ৬০-মিনিট ডেলিভারি",
    subEn: "60-min express grocery cart",
  },
  {
    code: "electronics",
    icon: Home,
    bn: "হোম ও কিচেন অ্যাপ্লায়েন্স",
    en: "Home & appliances",
    subBn: "কফি মেকার, ব্লেন্ডার ও হোম গিয়ার",
    subEn: "Smart kitchen & living gear",
  },
];

export function LegalDocumentView({ slug }: { slug: PolicySlug }) {
  const [lang, setLang] = useState<Lang>("bn");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [liveStoreDropdownOpen, setLiveStoreDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const doc = POLICY_DOCUMENTS[slug];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLiveStoreDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLiveStoreDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const generalInquiryUrl = buildWhatsAppUrl(
    "Hello NexteraX Digital, I have a question regarding your platform terms and policy compliance."
  );

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
      {/* Branded Header Consistent Across Site */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-[#DAD1C7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 h-[72px]">
          <Link
            href="/"
            aria-label="Banijjo Studio Home"
            className="flex items-center py-2 shrink-0"
          >
            <img
              src="/banijjo-logo-horizontal.png"
              alt="Banijjo Studio"
              className="h-9 sm:h-10 w-auto min-w-[144px] object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium text-[#241C21]">
            <Link
              href="/#features"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "ফিচারসমূহ" : "Capabilities"}
            </Link>
            <Link
              href="/#presets"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "ব্র্যান্ড থিম" : "Themes"}
            </Link>

            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setLiveStoreDropdownOpen(!liveStoreDropdownOpen)}
                className="inline-flex items-center gap-1 whitespace-nowrap hover:text-[#650039] transition-colors py-1"
              >
                <span>{lang === "bn" ? "লাইভ ডেমো" : "Live demo"}</span>
                <ChevronDown
                  strokeWidth={1.5}
                  className={`h-4 w-4 text-[#665C62] transition-transform duration-200 ${
                    liveStoreDropdownOpen ? "rotate-180 text-[#650039]" : ""
                  }`}
                />
              </button>

              {liveStoreDropdownOpen && (
                <div className="absolute left-0 mt-3 w-80 rounded-[12px] border border-[#DAD1C7] bg-white p-2 shadow-lg z-50 space-y-1 animate-panel-reveal">
                  {LIVE_DEMO_LINKS.map((item) => {
                    const ItemIcon = item.icon;
                    return (
                      <Link
                        key={item.code}
                        href={`/live-store/${item.code}/`}
                        onClick={() => setLiveStoreDropdownOpen(false)}
                        className="w-full flex items-center justify-between rounded-[8px] px-3 py-2 text-left hover:bg-[#FBF6EC] transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <ItemIcon
                            strokeWidth={1.5}
                            className="h-4 w-4 text-[#665C62] group-hover:text-[#650039] transition-colors shrink-0"
                          />
                          <div>
                            <div className="text-xs font-semibold text-[#241C21] whitespace-nowrap">
                              {lang === "bn" ? item.bn : item.en}
                            </div>
                            <div className="text-[11px] text-[#665C62] whitespace-nowrap">
                              {lang === "bn" ? item.subBn : item.subEn}
                            </div>
                          </div>
                        </div>
                        <ArrowRight
                          strokeWidth={1.5}
                          className="h-4 w-4 text-[#665C62] group-hover:text-[#650039] shrink-0"
                        />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link
              href="/#our-work"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "আমাদের কাজ" : "Our work"}
            </Link>
            <Link
              href="/#pricing"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "প্রাইসিং" : "Pricing"}
            </Link>
            <Link
              href="/services/"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "অন্যান্য সার্ভিস" : "Services"}
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="inline-flex items-center rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] p-1 text-xs font-medium shrink-0">
              <button
                type="button"
                onClick={() => setLang("bn")}
                className={`rounded-[4px] px-3 py-1 whitespace-nowrap transition-colors duration-150 ${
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
                className={`rounded-[4px] px-3 py-1 whitespace-nowrap transition-colors duration-150 ${
                  lang === "en"
                    ? "bg-white text-[#650039] font-semibold"
                    : "text-[#665C62] hover:text-[#241C21]"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href="/#order-now"
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors duration-150"
            >
              <span>
                {lang === "bn" ? "ব্র্যান্ড লঞ্চ করুন" : "Launch your brand"}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] p-2 text-[#241C21] shrink-0"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#DAD1C7] bg-white px-4 py-4 space-y-3 text-sm font-medium shadow-lg">
            <div className="space-y-1">
              {POLICY_NAV_ITEMS.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-[6px] px-3 py-2 ${
                    item.slug === slug
                      ? "bg-[#F6EBF1] font-semibold text-[#650039]"
                      : "text-[#241C21] hover:bg-[#FBF6EC]"
                  }`}
                >
                  {item.label[lang]}
                </Link>
              ))}
            </div>
            <div className="border-t border-[#DAD1C7] pt-3 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-[6px] px-3 py-2 text-[#665C62] hover:text-[#241C21]"
              >
                {lang === "bn" ? "হোম পেজে ফিরুন" : "Back to home"}
              </Link>
              <Link
                href="/services/"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-[6px] px-3 py-2 text-[#665C62] hover:text-[#241C21]"
              >
                {lang === "bn" ? "অন্যান্য সার্ভিস" : "Custom services"}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Policy Cross-Navigation Strip & Document Header */}
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-[#DAD1C7] bg-[#FBF6EC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
            {/* 4-Policy Switcher Bar */}
            <nav
              aria-label="Legal and compliance documents"
              className="inline-flex flex-wrap gap-1 rounded-[12px] border border-[#DAD1C7] bg-white p-1"
            >
              {POLICY_NAV_ITEMS.map((item) => {
                const active = item.slug === slug;
                return (
                  <Link
                    key={item.slug}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-[8px] px-4 py-2 text-xs font-medium transition-colors duration-150 ${
                      active
                        ? "bg-[#650039] text-white font-semibold"
                        : "text-[#665C62] hover:text-[#241C21] hover:bg-[#FBF6EC]"
                    }`}
                  >
                    {item.label[lang]}
                  </Link>
                );
              })}
            </nav>

            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-medium text-[#650039]">
                {doc.eyebrow[lang]}
              </p>
              <h1 className="brand-title text-2xl sm:text-4xl font-semibold text-[#241C21] leading-tight">
                {doc.title[lang]}
              </h1>
              <p className="text-sm sm:text-base text-[#665C62] leading-relaxed">
                {doc.summary[lang]}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#665C62] tabular-nums">
                <span>
                  {lang === "bn" ? "কার্যকর তারিখ: " : "Effective date: "}
                  <strong className="font-medium text-[#241C21]">
                    {doc.effectiveDate[lang]}
                  </strong>
                </span>
                <span>
                  {lang === "bn" ? "সর্বশেষ হালনাগাদ: " : "Last updated: "}
                  <strong className="font-medium text-[#241C21]">
                    {doc.lastUpdated[lang]}
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Two-Column Policy Body */}
        <section className="py-12 sm:py-16 bg-white border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Sticky Table of Contents */}
              <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC] p-6 space-y-4">
                <div className="text-xs font-semibold text-[#241C21]">
                  {lang === "bn" ? "সূচিপত্র" : "Contents"}
                </div>
                <ol className="space-y-2 text-xs">
                  {doc.sections.map((sec) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className="flex items-baseline gap-3 text-[#665C62] hover:text-[#650039] transition-colors"
                      >
                        <span className="font-medium text-[#241C21] tabular-nums shrink-0">
                          {sec.number}
                        </span>
                        <span className="leading-snug">{sec.heading[lang]}</span>
                      </a>
                    </li>
                  ))}
                </ol>

                <div className="pt-3 border-t border-[#DAD1C7]">
                  <button
                    type="button"
                    onClick={openCookieSettingsModal}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-4 py-2 text-xs font-medium text-[#241C21] hover:text-[#650039] transition-colors duration-150"
                  >
                    <SlidersHorizontal
                      className="h-4 w-4 text-[#665C62]"
                      strokeWidth={1.5}
                    />
                    <span>
                      {lang === "bn"
                        ? "কুকি পছন্দ পরিবর্তন করুন"
                        : "Manage cookie preferences"}
                    </span>
                  </button>
                </div>
              </aside>

              {/* Right Clauses */}
              <div className="lg:col-span-8 divide-y divide-[#DAD1C7]">
                {doc.sections.map((sec) => (
                  <article
                    key={sec.id}
                    id={sec.id}
                    className="py-8 first:pt-0 last:pb-0 scroll-mt-24 space-y-4"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-xs font-semibold text-[#650039] tabular-nums">
                        {sec.number}
                      </span>
                      <h2 className="text-lg sm:text-xl font-semibold text-[#241C21]">
                        {sec.heading[lang]}
                      </h2>
                    </div>

                    <div className="space-y-3 text-sm sm:text-[15px] text-[#241C21]/90 leading-relaxed">
                      {sec.paragraphs[lang].map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    {sec.bullets && (
                      <ul className="space-y-2 pt-1 pl-4 list-disc text-xs sm:text-sm text-[#665C62] leading-relaxed">
                        {sec.bullets[lang].map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}

                {/* Official Compliance Contact Box */}
                <div className="pt-8 mt-8">
                  <div className="rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC] p-6 space-y-2 text-xs sm:text-sm">
                    <div className="font-semibold text-[#241C21]">
                      {lang === "bn"
                        ? "লিগ্যাল ও প্রাইভেসি যোগাযোগ (Official Compliance Contact)"
                        : "Official legal & privacy contact"}
                    </div>
                    <p className="text-[#665C62] leading-relaxed">
                      NexteraX Digital · Banijjo Studio — Dhaka, Bangladesh
                    </p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 tabular-nums font-medium">
                      <a
                        href={`mailto:${EMAIL_ADDRESS}`}
                        className="text-[#650039] hover:underline"
                      >
                        {EMAIL_ADDRESS}
                      </a>
                      <a
                        href={generalInquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#241C21] hover:text-[#650039]"
                      >
                        WhatsApp: {PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Consistent Brand Footer */}
      <footer className="border-t border-[#DAD1C7] bg-white pt-16 pb-10 text-xs text-[#665C62]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#DAD1C7]">
            <div className="md:col-span-4 space-y-4">
              <img
                src="/banijjo-logo-horizontal.png"
                alt="Banijjo Studio"
                className="h-8 sm:h-9 w-auto object-contain"
              />
              <p className="text-xs text-[#665C62] leading-relaxed max-w-sm">
                {lang === "bn"
                  ? "নতুন প্রজন্মের D2C ব্র্যান্ড ও মার্চেন্টদের জন্য তৈরি হাই-পারফরম্যান্স ই-কমার্স ইঞ্জিন। শুধু পেজ নয়, নিজের ব্র্যান্ড গড়ুন।"
                  : "Single-brand Next.js 15 commerce platform and custom software engineered in Dhaka by NexteraX Digital."}
              </p>
              <BrandThreeDots size={6} color="#FF6633" />
            </div>

            <div className="md:col-span-2 space-y-2">
              <div className="font-semibold text-[#241C21]">
                {lang === "bn" ? "প্ল্যাটফর্ম" : "Platform"}
              </div>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="hover:text-[#650039]">
                    {lang === "bn" ? "হোম পেজ" : "Home"}
                  </Link>
                </li>
                <li>
                  <Link href="/#features" className="hover:text-[#650039]">
                    {lang === "bn" ? "ফিচারসমূহ" : "Capabilities"}
                  </Link>
                </li>
                <li>
                  <Link href="/#pricing" className="hover:text-[#650039]">
                    {lang === "bn" ? "প্রাইসিং" : "Pricing"}
                  </Link>
                </li>
                <li>
                  <Link href="/services/" className="hover:text-[#650039]">
                    {lang === "bn" ? "অন্যান্য সার্ভিস" : "Other services"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2">
              <div className="font-semibold text-[#241C21]">
                {lang === "bn" ? "নীতিমালা ও কমপ্লায়েন্স" : "Legal & policies"}
              </div>
              <ul className="space-y-2">
                {POLICY_NAV_ITEMS.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={item.href}
                      className={
                        item.slug === slug
                          ? "font-semibold text-[#650039]"
                          : "hover:text-[#650039]"
                      }
                    >
                      {item.label[lang]}
                    </Link>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={openCookieSettingsModal}
                    className="hover:text-[#650039] text-left"
                  >
                    {lang === "bn" ? "কুকি সেটিংস" : "Cookie settings"}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2 tabular-nums">
              <div className="font-semibold text-[#241C21]">
                {lang === "bn" ? "যোগাযোগ" : "Contact"}
              </div>
              <p>
                <a
                  href={generalInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#650039] hover:underline"
                >
                  WhatsApp: {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="hover:text-[#241C21]"
                >
                  {EMAIL_ADDRESS}
                </a>
              </p>
              <p className="text-[#665C62]">
                NexteraX Digital · Dhaka, Bangladesh
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[#665C62]">
            <span>
              © {new Date().getFullYear()} Banijjo Studio — A NexteraX Digital
              Product.
            </span>
            <span>Merchant commerce / Bangladesh</span>
          </div>
        </div>
      </footer>

      <a
        href={generalInquiryUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="surface-dark fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-3 text-xs sm:text-sm font-medium text-white shadow-lg transition-colors duration-150"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
        <span className="hidden sm:inline">
          {lang === "bn" ? "WhatsApp-এ কথা বলুন" : "Chat on WhatsApp"}
        </span>
      </a>
    </div>
  );
}
