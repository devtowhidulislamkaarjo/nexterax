"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Code2,
  Cpu,
  ExternalLink,
  Eye,
  Home,
  Menu,
  MessageCircle,
  MonitorPlay,
  Phone,
  Shirt,
  ShoppingCart,
  Sparkles,
  Sprout,
  X,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  WHATSAPP_NUMBER,
  type Lang,
} from "@/data/banijjo-data";
import {
  BRIEF_FEATURE_CHIPS,
  CLIENT_QUOTE_TEMPLATES,
  CUSTOM_ENGINEERING_SERVICES,
  ENGINEERING_PROCESS_STEPS,
  getServiceInquiryText,
  SERVICES_PAGE_FAQS,
  type CustomServiceItem,
  type ServiceCategoryFilter,
} from "@/data/custom-services-data";
import type { PresetCode } from "@/data/live-store-presets";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { ClientFeedbackNativeForm } from "@/components/ClientFeedbackNativeForm";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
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

interface HeroShowcaseSlide {
  id: string;
  tabBn: string;
  tabEn: string;
  windowTitle: string;
  imageUrl: string;
  liveUrl?: string;
  captionBn: string;
  captionEn: string;
  serviceAnchor: string;
}

const HERO_SHOWCASE_SLIDES: HeroShowcaseSlide[] = [
  {
    id: "corporate-web",
    tabBn: "কর্পোরেট ওয়েব",
    tabEn: "Corporate web",
    windowTitle: "thelegalmax.com — Corporate & Advisory Portal",
    imageUrl: "/portfolio/legalmax-website.jpg",
    liveUrl: "https://thelegalmax.com/",
    captionBn:
      "দ্বিভাষিক কর্পোরেট পোর্টফোলিও, সার্ভিস ডিরেক্টরি ও ইন্টারঅ্যাক্টিভ ট্যাক্স ক্যালকুলেটর",
    captionEn:
      "Bilingual corporate portfolio with service directory and interactive tax calculator",
    serviceAnchor: "#organizational-portfolio",
  },
  {
    id: "office-crm",
    tabBn: "অফিস সিআরএম",
    tabEn: "Office CRM",
    windowTitle: "FluentLearner — Internal Sales & Lead CRM",
    imageUrl: "/portfolio/fluentlearner-crm-v2.jpg",
    captionBn:
      "লিড পাইপলাইন, অটো ফলোআপ রিমাইন্ডার, বকেয়া হিসাব ও এক্সিকিউটিভ পারফরম্যান্স বোর্ড",
    captionEn:
      "Lead pipeline, follow-up alerts, due collection ledger, and daily team KPI board",
    serviceAnchor: "#internal-office-crm",
  },
  {
    id: "custom-portal",
    tabBn: "কাস্টম সিস্টেম",
    tabEn: "Custom portal",
    windowTitle: "Custom Booking, Directory & Workflow System",
    imageUrl: "/images/services/custom-web-platform.jpg",
    captionBn:
      "ডাক্তার বা সার্ভিস বুকিং স্লট, কাস্টমার পোর্টাল, বিকাশ পেমেন্ট ও অটোমেটেড স্লিপ",
    captionEn:
      "Custom slot booking, client login portal, bKash token payment, and SMS receipts",
    serviceAnchor: "#custom-website-build",
  },
  {
    id: "enterprise-erp",
    tabBn: "ইআরপি সফটওয়্যার",
    tabEn: "Unified ERP",
    windowTitle: "NexteraX Unified ERP — Inventory, Accounts & HR",
    imageUrl: "/images/services/enterprise-erp-suite.jpg",
    captionBn:
      "মাল্টি-ওয়্যারহাউজ স্টক, পারচেজ, ডাবল-এন্ট্রি একাউন্টস এবং HR পেরোল এক সিস্টেমে",
    captionEn:
      "Multi-warehouse stock, procurement, double-entry accounts, and HR payroll synced",
    serviceAnchor: "#erp-build",
  },
];

function trackLeadIntent(actionLabel: string) {
  if (typeof window !== "undefined") {
    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({
      event: "generate_lead",
      lead_source: "services_landing_page",
      lead_action: actionLabel,
    });
  }
}

export default function CustomServicesPage() {
  const [lang, setLang] = useState<Lang>("bn");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [liveStoreDropdownOpen, setLiveStoreDropdownOpen] = useState(false);
  const [heroSlideId, setHeroSlideId] = useState<string>(
    HERO_SHOWCASE_SLIDES[0].id
  );
  const [categoryFilter, setCategoryFilter] =
    useState<ServiceCategoryFilter>("all");
  const [lightboxItem, setLightboxItem] = useState<{
    title: string;
    windowLabel: string;
    imageUrl: string;
    summary: string;
    liveUrl?: string;
  } | null>(null);
  const [feedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0);

  // Interactive Project Brief Builder State
  const [briefServiceId, setBriefServiceId] = useState<string>(
    CUSTOM_ENGINEERING_SERVICES[0].id
  );
  const [selectedChips, setSelectedChips] = useState<string[]>([
    "bilingual",
    "admin-cms",
    "seo-ads",
  ]);
  const [clientOrgName, setClientOrgName] = useState<string>("");
  const [clientNote, setClientNote] = useState<string>("");

  const dropdownRef = useRef<HTMLDivElement>(null);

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
        setLightboxItem(null);
        setFeedbackModalOpen(false);
      }
    };
    const handleHashJump = () => {
      if (window.location.hash) {
        setCategoryFilter("all");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    window.addEventListener("hashchange", handleHashJump);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
      window.removeEventListener("hashchange", handleHashJump);
    };
  }, []);

  const currentHeroSlide =
    HERO_SHOWCASE_SLIDES.find((s) => s.id === heroSlideId) ||
    HERO_SHOWCASE_SLIDES[0];

  const selectedServiceObj = useMemo(() => {
    if (briefServiceId === "ecommerce-storefront") {
      return {
        titleBn: "ই-কমার্স ওয়েবসাইট (Banijjo Studio)",
        titleEn: "E-Commerce Website (Banijjo Studio)",
        timelineBn: "৩–৫ কর্মদিবস",
        timelineEn: "3–5 business days",
      };
    }
    const found =
      CUSTOM_ENGINEERING_SERVICES.find((s) => s.id === briefServiceId) ||
      CUSTOM_ENGINEERING_SERVICES[0];
    return {
      titleBn: found.title.bn,
      titleEn: found.title.en,
      timelineBn: found.timeline.bn,
      timelineEn: found.timeline.en,
    };
  }, [briefServiceId]);

  const toggleChip = (chipId: string) => {
    setSelectedChips((prev) =>
      prev.includes(chipId)
        ? prev.filter((id) => id !== chipId)
        : [...prev, chipId]
    );
  };

  const selectedFeatureLabels = useMemo(() => {
    return BRIEF_FEATURE_CHIPS.filter((c) => selectedChips.includes(c.id)).map(
      (c) => (lang === "bn" ? c.bn : c.en)
    );
  }, [selectedChips, lang]);

  const briefWhatsAppMessage = useMemo(() => {
    const featureStr =
      selectedChips.length > 0
        ? BRIEF_FEATURE_CHIPS.filter((c) => selectedChips.includes(c.id))
            .map((c) => c.en)
            .join(", ")
        : "Standard core modules";
    const lines = [
      `Hello NexteraX Digital, I visited your /services page and want to discuss a project:`,
      `• Service: ${selectedServiceObj.titleEn}`,
      `• Key Modules: ${featureStr}`,
    ];
    if (clientOrgName.trim()) {
      lines.push(`• Name / Organization: ${clientOrgName.trim()}`);
    }
    if (clientNote.trim()) {
      lines.push(`• Project Note: ${clientNote.trim()}`);
    }
    lines.push(`Please share an estimated timeline and quotation.`);
    return lines.join("\n");
  }, [selectedServiceObj, selectedChips, clientOrgName, clientNote]);

  const briefWhatsAppUrl = buildWhatsAppUrl(briefWhatsAppMessage);

  const generalInquiryUrl = buildWhatsAppUrl(
    "Hello NexteraX Digital, I visited your Services page and would like a free consultation regarding a website, CRM, or custom software project."
  );

  const handleSelectServiceForBrief = (serviceId: string) => {
    setBriefServiceId(serviceId);
    const el = document.getElementById("project-brief");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openServiceLightbox = (service: CustomServiceItem) => {
    setLightboxItem({
      title: service.title[lang],
      windowLabel: service.windowLabel,
      imageUrl: service.imageUrl,
      summary: service.detailParagraph[lang],
      liveUrl: service.liveReferenceUrl,
    });
  };

  const categoryTabs: {
    id: ServiceCategoryFilter;
    bn: string;
    en: string;
  }[] = [
    { id: "all", bn: "সব সার্ভিস (৭)", en: "All services (7)" },
    {
      id: "web-portfolio",
      bn: "ওয়েবসাইট ও পোর্টফোলিও (৩)",
      en: "Websites & portfolios (3)",
    },
    {
      id: "custom-system",
      bn: "কাস্টম ওয়েব ও সিস্টেম (২)",
      en: "Custom web & systems (2)",
    },
    {
      id: "crm-erp",
      bn: "সিআরএম ও ইআরপি (২)",
      en: "Office CRM & ERP (2)",
    },
  ];

  const servicesHubSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://nexterax-digital.com/services/#webpage",
        url: "https://nexterax-digital.com/services/",
        name: "ওয়েবসাইট, পোর্টফোলিও, CRM ও ERP ডেভেলপমেন্ট সার্ভিস — NexteraX Digital",
        datePublished: "2026-01-15T00:00:00+06:00",
        dateModified: "2026-11-30T00:00:00+06:00",
        isPartOf: { "@id": "https://nexterax-digital.com/#website" },
      },
      {
        "@type": "Service",
        "@id": "https://nexterax-digital.com/services/#engineering-services",
        name: "Custom Website, Portfolio, CRM & ERP Software Development",
        provider: { "@id": "https://nexterax-digital.com/#organization" },
        areaServed: "BD",
      },
      {
        "@type": "FAQPage",
        "@id": "https://nexterax-digital.com/services/#services-faq-schema",
        mainEntity: [
          {
            "@type": "Question",
            name: "একটি ওয়েবসাইট বা সিআরএম তৈরি করতে কত দিন সময় লাগে?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "পার্সোনাল বা কর্পোরেট পোর্টফোলিও ওয়েবসাইট ৩–৮ কর্মদিবসে, কাস্টম ওয়েব প্ল্যাটফর্ম ও অফিস সিআরএম ১০–১৫ কর্মদিবসে এবং পূর্ণাঙ্গ ইআরপি সিস্টেম ৩–৬ সপ্তাহে ডেলিভারি দেওয়া হয়।",
            },
          },
          {
            "@type": "Question",
            name: "ডোমেইন, ডাটাবেজ ও সিস্টেমের মালিকানা কার নামে থাকবে?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "১০০% মালিকানা ক্লায়েন্টের নিজস্ব ডোমেইন ও পৃথক PostgreSQL ডাটাবেজে থাকে এবং প্রতি মাসে কোনো কমিশন বা পার-ইউজার ভাড়া দিতে হয় না।",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesHubSchema) }}
      />
      {/* Branded Header with /services Active */}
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
              {lang === "bn" ? "ই-কমার্স প্ল্যাটফর্ম" : "E-commerce"}
            </Link>
            <Link
              href="/#presets"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "ব্র্যান্ড থিম" : "Store themes"}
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
              href="/services/"
              aria-current="page"
              className="whitespace-nowrap font-semibold text-[#650039] border-b-2 border-[#650039] py-1"
            >
              {lang === "bn" ? "সার্ভিসসমূহ" : "Services"}
            </Link>
            <a
              href="#our-work"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "আমাদের কাজ" : "Live work"}
            </a>
            <a
              href="#process"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "কাজের ধাপ" : "Process"}
            </a>
            <a
              href="#services-faq"
              className="whitespace-nowrap hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "প্রশ্নোত্তর" : "FAQ"}
            </a>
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

            <a
              href="#project-brief"
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2 text-xs sm:text-sm font-medium text-white transition-colors duration-150"
            >
              <span>
                {lang === "bn" ? "প্রজেক্ট শুরু করুন" : "Start a project"}
              </span>
            </a>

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
              {[
                { href: "#service-catalog", label: lang === "bn" ? "৭টি সার্ভিস ও বিবরণ" : "All 7 services" },
                { href: "#our-work", label: lang === "bn" ? "লাইভ প্রজেক্ট ও পোর্টফোলিও" : "Selected live work" },
                { href: "#process", label: lang === "bn" ? "কাজের ৪টি ধাপ" : "How we build" },
                { href: "#project-brief", label: lang === "bn" ? "কোটেশন ও প্রজেক্ট ব্রিফ" : "Project quotation" },
                { href: "#services-faq", label: lang === "bn" ? "সাধারণ প্রশ্নোত্তর" : "FAQs" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-[6px] px-3 py-2 text-[#241C21] hover:bg-[#FBF6EC]"
                >
                  {item.label}
                </a>
              ))}
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-[6px] px-3 py-2 text-[#650039] font-semibold hover:bg-[#FBF6EC]"
              >
                {lang === "bn"
                  ? "হোম পেজ ও ই-কমার্স ডেমো →"
                  : "Home & e-commerce studio →"}
              </Link>
            </div>

            <a
              href={generalInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackLeadIntent("mobile_nav_whatsapp");
                setMobileMenuOpen(false);
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#650039] px-4 py-3 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              <span>WhatsApp: {PHONE_DISPLAY}</span>
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* ===================================================================
         * 1. AD-READY SPLIT HERO — CLEAR PITCH + INTERACTIVE LIVE WORK PREVIEW
         * =================================================================== */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 bg-[#FBF6EC] border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Copy */}
              <ScrollReveal
                variant="fade-up"
                className="lg:col-span-6 space-y-6"
              >
                <p className="text-xs font-medium text-[#650039]">
                  {lang === "bn"
                    ? "NexteraX Digital · ওয়েবসাইট ও সফটওয়্যার ইঞ্জিনিয়ারিং"
                    : "NexteraX Digital · Custom web & software engineering"}
                </p>

                <h1 className="brand-display text-[28px] sm:text-[36px] lg:text-[40px] font-semibold leading-[1.2] text-[#241C21]">
                  {lang === "bn" ? (
                    <>
                      <span className="block text-[#650039]">
                        আপনার ব্যবসা বা প্রতিষ্ঠানের জন্য
                      </span>
                      <span className="block">
                        ওয়েবসাইট, সিআরএম ও কাস্টম সফটওয়্যার
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="block text-[#650039]">
                        Websites, portfolios, CRMs,
                      </span>
                      <span className="block">
                        and custom ERP software
                      </span>
                    </>
                  )}
                </h1>

                <p className="text-base sm:text-lg text-[#665C62] leading-relaxed max-w-xl">
                  {lang === "bn"
                    ? "স্লো রেডিমেড টেমপ্লেট বা মাসিক ভাড়ার সফটওয়্যার নয়—আপনার প্রতিষ্ঠানের কাজের ধরন বুঝে আমরা তৈরি করি দ্রুতগতির বিজনেস ওয়েবসাইট, পার্সোনাল ও কর্পোরেট পোর্টফোলিও, অফিস সেলস সিআরএম এবং পূর্ণাঙ্গ ইআরপি সিস্টেম।"
                    : "Skip slow templates and per-seat monthly rentals. We engineer sub-second Next.js 15 business websites, personal and corporate portfolios, private sales CRMs, and unified ERP systems on your own domain."}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href={generalInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLeadIntent("hero_whatsapp_consultation")}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-6 text-sm sm:text-base font-medium text-white transition-colors duration-150"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.5}
                    />
                    <span>
                      {lang === "bn"
                        ? "ফ্রি প্রজেক্ট পরামর্শ নিন"
                        : "Get free consultation"}
                    </span>
                  </a>

                  <a
                    href="#project-brief"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-6 text-sm sm:text-base font-medium text-[#241C21] transition-colors duration-150"
                  >
                    <span>
                      {lang === "bn"
                        ? "প্রজেক্ট ব্রিফ ও কোটেশন"
                        : "Build project brief"}
                    </span>
                    <ArrowDown className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
                  </a>
                </div>

                <div className="pt-4 space-y-3 border-t border-[#DAD1C7] text-xs">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-medium text-[#241C21]">
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 text-[#665C62]"
                        strokeWidth={1.5}
                      />
                      {lang === "bn"
                        ? "১০০% নিজস্ব ডোমেইন ও ডাটাবেজ"
                        : "100% owned domain & database"}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 text-[#665C62]"
                        strokeWidth={1.5}
                      />
                      {lang === "bn"
                        ? "০% মাসিক কমিশন বা সিট ভাড়া"
                        : "0% monthly seat or sales fee"}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 text-[#665C62]"
                        strokeWidth={1.5}
                      />
                      {lang === "bn"
                        ? "৩০–৯০ দিন ফ্রি ওয়ারেন্টি"
                        : "30–90 days free warranty"}
                    </span>
                  </div>

                  <p className="text-[#665C62] tabular-nums">
                    <span>
                      {lang === "bn" ? "সরাসরি কথা বলুন: " : "Direct hotline: "}
                    </span>
                    <a
                      href={`tel:+${WHATSAPP_NUMBER}`}
                      className="font-semibold text-[#241C21] hover:text-[#650039]"
                    >
                      {PHONE_DISPLAY}
                    </a>
                    <span> · </span>
                    <a
                      href="#our-work"
                      className="font-medium text-[#650039] underline decoration-[#DAD1C7] underline-offset-4 hover:decoration-[#650039]"
                    >
                      {lang === "bn"
                        ? "লাইভ প্রজেক্ট দেখুন →"
                        : "See live client work →"}
                    </a>
                  </p>
                </div>
              </ScrollReveal>

              {/* Right Interactive 4-Tab Production Showcase */}
              <ScrollReveal
                variant="scale-up"
                delay={100}
                className="lg:col-span-6"
              >
                <div className="rounded-[16px] border border-[#DAD1C7] bg-white p-2 sm:p-3">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] p-1 mb-3">
                    {HERO_SHOWCASE_SLIDES.map((slide) => {
                      const active = slide.id === currentHeroSlide.id;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setHeroSlideId(slide.id)}
                          className={`rounded-[6px] px-3 py-2 text-xs font-medium truncate transition-colors duration-150 ${
                            active
                              ? "bg-[#650039] text-white font-semibold"
                              : "text-[#665C62] hover:text-[#241C21] hover:bg-white"
                          }`}
                        >
                          {lang === "bn" ? slide.tabBn : slide.tabEn}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    key={currentHeroSlide.id}
                    className="rounded-[8px] border border-[#DAD1C7] overflow-hidden bg-[#FBF6EC] animate-panel-reveal"
                  >
                    <div className="bg-[#241C21] px-4 py-3 flex items-center justify-between gap-2 text-xs text-white">
                      <div className="flex items-center gap-3 min-w-0">
                        <BrandThreeDots size={6} color="#FF6633" />
                        <span className="font-medium truncate text-white/90">
                          {currentHeroSlide.windowTitle}
                        </span>
                      </div>
                      {currentHeroSlide.liveUrl ? (
                        <a
                          href={currentHeroSlide.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-[6px] bg-white/15 hover:bg-white/25 px-3 py-1 text-[11px] font-medium text-white transition-colors shrink-0"
                        >
                          <span>
                            {lang === "bn" ? "লাইভ দেখুন" : "Live site"}
                          </span>
                          <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxItem({
                              title:
                                lang === "bn"
                                  ? currentHeroSlide.tabBn
                                  : currentHeroSlide.tabEn,
                              windowLabel: currentHeroSlide.windowTitle,
                              imageUrl: currentHeroSlide.imageUrl,
                              summary:
                                lang === "bn"
                                  ? currentHeroSlide.captionBn
                                  : currentHeroSlide.captionEn,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-[6px] bg-white/15 hover:bg-white/25 px-3 py-1 text-[11px] font-medium text-white transition-colors shrink-0"
                        >
                          <Eye className="h-4 w-4" strokeWidth={1.5} />
                          <span>{lang === "bn" ? "জুম করুন" : "Zoom"}</span>
                        </button>
                      )}
                    </div>

                    <div
                      onClick={() =>
                        setLightboxItem({
                          title:
                            lang === "bn"
                              ? currentHeroSlide.tabBn
                              : currentHeroSlide.tabEn,
                          windowLabel: currentHeroSlide.windowTitle,
                          imageUrl: currentHeroSlide.imageUrl,
                          summary:
                            lang === "bn"
                              ? currentHeroSlide.captionBn
                              : currentHeroSlide.captionEn,
                          liveUrl: currentHeroSlide.liveUrl,
                        })
                      }
                      className="cursor-pointer relative h-60 sm:h-72 w-full overflow-hidden border-b border-[#DAD1C7] bg-white"
                    >
                      <img
                        src={currentHeroSlide.imageUrl}
                        alt={currentHeroSlide.windowTitle}
                        className="h-full w-full object-cover object-top"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-[8px] bg-[#241C21]/90 px-3 py-2 text-xs font-medium text-white">
                        <Eye
                          className="h-4 w-4"
                          strokeWidth={1.5}
                        />
                        <span>
                          {lang === "bn" ? "বড় করে দেখুন" : "Inspect screen"}
                        </span>
                      </span>
                    </div>

                    <div className="p-4 bg-white flex items-center justify-between gap-4">
                      <p className="text-xs text-[#665C62] leading-relaxed">
                        {lang === "bn"
                          ? currentHeroSlide.captionBn
                          : currentHeroSlide.captionEn}
                      </p>
                      <a
                        href={currentHeroSlide.serviceAnchor}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#650039] hover:underline shrink-0"
                      >
                        <span>{lang === "bn" ? "বিস্তারিত" : "Details"}</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* ===================================================================
         * 2. 7 DETAILED VISUAL SERVICE CARDS WITH CATEGORY FILTER
         * =================================================================== */}
        <section
          id="service-catalog"
          className="py-20 sm:py-28 bg-white border-b border-[#DAD1C7]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal
              variant="fade-up"
              className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#650039]">
                  {lang === "bn"
                    ? "কাস্টম ডেভেলপমেন্ট ক্যাটালগ"
                    : "7 custom engineering services"}
                </p>
                <h2 className="brand-title mt-2 text-2xl sm:text-4xl font-semibold text-[#241C21] leading-tight">
                  {lang === "bn"
                    ? "প্রত্যেকটি প্রজেক্ট আপনার বাস্তব কাজের প্রয়োজন অনুযায়ী নির্মিত"
                    : "Every system designed around how your organization works"}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#665C62] leading-relaxed">
                  {lang === "bn"
                    ? "নিচে প্রতিটি সার্ভিসের কাজের পরিধি, অন্তর্ভুক্ত সুবিধাসমূহ, সম্ভাব্য ডেলিভারি সময় এবং বাস্তব প্রিভিউ দেওয়া হলো।"
                    : "Explore what is included in each service, who it fits best, realistic delivery windows, and live interface previews."}
                </p>
              </div>

              <div className="inline-flex flex-wrap gap-1 rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC] p-1 self-start lg:self-auto tabular-nums">
                {categoryTabs.map((tab) => {
                  const active = categoryFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCategoryFilter(tab.id)}
                      className={`rounded-[8px] px-3 py-2 text-xs font-medium transition-colors duration-150 ${
                        active
                          ? "bg-[#650039] text-white font-semibold"
                          : "text-[#665C62] hover:text-[#241C21] hover:bg-white"
                      }`}
                    >
                      {lang === "bn" ? tab.bn : tab.en}
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>

            {/* All 7 Services Rendered in DOM for Full SEO & Hash Links */}
            <div className="space-y-8 sm:space-y-12">
              {CUSTOM_ENGINEERING_SERVICES.map((service, idx) => {
                const isVisible =
                  categoryFilter === "all" ||
                  service.category === categoryFilter;
                const imageFirstOnDesktop = idx % 2 === 1;
                const inquiryHref = buildWhatsAppUrl(
                  getServiceInquiryText(service.title.en)
                );

                return (
                  <article
                    key={service.id}
                    id={service.id}
                    className={
                      isVisible
                        ? "rounded-[16px] border border-[#DAD1C7] bg-[#FBF6EC] p-6 sm:p-8 scroll-mt-24 animate-panel-reveal"
                        : "hidden"
                    }
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                      {/* Visual Screenshot / UI Frame Column */}
                      <div
                        className={`lg:col-span-6 ${
                          imageFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                        }`}
                      >
                        <div className="rounded-[12px] border border-[#DAD1C7] bg-white overflow-hidden">
                          <div className="bg-[#241C21] px-4 py-3 flex items-center justify-between gap-2 text-xs text-white">
                            <div className="flex items-center gap-3 min-w-0">
                              <BrandThreeDots size={6} color="#FF6633" />
                              <span className="truncate font-mono text-[11px] text-white/90">
                                {service.windowLabel}
                              </span>
                            </div>

                            {service.liveReferenceUrl ? (
                              <a
                                href={service.liveReferenceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 hover:text-white transition-colors shrink-0"
                              >
                                <span>{service.liveReferenceText}</span>
                                <ExternalLink
                                  className="h-4 w-4"
                                  strokeWidth={1.5}
                                />
                              </a>
                            ) : (
                              <span className="text-[11px] text-white/70 shrink-0">
                                {lang === "bn" ? "কাস্টম সিস্টেম" : "Custom UI"}
                              </span>
                            )}
                          </div>

                          <div
                            onClick={() => openServiceLightbox(service)}
                            className="cursor-pointer relative h-56 sm:h-72 w-full overflow-hidden bg-[#FBF6EC]"
                          >
                            <img
                              src={service.imageUrl}
                              alt={service.title.en}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-top"
                            />
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openServiceLightbox(service);
                              }}
                              className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-[8px] bg-[#241C21]/90 hover:bg-[#650039] px-3 py-2 text-xs font-medium text-white transition-colors"
                            >
                              <Eye
                                className="h-4 w-4"
                                strokeWidth={1.5}
                              />
                              <span>
                                {lang === "bn"
                                  ? "স্ক্রিন বড় করে দেখুন"
                                  : "Inspect preview"}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Details & Deliverables Column */}
                      <div
                        className={`lg:col-span-6 space-y-6 ${
                          imageFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#650039] text-xs font-semibold text-white tabular-nums">
                            {service.number}
                          </span>
                          <span className="rounded-[6px] border border-[#DAD1C7] bg-white px-3 py-1 text-xs font-medium text-[#650039]">
                            {service.categoryLabel[lang]}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold text-[#241C21]">
                            {service.title[lang]}
                          </h3>
                          <p className="mt-3 text-sm sm:text-[15px] text-[#665C62] leading-relaxed">
                            {service.detailParagraph[lang]}
                          </p>
                        </div>

                        {/* 4 Included Feature Points */}
                        <ul className="grid grid-cols-1 gap-2 pt-1">
                          {service.featurePoints[lang].map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-3 text-xs sm:text-sm text-[#241C21]"
                            >
                              <CheckCircle2
                                className="h-4 w-4 text-[#665C62] shrink-0 mt-0.5"
                                strokeWidth={1.5}
                              />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Ideal For Chips */}
                        <div className="pt-1">
                          <div className="text-xs font-medium text-[#665C62] mb-2">
                            {lang === "bn" ? "যাদের জন্য উপযুক্ত:" : "Ideal for:"}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {service.idealFor[lang].map((tag) => (
                              <span
                                key={tag}
                                className="rounded-[6px] border border-[#DAD1C7] bg-white px-3 py-1 text-[11px] font-medium text-[#241C21]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Timeline + Tech Stack Bar */}
                        <div className="rounded-[8px] border border-[#DAD1C7] bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs tabular-nums">
                          <span className="inline-flex items-center gap-2 font-medium text-[#241C21]">
                            <Clock
                              className="h-4 w-4 text-[#665C62]"
                              strokeWidth={1.5}
                            />
                            <span>
                              {lang === "bn" ? "সময়সীমা: " : "Timeline: "}
                              <strong>{service.timeline[lang]}</strong>
                            </span>
                          </span>
                          <span className="inline-flex items-center gap-2 text-[#665C62]">
                            <Code2 className="h-4 w-4" strokeWidth={1.5} />
                            <span>{service.techStack}</span>
                          </span>
                        </div>

                        {/* Service Action Buttons */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                          <a
                            href={inquiryHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              trackLeadIntent(`service_card_${service.id}`)
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-6 py-3 text-xs sm:text-sm font-medium text-white transition-colors duration-150"
                          >
                            <MessageCircle
                              className="h-4 w-4"
                              strokeWidth={1.5}
                            />
                            <span>
                              {lang === "bn"
                                ? "কোটেশন ও বিস্তারিত জানুন"
                                : "Discuss & get quote"}
                            </span>
                          </a>

                          <button
                            type="button"
                            onClick={() =>
                              handleSelectServiceForBrief(service.id)
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-4 py-3 text-xs sm:text-sm font-medium text-[#241C21] transition-colors duration-150"
                          >
                            <span>
                              {lang === "bn"
                                ? "প্রজেক্ট ব্রিফে যুক্ত করুন"
                                : "Select in brief form"}
                            </span>
                            <ArrowDown className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* E-Commerce Cross-Link Banner for Online Sellers Landing from FB Ads */}
            <ScrollReveal
              variant="fade-up"
              className="mt-12 rounded-[16px] border border-[#DAD1C7] bg-[#FBF6EC] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <span className="inline-block rounded-[6px] bg-white border border-[#DAD1C7] px-3 py-1 text-[11px] font-semibold text-[#650039]">
                  {lang === "bn"
                    ? "ই-কমার্স ও D2C ব্র্যান্ডের জন্য"
                    : "For e-commerce & D2C brands"}
                </span>
                <h3 className="text-lg sm:text-xl font-semibold text-[#241C21]">
                  {lang === "bn"
                    ? "অনলাইন শপ বা ই-কমার্স ওয়েবসাইট বানাতে চান? ৭২ ঘণ্টায় লাইভ স্টোর প্রস্তুত"
                    : "Looking for an e-commerce store? Launch Banijjo Studio in 72 hours"}
                </h3>
                <p className="text-xs sm:text-sm text-[#665C62] leading-relaxed">
                  {lang === "bn"
                    ? "ফুড, ফ্যাশন, বিউটি, আইটি, সুপার শপ ও হোম অ্যাপ্লায়েন্সের ৬টি রেডি থিম, ১৫-সেকেন্ড COD চেকআউট, বিকাশ ও কুরিয়ার ইন্টিগ্রেশন—এককালীন ৳২৫,০০০ থেকে শুরু।"
                    : "Test 6 live industry storefronts (Food, Fashion, Beauty, IT, Super Shop & Home) with 15-second COD checkout, courier APIs, and 0% monthly commission starting at ৳25,000."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/live-store/"
                  className="inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-6 py-3 text-xs sm:text-sm font-medium text-white transition-colors duration-150"
                >
                  <MonitorPlay className="h-4 w-4" strokeWidth={1.5} />
                  <span>
                    {lang === "bn"
                      ? "লাইভ ডেমো স্টোর চালিয়ে দেখুন"
                      : "Try live store demos"}
                  </span>
                </Link>
                <Link
                  href="/#pricing"
                  className="inline-flex items-center gap-2 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-4 py-3 text-xs sm:text-sm font-medium text-[#241C21] transition-colors duration-150"
                >
                  <span>
                    {lang === "bn" ? "প্যাকেজ দেখুন" : "View packages"}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ===================================================================
         * 3. REAL LIVE CLIENT PORTFOLIO SECTION
         * =================================================================== */}
        <SelectedWorkSection lang={lang} />

        {/* ===================================================================
         * 4. 4-STEP ENGINEERING & HANDOVER WORKFLOW
         * =================================================================== */}
        <section
          id="process"
          className="py-20 sm:py-24 bg-white border-t border-b border-[#DAD1C7]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal
              variant="fade-up"
              className="max-w-2xl mx-auto text-center mb-12"
            >
              <p className="text-xs font-medium text-[#650039]">
                {lang === "bn"
                  ? "কাজের স্বচ্ছ প্রক্রিয়া"
                  : "Transparent delivery workflow"}
              </p>
              <h2 className="brand-title mt-2 text-2xl sm:text-4xl font-semibold text-[#241C21] leading-tight">
                {lang === "bn"
                  ? "পরিকল্পনা থেকে লাইভ ডিপ্লয়মেন্ট — ৪টি গোছানো ধাপে"
                  : "From initial brief to live domain handover in 4 steps"}
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ENGINEERING_PROCESS_STEPS.map((item, idx) => (
                <ScrollReveal
                  key={item.step}
                  variant="fade-up"
                  delay={idx * 80}
                  className="rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC] p-6 flex flex-col justify-between"
                >
                  <div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-[#650039] text-xs font-semibold text-white tabular-nums">
                      {item.step}
                    </span>
                    <h3 className="mt-4 text-base sm:text-lg font-semibold text-[#241C21]">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#665C62] leading-relaxed">
                      {item.desc[lang]}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
         * 4B. FULL-WIDTH CLIENT TESTIMONIALS SHOWCASE (LARGE CARDS + PORTRAIT SLOTS)
         * =================================================================== */}
        <section
          id="client-reviews"
          className="py-20 sm:py-28 bg-[#FBF6EC] border-b border-[#DAD1C7]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal
              variant="fade-up"
              className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
            >
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#650039]">
                  {lang === "bn"
                    ? "ক্লায়েন্টদের অভিজ্ঞতা"
                    : "Client experiences"}
                </p>
                <h2 className="brand-title mt-2 text-2xl sm:text-4xl font-semibold text-[#241C21] leading-tight">
                  {lang === "bn"
                    ? "যাঁরা আমাদের তৈরি ওয়েবসাইট ও সফটওয়্যার প্রতিদিন ব্যবহার করছেন"
                    : "What founders and teams say after going live"}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#665C62] leading-relaxed">
                  {lang === "bn"
                    ? "কর্পোরেট ফার্ম, অ্যাডমিশন সিআরএম এবং ই-কমার্স ব্র্যান্ডের বাস্তব কাজের অভিজ্ঞতা।"
                    : "Direct feedback from teams running our custom websites, internal CRMs, and storefronts."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setFeedbackModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-5 py-3 text-xs sm:text-sm font-medium text-white transition-colors duration-150"
                >
                  <span>
                    {lang === "bn"
                      ? "আপনার রিভিউ জমা দিন"
                      : "Submit project review"}
                  </span>
                </button>
                <Link
                  href="/feedback/"
                  className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-4 py-3 text-xs sm:text-sm font-medium text-[#241C21] transition-colors duration-150"
                >
                  <span>
                    {lang === "bn" ? "ফিডব্যাক পেজ" : "Feedback page"}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
                </Link>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
              {CLIENT_QUOTE_TEMPLATES.map((item, idx) => (
                <ScrollReveal
                  key={item.id}
                  variant="fade-up"
                  delay={idx * 80}
                  className="rounded-[16px] border border-[#DAD1C7] bg-white p-6 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-6">
                    {/* Prominent Client Portrait Slot + Identity */}
                    <div className="flex items-center gap-4">
                      {item.avatarUrl ? (
                        <img
                          src={item.avatarUrl}
                          alt={item.clientRole[lang]}
                          loading="lazy"
                          decoding="async"
                          className="h-20 w-20 sm:h-24 sm:w-24 rounded-[12px] object-cover object-top border border-[#DAD1C7] shrink-0"
                        />
                      ) : (
                        <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-[12px] border border-dashed border-[#DAD1C7] bg-[#FBF6EC] flex flex-col items-center justify-center shrink-0">
                          <span className="text-lg sm:text-xl font-semibold text-[#650039]">
                            {item.monogram}
                          </span>
                          <span className="mt-1 text-[11px] text-[#665C62]">
                            {lang === "bn" ? "ছবি" : "Photo"}
                          </span>
                        </div>
                      )}

                      <div className="min-w-0 space-y-1">
                        <span className="inline-block rounded-[6px] border border-[#DAD1C7] bg-[#FBF6EC] px-3 py-1 text-[11px] font-medium text-[#650039]">
                          {item.serviceTag[lang]}
                        </span>
                        <h3 className="text-base sm:text-lg font-semibold text-[#241C21] leading-snug">
                          {item.clientName[lang]}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#665C62] leading-snug">
                          {item.clientRole[lang]}
                        </p>
                      </div>
                    </div>

                    {/* Large Readable Quote */}
                    <blockquote className="text-base sm:text-lg text-[#241C21] leading-relaxed">
                      {item.quote[lang]}
                    </blockquote>
                  </div>

                  {/* Verified Project Footer */}
                  <div className="pt-4 border-t border-[#DAD1C7] flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono text-[#665C62] truncate">
                      {item.liveDomainLabel}
                    </span>

                    {item.liveUrl ? (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#650039] hover:underline shrink-0"
                      >
                        <span>
                          {lang === "bn" ? "লাইভ সাইট দেখুন" : "Visit live site"}
                        </span>
                        <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                      </a>
                    ) : (
                      <span className="text-[#665C62] font-medium shrink-0">
                        {lang === "bn" ? "প্রাইভেট অফিস সিস্টেম" : "Private internal hub"}
                      </span>
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
         * 5. INTERACTIVE PROJECT BRIEF & QUOTATION BUILDER (HIGH AD CONVERSION)
         * =================================================================== */}
        <section
          id="project-brief"
          className="py-20 sm:py-28 bg-white border-b border-[#DAD1C7]"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal
              variant="fade-up"
              className="max-w-2xl mb-12"
            >
              <p className="text-xs font-medium text-[#650039]">
                {lang === "bn"
                  ? "১-মিনিটে প্রজেক্ট রিকোয়ারমেন্ট ও কোটেশন"
                  : "1-minute project brief & quotation"}
              </p>
              <h2 className="brand-title mt-2 text-2xl sm:text-4xl font-semibold text-[#241C21] leading-tight">
                {lang === "bn"
                  ? "আপনার কী ধরনের ওয়েবসাইট বা সফটওয়্যার প্রয়োজন জানান"
                  : "Configure your project brief and get an exact quote"}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#665C62]">
                {lang === "bn"
                  ? "সার্ভিস ও প্রয়োজনীয় ফিচার সিলেক্ট করে পাঠালে আমাদের ইঞ্জিনিয়ারিং টিম সম্ভাব্য বাজেট ও সময়সীমা জানিয়ে দেবে।"
                  : "Select your service type and needed modules below to send a structured brief directly to our engineering team on WhatsApp."}
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Configuration Controls */}
              <div className="lg:col-span-7 rounded-[16px] border border-[#DAD1C7] bg-[#FBF6EC] p-6 sm:p-8 space-y-8">
                {/* Step 1: Choose Service */}
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-[#241C21]">
                    {lang === "bn"
                      ? "১. কোন সার্ভিসটি প্রয়োজন সিলেক্ট করুন"
                      : "1. Choose project type"}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {CUSTOM_ENGINEERING_SERVICES.map((svc) => {
                      const active = briefServiceId === svc.id;
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => setBriefServiceId(svc.id)}
                          className={`rounded-[8px] border px-4 py-3 text-left text-xs sm:text-sm font-medium transition-colors duration-150 flex items-center justify-between gap-2 ${
                            active
                              ? "border-[#650039] bg-white text-[#650039] font-semibold"
                              : "border-[#DAD1C7] bg-white/80 text-[#241C21] hover:border-[#650039]/50"
                          }`}
                        >
                          <span className="truncate">{svc.title[lang]}</span>
                          {active && (
                            <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                          )}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => setBriefServiceId("ecommerce-storefront")}
                      className={`rounded-[8px] border px-4 py-3 text-left text-xs sm:text-sm font-medium transition-colors duration-150 flex items-center justify-between gap-2 ${
                        briefServiceId === "ecommerce-storefront"
                          ? "border-[#650039] bg-white text-[#650039] font-semibold"
                          : "border-[#DAD1C7] bg-white/80 text-[#241C21] hover:border-[#650039]/50"
                      }`}
                    >
                      <span className="truncate">
                        {lang === "bn"
                          ? "ই-কমার্স ওয়েবসাইট (Banijjo Studio)"
                          : "E-commerce storefront"}
                      </span>
                      {briefServiceId === "ecommerce-storefront" && (
                        <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Step 2: Feature Modules */}
                <div className="space-y-3">
                  <label className="block text-xs font-semibold text-[#241C21]">
                    {lang === "bn"
                      ? "২. প্রয়োজনীয় সুবিধাসমূহ টিক দিন (একাধিক সিলেক্ট করা যাবে)"
                      : "2. Select needed modules (optional)"}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {BRIEF_FEATURE_CHIPS.map((chip) => {
                      const active = selectedChips.includes(chip.id);
                      return (
                        <button
                          key={chip.id}
                          type="button"
                          onClick={() => toggleChip(chip.id)}
                          className={`inline-flex items-center gap-2 rounded-[8px] border px-3 py-2 text-xs font-medium transition-colors duration-150 ${
                            active
                              ? "border-[#650039] bg-[#650039] text-white"
                              : "border-[#DAD1C7] bg-white text-[#241C21] hover:border-[#650039]"
                          }`}
                        >
                          {active && <Check className="h-4 w-4" strokeWidth={1.5} />}
                          <span>{lang === "bn" ? chip.bn : chip.en}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Optional Name & Note */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#241C21] mb-2">
                      {lang === "bn"
                        ? "৩. আপনার নাম বা প্রতিষ্ঠান (ঐচ্ছিক)"
                        : "3. Your name or company (optional)"}
                    </label>
                    <input
                      type="text"
                      value={clientOrgName}
                      onChange={(e) => setClientOrgName(e.target.value)}
                      placeholder={
                        lang === "bn"
                          ? "রাফসান / মেডিপ্লাস ক্লিনিক"
                          : "Rafsan / MediPlus Clinic"
                      }
                      className="w-full h-11 rounded-[8px] border border-[#DAD1C7] bg-white px-4 text-sm text-[#241C21] focus:border-[#650039] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#241C21] mb-2">
                      {lang === "bn"
                        ? "৪. সংক্ষিপ্ত নোট বা রেফারেন্স সাইট (ঐচ্ছিক)"
                        : "4. Short note or reference URL (optional)"}
                    </label>
                    <input
                      type="text"
                      value={clientNote}
                      onChange={(e) => setClientNote(e.target.value)}
                      placeholder={
                        lang === "bn"
                          ? "১০ জন স্টাফের লিড CRM"
                          : "Lead CRM for 10 staff"
                      }
                      className="w-full h-11 rounded-[8px] border border-[#DAD1C7] bg-white px-4 text-sm text-[#241C21] focus:border-[#650039] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Right Sticky Summary & Instant WhatsApp Dispatch */}
              <div className="lg:col-span-5 rounded-[16px] border border-[#DAD1C7] bg-[#FBF6EC] p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
                <div className="border-b border-[#DAD1C7] pb-4">
                  <span className="text-xs font-medium text-[#650039]">
                    {lang === "bn" ? "আপনার প্রজেক্ট সামারি" : "Project brief summary"}
                  </span>
                  <h3 className="mt-1 text-lg sm:text-xl font-semibold text-[#241C21]">
                    {lang === "bn"
                      ? selectedServiceObj.titleBn
                      : selectedServiceObj.titleEn}
                  </h3>
                  <p className="mt-2 text-xs text-[#665C62] inline-flex items-center gap-2 tabular-nums">
                    <Clock className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
                    <span>
                      {lang === "bn" ? "সম্ভাব্য সময়সীমা: " : "Est. delivery: "}
                      <strong className="text-[#241C21]">
                        {lang === "bn"
                          ? selectedServiceObj.timelineBn
                          : selectedServiceObj.timelineEn}
                      </strong>
                    </span>
                  </p>
                </div>

                {selectedFeatureLabels.length > 0 && (
                  <div>
                    <div className="text-xs font-medium text-[#665C62] mb-2">
                      {lang === "bn"
                        ? "নির্বাচিত মডিউলসমূহ:"
                        : "Selected modules:"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedFeatureLabels.map((lbl) => (
                        <span
                          key={lbl}
                          className="rounded-[6px] bg-white border border-[#DAD1C7] px-3 py-1 text-[11px] font-medium text-[#241C21]"
                        >
                          {lbl}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="rounded-[8px] bg-white border border-[#DAD1C7] p-4 space-y-2 text-xs text-[#241C21]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-[#665C62] shrink-0"
                      strokeWidth={1.5}
                    />
                    <span>
                      {lang === "bn"
                        ? "ফ্রি স্কোপ প্ল্যান ও লিখিত ফিক্সড কোটেশন"
                        : "Free scope review & written fixed quotation"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-[#665C62] shrink-0"
                      strokeWidth={1.5}
                    />
                    <span>
                      {lang === "bn"
                        ? "আপনার নিজস্ব ডোমেইনে SSL সহ লাইভ সেটআপ"
                        : "Live deployment on your domain with SSL"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-[#665C62] shrink-0"
                      strokeWidth={1.5}
                    />
                    <span>
                      {lang === "bn"
                        ? "৩০–৯০ দিনের ফ্রি টেকনিক্যাল ওয়ারেন্টি সাপোর্ট"
                        : "30–90 days complimentary technical warranty"}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-1 tabular-nums">
                  <a
                    href={briefWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLeadIntent("brief_submit_whatsapp")}
                    className="w-full h-12 inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-6 text-sm font-medium text-white transition-colors duration-150"
                  >
                    <MessageCircle
                      className="h-4 w-4"
                      strokeWidth={1.5}
                    />
                    <span>
                      {lang === "bn"
                        ? "WhatsApp-এ প্রজেক্ট ব্রিফ পাঠান"
                        : "Send brief on WhatsApp"}
                    </span>
                  </a>

                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    onClick={() => trackLeadIntent("brief_direct_call")}
                    className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-4 text-xs sm:text-sm font-medium text-[#241C21] transition-colors duration-150"
                  >
                    <Phone className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
                    <span>
                      {lang === "bn"
                        ? `সরাসরি কল করুন: ${PHONE_DISPLAY}`
                        : `Call directly: ${PHONE_DISPLAY}`}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
         * 6. SERVICE FAQS + FOUNDER CONSULTATION CLOSING PANEL
         * =================================================================== */}
        <section
          id="services-faq"
          className="py-20 sm:py-24 bg-[#FBF6EC] border-b border-[#DAD1C7]"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal variant="fade-up" className="text-center mb-12">
              <p className="text-xs font-medium text-[#650039]">
                {lang === "bn" ? "সাধারণ প্রশ্নোত্তর" : "Service FAQs"}
              </p>
              <h2 className="brand-title mt-2 text-2xl sm:text-4xl font-semibold text-[#241C21] leading-tight">
                {lang === "bn"
                  ? "কাস্টম ওয়েবসাইট ও সফটওয়্যার নিয়ে জরুরি প্রশ্নোত্তর"
                  : "Common questions before starting your project"}
              </h2>
            </ScrollReveal>

            <div className="space-y-3">
              {SERVICES_PAGE_FAQS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={item.q.en}
                    className={`rounded-[12px] border bg-white transition-colors duration-150 overflow-hidden ${
                      isOpen
                        ? "border-[#650039]"
                        : "border-[#DAD1C7] hover:border-[#650039]/60"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left text-sm sm:text-base font-medium text-[#241C21]"
                    >
                      <span>{item.q[lang]}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#665C62] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#650039]" : ""
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>
                    <div
                      className={
                        isOpen
                          ? "px-6 pb-4 text-xs sm:text-sm text-[#665C62] leading-relaxed animate-panel-reveal"
                          : "hidden"
                      }
                    >
                      {item.a[lang]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Closing Founder Direct Consultation Panel */}
        <section className="py-16 sm:py-24 bg-[#FBF6EC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal
              variant="scale-up"
              className="surface-dark rounded-[16px] bg-[#650039] text-white p-8 sm:p-12 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-white/20 pb-6 mb-8">
                <img
                  src="/banijjo-logo-horizontal-white.png"
                  alt="Banijjo Studio • NexteraX Digital"
                  className="h-8 sm:h-9 w-auto object-contain"
                />
                <BrandThreeDots size={8} color="#FF6633" />
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                  <img
                    src="/towhidul-islam-founder.png"
                    alt="Towhidul Islam — Founder & CEO, NexteraX Digital"
                    loading="lazy"
                    decoding="async"
                    className="h-20 w-20 rounded-[8px] object-cover border border-white/30 shrink-0"
                  />
                  <div className="space-y-2">
                    <span className="inline-block rounded-[6px] bg-white/15 px-3 py-1 text-[11px] font-medium text-white">
                      {lang === "bn"
                        ? "সরাসরি ইঞ্জিনিয়ারিং পরামর্শ"
                        : "Direct engineering consultation"}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-semibold text-white">
                      {lang === "bn"
                        ? "আপনার প্রতিষ্ঠানের প্রজেক্টটি নিয়ে সরাসরি কথা বলুন"
                        : "Discuss your website, CRM, or ERP directly with our team"}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/85 leading-relaxed max-w-xl">
                      {lang === "bn"
                        ? "আমি Towhidul Islam (Founder & CEO, NexteraX Digital) এবং আমাদের ইঞ্জিনিয়ারিং টিম আপনার প্রয়োজন শুনে সবচেয়ে কার্যকর টেকনিক্যাল সমাধান ও স্পষ্ট বাজেট পরিকল্পনা দেবো।"
                        : "Speak directly with Towhidul Islam (Founder & CEO, NexteraX Digital) and our core engineers to map out a practical architecture, timeline, and budget."}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full sm:w-auto tabular-nums">
                  <a
                    href={generalInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackLeadIntent("founder_panel_whatsapp")}
                    className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-white hover:bg-[#FBF6EC] px-6 py-3 text-sm font-semibold text-[#650039] transition-colors duration-150"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                    <span>WhatsApp: {PHONE_DISPLAY}</span>
                  </a>
                  <a
                    href={`tel:+${WHATSAPP_NUMBER}`}
                    onClick={() => trackLeadIntent("founder_panel_call")}
                    className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-white/30 bg-white/10 hover:bg-white/20 px-6 py-3 text-sm font-medium text-white transition-colors duration-150"
                  >
                    <Phone
                      className="h-4 w-4"
                      strokeWidth={1.5}
                    />
                    <span>
                      {lang === "bn" ? "সরাসরি ফোন করুন" : "Call directly"}
                    </span>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* Brand Footer */}
      <footer className="border-t border-[#DAD1C7] bg-white pt-16 pb-10 text-xs text-[#665C62]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#DAD1C7]">
            <div className="md:col-span-5 space-y-4">
              <img
                src="/banijjo-logo-horizontal.png"
                alt="Banijjo Studio"
                className="h-8 sm:h-9 w-auto object-contain"
              />
              <p className="text-xs text-[#665C62] leading-relaxed max-w-sm">
                {lang === "bn"
                  ? "ব্যবসা ও প্রতিষ্ঠানের জন্য হাই-পারফরম্যান্স ওয়েবসাইট, ই-কমার্স স্টোরফ্রন্ট, পোর্টফোলিও, অফিস সিআরএম ও ইআরপি সফটওয়্যার নির্মাতা।"
                  : "Single-brand Next.js 15 commerce platform and custom web, CRM, and ERP software engineered in Dhaka by NexteraX Digital."}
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
                    {lang === "bn" ? "ই-কমার্স ফিচার" : "E-commerce"}
                  </Link>
                </li>
                <li>
                  <Link href="/#presets" className="hover:text-[#650039]">
                    {lang === "bn" ? "স্টোর থিম" : "Store themes"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ecommerce-website-price-bangladesh/"
                    className="hover:text-[#650039]"
                  >
                    {lang === "bn" ? "ই-কমার্স খরচের গাইড" : "E-Commerce pricing"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/crm-erp-software/"
                    className="hover:text-[#650039]"
                  >
                    {lang === "bn" ? "কাস্টম CRM ও ERP" : "Custom CRM & ERP"}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/portfolio-website/"
                    className="hover:text-[#650039]"
                  >
                    {lang === "bn" ? "পোর্টফোলিও ও কর্পোরেট ওয়েব" : "Portfolio & Corporate"}
                  </Link>
                </li>
                <li>
                  <Link href="/about/" className="hover:text-[#650039]">
                    {lang === "bn" ? "আমাদের সম্পর্কে" : "About NexteraX"}
                  </Link>
                </li>
                <li>
                  <Link href="/feedback/" className="hover:text-[#650039]">
                    {lang === "bn" ? "ক্লায়েন্ট ফিডব্যাক ফর্ম" : "Client feedback"}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2 space-y-2">
              <div className="font-semibold text-[#241C21]">
                {lang === "bn" ? "লাইভ দোকান" : "Live demos"}
              </div>
              <ul className="space-y-2">
                {LIVE_DEMO_LINKS.map((item) => (
                  <li key={item.code}>
                    <Link
                      href={`/live-store/${item.code}/`}
                      className="hover:text-[#650039]"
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
                Engineered by{" "}
                <Link href="/about/" className="hover:text-[#650039] underline decoration-[#DAD1C7] underline-offset-2">
                  Towhidul Islam
                </Link>{" "}
                · NexteraX Digital · Dhaka
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 text-[#665C62]">
            <span>
              © 2026 Banijjo Studio — A NexteraX Digital Product · Updated{" "}
              <time dateTime="2026-11-30">Nov 30, 2026</time>.
            </span>

            <nav
              aria-label="Legal and policy links"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              <Link href="/privacy/" className="hover:text-[#650039]">
                {lang === "bn" ? "প্রাইভেসি পলিসি" : "Privacy policy"}
              </Link>
              <Link href="/terms/" className="hover:text-[#650039]">
                {lang === "bn" ? "ব্যবহারের শর্তাবলী" : "Terms of service"}
              </Link>
              <Link href="/refund-policy/" className="hover:text-[#650039]">
                {lang === "bn"
                  ? "রিফান্ড ও ডেলিভারি নীতিমালা"
                  : "Refund & delivery"}
              </Link>
              <Link href="/cookie-policy/" className="hover:text-[#650039]">
                {lang === "bn" ? "কুকি নীতিমালা" : "Cookie policy"}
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

      {/* Floating WhatsApp CTA */}
      <a
        href={generalInquiryUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackLeadIntent("floating_whatsapp")}
        aria-label="Chat on WhatsApp"
        className="surface-dark fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-3 text-xs sm:text-sm font-medium text-white shadow-lg transition-colors duration-150"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
        <span className="hidden sm:inline">
          {lang === "bn" ? "WhatsApp-এ কথা বলুন" : "Chat on WhatsApp"}
        </span>
      </a>

      {/* Native Custom Feedback Modal */}
      {feedbackModalOpen && (
        <div
          onClick={() => setFeedbackModalOpen(false)}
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
                onClick={() => setFeedbackModalOpen(false)}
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
                onSubmittedClose={() => setFeedbackModalOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Service Image Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241C21]/75 backdrop-blur-sm p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-[16px] border border-[#DAD1C7] bg-white overflow-hidden shadow-xl animate-panel-reveal"
          >
            <div className="bg-[#241C21] px-4 sm:px-6 py-3 flex items-center justify-between text-white">
              <div className="flex items-center gap-3 min-w-0">
                <BrandThreeDots size={6} color="#FF6633" />
                <span className="text-xs sm:text-sm font-semibold truncate">
                  {lightboxItem.title}
                </span>
                <span className="hidden sm:inline-block rounded-[4px] bg-white/10 px-2 py-0.5 text-[11px] font-mono text-white/80 truncate">
                  {lightboxItem.windowLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="rounded-[6px] bg-white/10 hover:bg-white/20 p-2 text-white transition-colors"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="max-h-[75vh] overflow-auto bg-[#FBF6EC] p-4 sm:p-6">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="w-full h-auto rounded-[8px] border border-[#DAD1C7]"
              />
            </div>

            <div className="px-4 sm:px-6 py-4 bg-white border-t border-[#DAD1C7] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <p className="text-xs text-[#665C62] line-clamp-2">
                {lightboxItem.summary}
              </p>
              <div className="flex items-center gap-3 shrink-0">
                {lightboxItem.liveUrl && (
                  <a
                    href={lightboxItem.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2 text-xs font-medium text-white transition-colors"
                  >
                    <span>
                      {lang === "bn" ? "লাইভ সাইটে যান" : "Open live site"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] px-4 py-2 text-xs font-medium text-[#241C21]"
                >
                  {lang === "bn" ? "বন্ধ করুন" : "Close"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
