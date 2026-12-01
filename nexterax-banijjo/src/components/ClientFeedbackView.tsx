"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import { buildWhatsAppUrl, type Lang } from "@/data/banijjo-data";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { ClientFeedbackNativeForm } from "@/components/ClientFeedbackNativeForm";
import { SiteMainFooter } from "@/components/SiteMainFooter";
import {
  localizePath,
  SiteLanguageSwitcher,
  useSiteLanguage,
} from "@/lib/i18n-routing";

export function ClientFeedbackView({ initialLang = "bn" }: { initialLang?: Lang }) {
  const [lang, setLang] = useSiteLanguage(initialLang);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const photoWhatsAppUrl = buildWhatsAppUrl(
    "Hello NexteraX Digital, I just submitted my project feedback form and want to share my profile photo / logo for the website testimonial."
  );

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
      {/* Branded Header */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-[#DAD1C7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 h-[72px]">
          <Link
            href={localizePath("/", lang)}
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
              href={localizePath("/", lang)}
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "হোম পেজ" : "Home"}
            </Link>
            <Link
              href={localizePath("/services/", lang)}
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "সার্ভিসসমূহ" : "Services"}
            </Link>
            <Link
              href={localizePath("/services/#our-work", lang)}
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "আমাদের কাজ" : "Live Work"}
            </Link>
            <Link
              href={localizePath("/feedback/", lang)}
              aria-current="page"
              className="whitespace-nowrap font-semibold text-[#650039] border-b-2 border-[#650039] py-1"
            >
              {lang === "bn" ? "ক্লায়েন্ট ফিডব্যাক" : "Client Feedback"}
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <SiteLanguageSwitcher lang={lang} onSelectLang={setLang} />

            <Link
              href={localizePath("/services/", lang)}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors duration-150"
            >
              <span>
                {lang === "bn" ? "সার্ভিসসমূহ দেখুন" : "Explore Services"}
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
          <div className="lg:hidden border-t border-[#DAD1C7] bg-white px-4 py-4 space-y-2 text-sm font-medium shadow-lg">
            <Link
              href={localizePath("/services/", lang)}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-[6px] px-3 py-2 text-[#241C21] hover:bg-[#FBF6EC]"
            >
              {lang === "bn" ? "সার্ভিসসমূহ দেখুন" : "Back to Services"}
            </Link>
            <Link
              href={localizePath("/", lang)}
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-[6px] px-3 py-2 text-[#241C21] hover:bg-[#FBF6EC]"
            >
              {lang === "bn" ? "হোম পেজ" : "Home"}
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Page Intro */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <Link
                href={localizePath("/services/#client-reviews", lang)}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#650039] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                <span>
                  {lang === "bn"
                    ? "সার্ভিস ও রিভিউ সেকশনে ফিরুন"
                    : "Back to Services & Reviews"}
                </span>
              </Link>

              <h1 className="brand-title text-2xl sm:text-4xl font-semibold text-[#241C21] leading-tight">
                {lang === "bn"
                  ? "আপনার প্রজেক্টের অভিজ্ঞতা আমাদের সাথে শেয়ার করুন"
                  : "Share Your Project Review With Our Team"}
              </h1>

              <p className="text-sm sm:text-base text-[#665C62] leading-relaxed">
                {lang === "bn"
                  ? "NexteraX Digital এর সাথে আপনার ওয়েবসাইট, পোর্টফোলিও, ই কমার্স স্টোর, সিআরএম বা ইআরপি প্রজেক্টের কাজের অভিজ্ঞতা সংক্ষিপ্তভাবে নিচের ফর্মে লিখে জানান।"
                  : "Tell us briefly how your website, portfolio, storefront, CRM, or ERP project went. Filling out the form takes less than two minutes."}
              </p>
            </div>

            <a
              href={photoWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-4 py-3 text-xs sm:text-sm font-medium text-[#241C21] transition-colors duration-150 shrink-0"
            >
              <MessageCircle className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
              <span>
                {lang === "bn"
                  ? "WhatsApp এ ছবি বা লোগো পাঠান"
                  : "Send Photo or Logo on WhatsApp"}
              </span>
            </a>
          </div>

          {/* Quick Helpful Strip */}
          <div className="rounded-[12px] border border-[#DAD1C7] bg-white p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#665C62]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="inline-flex items-center gap-2 text-[#241C21] font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
                {lang === "bn"
                  ? "কোনো লগইন ছাড়াই ১ থেকে ২ মিনিটে পূরণ করা যায়"
                  : "No login required · takes 1 to 2 minutes"}
              </span>
              <span className="inline-flex items-center gap-2 text-[#241C21] font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
                {lang === "bn"
                  ? "বাংলা বা ইংরেজি যেকোনো ভাষায় লিখতে পারেন"
                  : "Write in Bangla or English"}
              </span>
            </div>

            <span className="text-[#665C62]">
              NexteraX Digital · Banijjo Studio
            </span>
          </div>

          {/* Native Custom Feedback Form Frame */}
          <div className="rounded-[16px] border border-[#DAD1C7] bg-white overflow-hidden">
            <div className="bg-[#241C21] px-4 sm:px-6 py-3 flex items-center justify-between gap-3 text-xs text-white">
              <div className="flex items-center gap-3 min-w-0">
                <BrandThreeDots size={6} color="#FF6633" />
                <span className="font-medium truncate text-white/90">
                  {lang === "bn"
                    ? "ক্লায়েন্ট ফিডব্যাক ও প্রজেক্ট রিভিউ ফর্ম"
                    : "Client Feedback & Project Review"}
                </span>
              </div>

              <span className="text-[11px] font-mono text-white/75 shrink-0">
                nexterax-digital.com/feedback
              </span>
            </div>

            <ClientFeedbackNativeForm lang={lang} showBanner={true} />
          </div>
        </div>
      </main>

      <SiteMainFooter lang={lang} />
    </div>
  );
}
