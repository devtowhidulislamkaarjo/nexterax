"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import {
  buildWhatsAppUrl,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  type Lang,
} from "@/data/banijjo-data";
import type { PresetCode } from "@/data/live-store-presets";
import { localizePath } from "@/lib/i18n-routing";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { ClientFeedbackNativeForm } from "@/components/ClientFeedbackNativeForm";
import { openCookieSettingsModal } from "@/components/CookieConsentBanner";

export function SiteMainFooter({
  lang,
  onOpenFeedbackModal,
}: {
  lang: Lang;
  onOpenFeedbackModal?: () => void;
}) {
  const [internalFeedbackOpen, setInternalFeedbackOpen] = useState(false);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    "Hello Banijjo Studio, I visited your website and would like to discuss bringing my business online."
  );

  const handleFeedbackClick = () => {
    if (onOpenFeedbackModal) {
      onOpenFeedbackModal();
      return;
    }
    setInternalFeedbackOpen(true);
  };

  return (
    <>
      <footer className="border-t border-[#DAD1C7] bg-white pt-14 pb-10 text-xs text-[#665C62]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#DAD1C7]">
            <div className="md:col-span-5 space-y-3.5">
              <Link href={localizePath("/", lang)} className="inline-block">
                <img
                  src="/banijjo-logo-horizontal.png"
                  alt="Banijjo Studio"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </Link>
              <p className="text-xs text-[#665C62] leading-relaxed max-w-sm">
                {lang === "bn"
                  ? "বাংলাদেশের উদ্যোক্তা ও ব্র্যান্ডগুলোর জন্য আধুনিক প্রযুক্তিতে তৈরি দ্রুতগতির ই কমার্স প্ল্যাটফর্ম এবং কাস্টম সফটওয়্যার সলিউশন। শুধু ফেসবুক পেজে সীমাবদ্ধ না থেকে নিজের নামে স্থায়ী ব্র্যান্ড গড়ে তুলুন।"
                  : "Fast Next.js 15 commerce storefronts and custom business software engineered in Dhaka by NexteraX Digital so you can scale a brand you truly own."}
              </p>
              <BrandThreeDots size={6} color="#FF6633" />
            </div>

            <div className="md:col-span-2 space-y-2">
              <div className="font-semibold text-[#241C21]">
                {lang === "bn" ? "প্ল্যাটফর্ম ও সার্ভিস" : "Platform & Services"}
              </div>
              <ul className="space-y-1.5">
                <li>
                  <Link
                    href={localizePath("/ecommerce-website-price-bangladesh/", lang)}
                    className="hover:text-[#650039] font-medium text-[#241C21]"
                  >
                    {lang === "bn"
                      ? "ই কমার্স খরচের গাইড"
                      : "E-Commerce Pricing Guide"}
                  </Link>
                </li>
                <li>
                  <Link
                    href={localizePath("/services/", lang)}
                    className="hover:text-[#650039]"
                  >
                    {lang === "bn" ? "সকল কাস্টম সার্ভিস" : "All Custom Services"}
                  </Link>
                </li>
                <li>
                  <Link
                    href={localizePath("/services/corporate-website/", lang)}
                    className="hover:text-[#650039]"
                  >
                    {lang === "bn"
                      ? "কর্পোরেট ও বিজনেস ওয়েব"
                      : "Corporate Websites"}
                  </Link>
                </li>
                <li>
                  <Link
                    href={localizePath("/services/portfolio-website/", lang)}
                    className="hover:text-[#650039]"
                  >
                    {lang === "bn"
                      ? "পার্সোনাল পোর্টফোলিও"
                      : "Personal Portfolios"}
                  </Link>
                </li>
                <li>
                  <Link
                    href={localizePath("/services/crm-erp-software/", lang)}
                    className="hover:text-[#650039]"
                  >
                    {lang === "bn" ? "অফিস ও সেলস CRM" : "Office & Sales CRM"}
                  </Link>
                </li>
                <li>
                  <Link
                    href={localizePath("/services/erp-software/", lang)}
                    className="hover:text-[#650039]"
                  >
                    {lang === "bn" ? "ইআরপি সফটওয়্যার" : "ERP Software"}
                  </Link>
                </li>
                <li>
                  <Link
                    href={localizePath("/blog/", lang)}
                    className="hover:text-[#650039]"
                  >
                    {lang === "bn" ? "ব্লগ ও রিসোর্স" : "Blog & Guides"}
                  </Link>
                </li>
                <li>
                  <Link
                    href={localizePath("/about/", lang)}
                    className="hover:text-[#650039]"
                  >
                    {lang === "bn" ? "আমাদের সম্পর্কে" : "About NexteraX"}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleFeedbackClick}
                    className="hover:text-[#650039] text-left"
                  >
                    {lang === "bn" ? "ক্লায়েন্ট ফিডব্যাক" : "Client feedback"}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2">
              <div className="font-semibold text-[#241C21]">
                {lang === "bn" ? "লাইভ দোকান" : "Live demos"}
              </div>
              <ul className="space-y-1.5">
                {[
                  {
                    code: "food" as PresetCode,
                    bn: "অর্গানিক ফুড শপ",
                    en: "Organic food shop",
                  },
                  {
                    code: "fashion" as PresetCode,
                    bn: "পোশাক ও বুটিক শপ",
                    en: "Clothing & boutique",
                  },
                  {
                    code: "cosmetics" as PresetCode,
                    bn: "স্কিনকেয়ার ও বিউটি",
                    en: "Skincare & beauty",
                  },
                  {
                    code: "tech" as PresetCode,
                    bn: "আইটি ও গ্যাজেট শপ",
                    en: "IT & gadgets shop",
                  },
                  {
                    code: "supershop" as PresetCode,
                    bn: "সুপার শপ ও মার্ট",
                    en: "Super shop & mart",
                  },
                  {
                    code: "electronics" as PresetCode,
                    bn: "হোম অ্যাপ্লায়েন্স",
                    en: "Home appliances",
                  },
                ].map((item) => (
                  <li key={item.code}>
                    <Link
                      href={`/live-store/${item.code}/`}
                      className="hover:text-[#650039] text-left inline-block"
                    >
                      {lang === "bn" ? item.bn : item.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-2 tabular-nums">
              <div className="font-semibold text-[#241C21]">
                {lang === "bn" ? "যোগাযোগ" : "Contact"}
              </div>
              <p>
                <a
                  href={generalWhatsAppUrl}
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
                {lang === "bn" ? "ডেভেলপমেন্ট টিম: " : "Engineered by "}
                <Link
                  href={localizePath("/about/", lang)}
                  className="hover:text-[#650039] underline decoration-[#DAD1C7] underline-offset-2"
                >
                  Towhidul Islam
                </Link>
                {lang === "bn"
                  ? ", NexteraX Digital, ঢাকা"
                  : ", NexteraX Digital, Dhaka"}
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-[#665C62]">
            <span>
              © 2026 Banijjo Studio by NexteraX Digital.{" "}
              {lang === "bn" ? "সর্বশেষ হালনাগাদ " : "Last updated "}
              <time dateTime="2026-12-01">December 1, 2026</time>.
            </span>

            <nav
              aria-label="Legal and policy links"
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              <Link
                href={localizePath("/privacy/", lang)}
                className="hover:text-[#650039]"
              >
                {lang === "bn" ? "প্রাইভেসি পলিসি" : "Privacy Policy"}
              </Link>
              <Link
                href={localizePath("/terms/", lang)}
                className="hover:text-[#650039]"
              >
                {lang === "bn" ? "ব্যবহারের শর্তাবলী" : "Terms of Service"}
              </Link>
              <Link
                href={localizePath("/refund-policy/", lang)}
                className="hover:text-[#650039]"
              >
                {lang === "bn"
                  ? "রিফান্ড ও ডেলিভারি নীতিমালা"
                  : "Refund & Delivery"}
              </Link>
              <Link
                href={localizePath("/cookie-policy/", lang)}
                className="hover:text-[#650039]"
              >
                {lang === "bn" ? "কুকি নীতিমালা" : "Cookie Policy"}
              </Link>
              <button
                type="button"
                onClick={openCookieSettingsModal}
                className="hover:text-[#650039] underline decoration-[#DAD1C7] underline-offset-4"
              >
                {lang === "bn" ? "কুকি সেটিংস" : "Cookie settings"}
              </button>
            </nav>
          </div>
        </div>
      </footer>

      {internalFeedbackOpen && (
        <div
          onClick={() => setInternalFeedbackOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241C21]/75 backdrop-blur-sm p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-[16px] border border-[#DAD1C7] bg-white overflow-hidden shadow-xl animate-panel-reveal"
          >
            <div className="bg-[#241C21] px-4 sm:px-6 py-3 flex items-center justify-between gap-3 text-white">
              <div className="flex items-center gap-3 min-w-0">
                <BrandThreeDots size={6} color="#FF6633" />
                <span className="text-xs sm:text-sm font-semibold truncate">
                  {lang === "bn"
                    ? "ক্লায়েন্ট ফিডব্যাক ও প্রজেক্ট রিভিউ"
                    : "Client feedback & project review"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setInternalFeedbackOpen(false)}
                className="rounded-[6px] bg-white/10 hover:bg-white/20 p-2 text-white transition-colors"
                aria-label="Close feedback form"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="max-h-[82vh] overflow-y-auto">
              <ClientFeedbackNativeForm
                lang={lang}
                showBanner={true}
                onSubmittedClose={() => setInternalFeedbackOpen(false)}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
