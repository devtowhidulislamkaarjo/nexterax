"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Layers,
  LayoutGrid,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";
import {
  ALL_PRESET_CODES,
  LIVE_STORE_PRESETS,
  type PresetCode,
} from "@/data/live-store-presets";
import { buildWhatsAppUrl, PHONE_DISPLAY } from "@/data/banijjo-data";
import { BrandThreeDots } from "@/components/BrandThreeDots";

function TemplatesDirectoryInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawPreset = searchParams.get("preset");

  const [lang, setLang] = useState<"bn" | "en">("bn");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [originUrl, setOriginUrl] = useState<string>(
    "https://nexterax-digital.com"
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOriginUrl(window.location.origin);
    }
  }, []);

  // Seamless redirect if someone opens an older ?preset=xyz URL
  useEffect(() => {
    if (
      rawPreset &&
      ALL_PRESET_CODES.includes(rawPreset as PresetCode)
    ) {
      router.replace(`/live-store/${rawPreset}/`);
    }
  }, [rawPreset, router]);

  if (rawPreset && ALL_PRESET_CODES.includes(rawPreset as PresetCode)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#FBF6EC] text-sm font-medium text-[#241C21]">
        <img
          src="/banijjo-logo-symbol.png"
          alt="Banijjo Studio"
          className="h-10 w-auto object-contain"
        />
        <span>স্টোরফ্রন্ট ওপেন হচ্ছে...</span>
      </div>
    );
  }

  const handleCopyLink = (code: PresetCode) => {
    const shareUrl = `${originUrl}/live-store/${code}/`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setCopiedCode(code);
      setTimeout(() => {
        setCopiedCode((prev) => (prev === code ? null : prev));
      }, 2200);
    }
  };

  return (
    <div className="min-h-screen flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-[#DAD1C7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-[72px]">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center py-2 shrink-0">
              <img
                src="/banijjo-logo-horizontal.png"
                alt="Banijjo Studio"
                className="h-9 sm:h-10 w-auto min-w-[140px] object-contain"
              />
            </Link>
            <span className="hidden md:inline-block h-5 w-px bg-[#DAD1C7]" />
            <span className="hidden md:inline-block text-xs font-medium text-[#665C62]">
              {lang === "bn"
                ? "শেয়ারযোগ্য লাইভ ই-কমার্স টেমপ্লেট ডিরেক্টরি"
                : "Shareable Live Storefront Templates"}
            </span>
          </div>

          <div className="flex items-center gap-3">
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

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-3.5 py-2 text-xs sm:text-sm font-medium text-[#241C21] transition-colors"
            >
              <ArrowLeft className="h-4 w-4 text-[#650039]" strokeWidth={1.75} />
              <span className="hidden sm:inline">
                {lang === "bn" ? "মূল ওয়েবসাইট" : "Main Website"}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Directory */}
      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Intro */}
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#650039]">
              <BrandThreeDots size={6} color="#FF6633" />
              <span>
                {lang === "bn"
                  ? "৬টি সম্পূর্ণ স্বতন্ত্র ও ক্লায়েন্ট-রেডি ই-কমার্স ওয়েবসাইট"
                  : "6 Standalone Client-Ready E-Commerce Storefronts"}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#241C21]">
              {lang === "bn"
                ? "প্রতিটি ইন্ডাস্ট্রির জন্য আলাদা লাইভ স্টোরফ্রন্ট লিংক"
                : "Dedicated Live Storefront URLs for Every Industry"}
            </h1>
            <p className="text-sm sm:text-base text-[#665C62] leading-relaxed">
              {lang === "bn"
                ? "প্রতিটি টেমপ্লেট সম্পূর্ণ আলাদা ওয়েবসাইট হিসেবে সাজানো হয়েছে — যেখানে ক্যাটাগরি পেজ, সেগমেন্ট-ভিত্তিক সব পণ্যের পেজ, কার্ট ও চেকআউট সবকিছু লাইভ কাজ করে। যেকোনো লিংক কপি করে সরাসরি ক্লায়েন্টকে পাঠাতে পারবেন।"
                : "Each template runs at its own clean URL with a dedicated categories directory, segment-by-segment all products page, persistent cart, and checkout flow ready to share directly with clients."}
            </p>
          </div>

          {/* 6 Template Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_PRESET_CODES.map((code) => {
              const store = LIVE_STORE_PRESETS[code];
              const heroImg = store.heroSlides[0]?.imageUrl;
              const storePath = `/live-store/${code}/`;
              const productsPath = `/live-store/${code}/products/`;
              const categoriesPath = `/live-store/${code}/categories/`;
              const isCopied = copiedCode === code;

              return (
                <article
                  key={code}
                  className="rounded-[16px] border border-[#DAD1C7] bg-white overflow-hidden flex flex-col justify-between transition-colors hover:border-[#650039]"
                >
                  <div>
                    {/* Cover */}
                    <Link
                      href={storePath}
                      className="block relative h-52 w-full bg-[#241C21] overflow-hidden group"
                    >
                      {heroImg && (
                        <img
                          src={heroImg}
                          alt={store.storeName[lang]}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-[11px] font-medium text-white ${store.theme.primaryBg}`}
                        >
                          <span>{store.presetLabel[lang]}</span>
                        </span>
                        <span className="rounded-[6px] bg-black/65 backdrop-blur-xs px-2.5 py-1 text-[11px] font-medium text-white tabular-nums">
                          {store.products.length}{" "}
                          {lang === "bn" ? "টি পণ্য" : "Products"} •{" "}
                          {store.categories.length}{" "}
                          {lang === "bn" ? "ক্যাটাগরি" : "Categories"}
                        </span>
                      </div>

                      <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                        <h2 className="text-lg sm:text-xl font-semibold leading-snug">
                          {store.storeName[lang]}
                        </h2>
                        <p className="text-xs text-white/85 line-clamp-1 mt-0.5">
                          {store.tagline[lang]}
                        </p>
                      </div>
                    </Link>

                    {/* Body */}
                    <div className="p-5 space-y-4">
                      {/* Shareable URL Bar */}
                      <div className="flex items-center justify-between gap-2 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] px-3 py-2">
                        <code className="text-[11px] font-mono text-[#241C21] truncate">
                          {originUrl.replace(/^https?:\/\//, "")}
                          {storePath}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopyLink(code)}
                          className="inline-flex items-center gap-1 rounded-[6px] bg-white border border-[#DAD1C7] hover:border-[#650039] px-2.5 py-1 text-[11px] font-semibold text-[#650039] shrink-0 transition-colors"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-600" />
                              <span className="text-emerald-700">
                                {lang === "bn" ? "কপি হয়েছে" : "Copied"}
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>
                                {lang === "bn" ? "লিংক কপি" : "Copy URL"}
                              </span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Segment Pills */}
                      <div>
                        <div className="text-[11px] font-medium text-[#665C62] mb-1.5">
                          {lang === "bn"
                            ? "ক্যাটাগরি সেগমেন্টসমূহ:"
                            : "Included product segments:"}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {store.categories.map((cat) => (
                            <Link
                              key={cat.id}
                              href={`${productsPath}?cat=${cat.slug}`}
                              className="rounded-[6px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] px-2 py-0.5 text-[11px] font-medium text-[#241C21] transition-colors"
                            >
                              {cat.name[lang]} ({cat.itemCount})
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-5 pb-5 pt-1 space-y-2">
                    <Link
                      href={storePath}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-[8px] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors ${store.theme.primaryBg} ${store.theme.primaryHoverBg}`}
                    >
                      <span>
                        {lang === "bn"
                          ? "লাইভ ওয়েবসাইট ভিজিট করুন"
                          : "Open Live Website"}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>

                    <div className="grid grid-cols-2 gap-2">
                      <Link
                        href={productsPath}
                        className="inline-flex items-center justify-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] px-3 py-2 text-xs font-medium text-[#241C21] transition-colors"
                      >
                        <ShoppingBag className="h-3.5 w-3.5 text-[#650039]" />
                        <span>
                          {lang === "bn" ? "সব পণ্য পেজ" : "All Products"}
                        </span>
                      </Link>
                      <Link
                        href={categoriesPath}
                        className="inline-flex items-center justify-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] px-3 py-2 text-xs font-medium text-[#241C21] transition-colors"
                      >
                        <LayoutGrid className="h-3.5 w-3.5 text-[#650039]" />
                        <span>
                          {lang === "bn" ? "ক্যাটাগরি পেজ" : "Categories"}
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Direct Consultation Strip */}
          <div className="rounded-[16px] border border-[#DAD1C7] bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-base sm:text-lg font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "আপনার ব্র্যান্ডের নামে এরকম সম্পূর্ণ ওয়েবসাইট নিতে চান?"
                  : "Want one of these storefronts tailored to your brand?"}
              </h2>
              <p className="text-xs sm:text-sm text-[#665C62]">
                {lang === "bn"
                  ? "নিজস্ব ডোমেইন, অ্যাডমিন প্যানেল, কুরিয়ার ও পেমেন্ট ইন্টিগ্রেশনসহ ৩–৫ কর্মদিবসে লাইভ ডেলিভারি।"
                  : "Custom domain, full admin dashboard, courier API, and payment integration delivered in 3–5 business days."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={buildWhatsAppUrl(
                  "Hello Banijjo Studio, I checked your live storefront templates and want to launch an e-commerce website for my brand."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#FF6633]" />
                <span>WhatsApp: {PHONE_DISPLAY}</span>
              </a>
              <Link
                href="/#pricing"
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#241C21] transition-colors"
              >
                <span>{lang === "bn" ? "প্যাকেজ দেখুন" : "View Pricing"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function LiveStoreDirectoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#FBF6EC] text-sm font-semibold text-[#241C21]">
          <img
            src="/banijjo-logo-symbol.png"
            alt="Banijjo Studio"
            className="h-10 w-auto object-contain"
          />
          <span>টেমপ্লেট লোড হচ্ছে...</span>
        </div>
      }
    >
      <TemplatesDirectoryInner />
    </Suspense>
  );
}
