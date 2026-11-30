"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  type Lang,
} from "@/data/banijjo-data";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { ClientFeedbackNativeForm } from "@/components/ClientFeedbackNativeForm";
import { openCookieSettingsModal } from "@/components/CookieConsentBanner";

export default function ClientFeedbackPage() {
  const [lang, setLang] = useState<Lang>("bn");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const photoWhatsAppUrl = buildWhatsAppUrl(
    "Hello NexteraX Digital, I just submitted my project feedback form and want to share my profile photo / logo for the website testimonial."
  );

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
      {/* Branded Header */}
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
              href="/"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "হোম পেজ" : "Home"}
            </Link>
            <Link
              href="/services/"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "সার্ভিসসমূহ" : "Services"}
            </Link>
            <Link
              href="/services/#our-work"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "আমাদের কাজ" : "Live work"}
            </Link>
            <Link
              href="/feedback/"
              aria-current="page"
              className="whitespace-nowrap font-semibold text-[#650039] border-b-2 border-[#650039] py-1"
            >
              {lang === "bn" ? "ক্লায়েন্ট ফিডব্যাক" : "Client feedback"}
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
              href="/services/"
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors duration-150"
            >
              <span>
                {lang === "bn" ? "সার্ভিসসমূহ দেখুন" : "Explore services"}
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
              href="/services/"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-[6px] px-3 py-2 text-[#241C21] hover:bg-[#FBF6EC]"
            >
              {lang === "bn" ? "সার্ভিসসমূহ দেখুন" : "Back to services"}
            </Link>
            <Link
              href="/"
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
                href="/services/#client-reviews"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#650039] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                <span>
                  {lang === "bn"
                    ? "সার্ভিস ও রিভিউ সেকশনে ফিরুন"
                    : "Back to services & reviews"}
                </span>
              </Link>

              <h1 className="brand-title text-2xl sm:text-4xl font-semibold text-[#241C21] leading-tight">
                {lang === "bn"
                  ? "আপনার প্রজেক্টের অভিজ্ঞতা শেয়ার করুন"
                  : "Share your project review with our team"}
              </h1>

              <p className="text-sm sm:text-base text-[#665C62] leading-relaxed">
                {lang === "bn"
                  ? "NexteraX Digital-এর সাথে আপনার ওয়েবসাইট, পোর্টফোলিও, ই-কমার্স স্টোর, সিআরএম বা ইআরপি প্রজেক্টের সংক্ষিপ্ত মতামত নিচের ফর্মে জানান।"
                  : "Tell us briefly how your website, portfolio, storefront, CRM, or ERP build went. Takes less than two minutes."}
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
                  ? "WhatsApp-এ ছবি বা লোগো পাঠান"
                  : "Send photo or logo on WhatsApp"}
              </span>
            </a>
          </div>

          {/* Quick Helpful Strip */}
          <div className="rounded-[12px] border border-[#DAD1C7] bg-white p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#665C62]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="inline-flex items-center gap-2 text-[#241C21] font-medium">
                <CheckCircle2 className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
                {lang === "bn"
                  ? "কোনো লগইন ছাড়াই ১–২ মিনিটে পূরণযোগ্য"
                  : "No login required · takes 1–2 minutes"}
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
                    : "Client feedback & project review"}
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

      {/* Footer */}
      <footer className="border-t border-[#DAD1C7] bg-white py-8 text-xs text-[#665C62]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 tabular-nums">
          <span>
            © {new Date().getFullYear()} Banijjo Studio — A NexteraX Digital
            Product · {PHONE_DISPLAY} · {EMAIL_ADDRESS}
          </span>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy/" className="hover:text-[#650039]">
              {lang === "bn" ? "প্রাইভেসি পলিসি" : "Privacy policy"}
            </Link>
            <Link href="/terms/" className="hover:text-[#650039]">
              {lang === "bn" ? "শর্তাবলী" : "Terms"}
            </Link>
            <button
              type="button"
              onClick={openCookieSettingsModal}
              className="hover:text-[#650039] underline decoration-[#DAD1C7] underline-offset-4"
            >
              {lang === "bn" ? "কুকি সেটিংস" : "Cookie settings"}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
