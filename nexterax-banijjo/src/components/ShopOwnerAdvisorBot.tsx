"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Cpu,
  Home,
  MessageCircle,
  MonitorPlay,
  RotateCcw,
  Send,
  Shirt,
  ShoppingCart,
  Sparkles,
  Sprout,
} from "lucide-react";
import { buildWhatsAppUrl, type Lang } from "@/data/banijjo-data";
import type { PresetCode } from "@/data/live-store-presets";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BrandThreeDots } from "@/components/BrandThreeDots";

interface ChatMessage {
  id: string;
  sender: "bot" | "owner";
  text: string;
  presetAction?: PresetCode;
  actionLabel?: string;
  planHighlight?: string;
  whatsappPrompt?: string;
}

const SHOP_OWNER_TYPES: {
  id: string;
  preset: PresetCode;
  icon: React.ElementType;
  labelBn: string;
  labelEn: string;
  ownerMsgBn: string;
  ownerMsgEn: string;
  botReplyBn: string;
  botReplyEn: string;
  actionBn: string;
  actionEn: string;
}[] = [
  {
    id: "food",
    preset: "food",
    icon: Sprout,
    labelBn: "অর্গানিক ফুড ও এগ্রো",
    labelEn: "Organic food & agro",
    ownerMsgBn: "আমি মধু, ঘি বা অর্গানিক ফুড বিক্রি করি — আমার অ্যাড কনভার্সন কীভাবে বাড়বে?",
    ownerMsgEn: "I run an organic food & grocery brand — how does this setup help conversions?",
    botReplyBn:
      "ফুড ব্র্যান্ডের ক্রেতারা দ্রুত অর্ডার দিতে চান। এই থিমে ৫০০ গ্রাম বা ১ কেজি প্যাক সিলেক্টর, কম্বো অফার এবং ১৫-সেকেন্ডের ওয়ান-ট্যাপ COD চেকআউট রয়েছে, ফলে অ্যাড থেকে আসা ক্রেতা লগইন ছাড়াই অর্ডার সম্পন্ন করতে পারেন।",
    botReplyEn:
      "Food shoppers buy quickly when weights and delivery fees are clear. Our Food & Agro preset pairs pack-size selectors with a 15-second guest COD flow and free-delivery thresholds.",
    actionBn: "লাইভ ফুড স্টোর দেখুন",
    actionEn: "Open food store demo",
  },
  {
    id: "fashion",
    preset: "fashion",
    icon: Shirt,
    labelBn: "ফ্যাশন ও ক্লোদিং লেবেল",
    labelEn: "Fashion & apparel",
    ownerMsgBn: "আমার ক্লোদিং ব্র্যান্ড আছে — নতুন কালেকশন ও সাইজ স্টক কীভাবে ম্যানেজ হবে?",
    ownerMsgEn: "I own an apparel label — how does it handle seasonal drops & size stock?",
    botReplyBn:
      "ক্লোদিং লেবেলের জন্য এতে লুকবুক ব্যানার, S–XXL সাইজ পিকার এবং অ্যাটমিক স্টক লক রয়েছে। শেষ পিসটি বিক্রি হওয়ামাত্র সাইজটি লক হয়ে যায়, তাই ওভারসেল হয় না এবং আপনি নিজেই নতুন কালেকশন লাইভ করতে পারেন।",
    botReplyEn:
      "Present seasonal lookbooks with S–XXL size pickers backed by atomic stock locking — the moment your final Medium sells out, overselling is prevented automatically.",
    actionBn: "লাইভ ফ্যাশন স্টোর দেখুন",
    actionEn: "Open fashion store demo",
  },
  {
    id: "cosmetics",
    preset: "cosmetics",
    icon: Sparkles,
    labelBn: "স্কিনকেয়ার ও বিউটি",
    labelEn: "Skincare & beauty",
    ownerMsgBn: "স্কিনকেয়ার ও বিউটি ব্র্যান্ডের জন্য এতে কী কী সুবিধা আছে?",
    ownerMsgEn: "What is included for skincare & beauty brands?",
    botReplyBn:
      "প্রতিটি প্রোডাক্ট পেজে শেড ও মিলি ভ্যারিয়েন্ট, উপাদান ও ব্যবহারবিধি, প্রোমো কুপন (যেমন WELCOME10) এবং রিপিট কাস্টমার ট্র্যাকিং আগে থেকেই প্রস্তুত থাকে।",
    botReplyEn:
      "Present shade and volume pickers, structured routine and ingredient notes, promo codes, and repeat buyer tracking out of the box.",
    actionBn: "লাইভ বিউটি স্টোর দেখুন",
    actionEn: "Open beauty store demo",
  },
  {
    id: "tech",
    preset: "tech",
    icon: Cpu,
    labelBn: "আইটি ও গ্যাজেট শপ",
    labelEn: "IT, tech & gadgets",
    ownerMsgBn: "আমার আইটি ও স্মার্ট গ্যাজেট শপ আছে — স্পেসিফিকেশন ও ওয়ারেন্টি কীভাবে দেখাবো?",
    ownerMsgEn: "I sell IT gear & smart gadgets — how does it show specs & warranty?",
    botReplyBn:
      "আইটি ও গ্যাজেট থিমে স্পেসিফিকেশন টেবিল, কালার বা ওয়াটেজ ভ্যারিয়েন্ট, অফিসিয়াল ওয়ারেন্টি নোট এবং ডুপ্লিকেট অর্ডার গার্ড বিল্ট-ইন রয়েছে।",
    botReplyEn:
      "Our IT & Gadgets preset includes structured spec tables, switch and wattage variants, official warranty notes, and flash-sale stock locks.",
    actionBn: "লাইভ আইটি শপ দেখুন",
    actionEn: "Open IT & gadget demo",
  },
  {
    id: "supershop",
    preset: "supershop",
    icon: ShoppingCart,
    labelBn: "সুপার শপ ও ডেইলি মার্ট",
    labelEn: "Super shop & mart",
    ownerMsgBn: "আমি অনলাইন সুপার শপ করতে চাই — একসাথে অনেক পণ্যের কার্ট কীভাবে কাজ করবে?",
    ownerMsgEn: "I want to launch an online super shop — how does multi-item ordering work?",
    botReplyBn:
      "সুপার শপ থিমে কুইক-অ্যাড কার্ড, ডিপার্টমেন্ট মেগা মেনু, ফ্যামিলি বাজার কম্বো এবং ফ্রি ডেলিভারি প্রোগ্রেস বার রয়েছে, যাতে ক্রেতারা সহজেই ১০–১৫টি পণ্য এক কার্টে অর্ডার করতে পারেন।",
    botReplyEn:
      "Our Super Mart preset provides rapid-add cards, department aisles, family grocery bundles, and a live free-shipping bar for multi-item baskets.",
    actionBn: "লাইভ সুপার শপ দেখুন",
    actionEn: "Open super shop demo",
  },
  {
    id: "electronics",
    preset: "electronics",
    icon: Home,
    labelBn: "হোম অ্যাপ্লায়েন্স",
    labelEn: "Home & appliances",
    ownerMsgBn: "কিচেন ও হোম অ্যাপ্লায়েন্স ব্র্যান্ডের জন্য এই স্টোর কীভাবে কাজ করবে?",
    ownerMsgEn: "How does Banijjo support home & kitchen appliance stores?",
    botReplyBn:
      "হোম অ্যাপ্লায়েন্স থিমে সার্ভিস ওয়ারেন্টি হাইলাইট, মোটর ও ম্যাটেরিয়াল স্পেক, নিরাপদ ডেলিভারি জোন রুলস এবং Google JSON-LD স্কিমা যুক্ত থাকে।",
    botReplyEn:
      "Display 2-year warranty terms, motor and material specs, nationwide COD zone rules, and Google search rich snippets automatically.",
    actionBn: "লাইভ অ্যাপ্লায়েন্স শপ দেখুন",
    actionEn: "Open appliance store demo",
  },
];

const QUICK_QUESTIONS = [
  {
    id: "inbox-vs-site",
    qBn: "মেসেজে অর্ডার নেওয়ার চেয়ে নিজস্ব সাইটে কনভার্সন বেশি হয় কেন?",
    qEn: "Why does a dedicated store convert better than inbox DMs?",
    aBn: "মেসেজে রিপ্লাই দিতে দেরি হলে অনেক ক্রেতা অন্য পেজে চলে যান। নিজস্ব স্টোরে অ্যাডে ক্লিক করলেই ০.৮ সেকেন্ডে পুরো ক্যাটালগ খুলে যায়, ক্রেতা যেকোনো সময় নিজেই অর্ডার প্লেস করেন এবং Server CAPI অ্যাডের ডেটা ঠিক রাখে।",
    aEn: "Delayed DM replies lose paid ad clicks. With a sub-second store, visitors browse your catalog immediately, check out 24/7 in 15 seconds, and send accurate Server CAPI events back to Meta.",
  },
  {
    id: "no-coding",
    qBn: "ডেভেলপার ছাড়া নিজেই ক্যাম্পেইন ও ব্যানার সাজাতে পারবো?",
    qEn: "Can my team launch campaigns without a developer?",
    aBn: "হ্যাঁ। নো-কোড ব্র্যান্ড স্টুডিও দিয়ে আপনি নিজেই নতুন ব্যানার, ফ্ল্যাশ-সেল সেকশন, কুপন ও দাম আপডেট করতে পারবেন এবং মোবাইল প্রিভিউ দেখে পাবলিশ করতে পারবেন।",
    aEn: "Yes. Update hero banners, reorder homepage blocks, create promo codes, and preview on mobile inside the No-Code Brand Studio without writing code.",
  },
  {
    id: "price-plan",
    qBn: "খরচ কত এবং মাসিক কোনো কমিশন আছে কি?",
    qEn: "What is the cost, and is there any monthly cut?",
    aBn: "সেলসের ওপর ০% কমিশন এবং কোনো মাসিক ডলার ভাড়া নেই। এককালীন স্টার্টার লঞ্চপ্যাড ৳২৫,০০০ এবং কুরিয়ার, বিকাশ, Meta CAPI ও ৩০টি পণ্য সেটআপসহ বিজনেস প্রো স্কেলার ৳৪৫,০০০।",
    aEn: "0% sales commission and no monthly USD subscription. Starter Launchpad is ৳25,000 one-time, and turnkey Business Pro Scaler (with couriers, bKash, CAPI & 30 products uploaded) is ৳45,000.",
    planHighlight: "৳২৫,০০০ – ৳৪৫,০০০ · ০% মাসিক কমিশন",
  },
  {
    id: "cod-accounting",
    qBn: "কুরিয়ার ও COD ক্যাশফ্লো কীভাবে ট্র্যাক হয়?",
    qEn: "How does it track courier COD cashflow?",
    aBn: "ড্যাশবোর্ডে মোট প্লেসড অর্ডার, ডেলিভারড সেলস, হাতে পাওয়া ক্যাশ (Paid) এবং কুরিয়ারে থাকা বকেয়া COD আলাদা কলামে দেখায়, ফলে প্রতিদিনের হিসাব স্পষ্ট থাকে।",
    aEn: "Instead of mixing uncollected parcels into revenue, your workspace separates Placed Value, Delivered Sales, Paid Cash, and Pending Courier COD.",
  },
];

export function ShopOwnerAdvisorBot({
  lang,
  onLaunchPreset,
}: {
  lang: Lang;
  onLaunchPreset: (preset: PresetCode) => void;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const defaultWelcome =
    lang === "bn"
      ? "বাম পাশ থেকে আপনার ব্যবসার ক্যাটাগরি বেছে নিন অথবা নিচের যেকোনো প্রশ্নে ক্লিক করুন — আপনার স্টোরের সেটআপ ও খরচ সাথে সাথে দেখানো হবে।"
      : "Select your store category on the left or choose a question below to see the exact setup, workflow, and one-time cost.";

  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "welcome", sender: "bot", text: defaultWelcome },
  ]);

  useEffect(() => {
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === "welcome"
        ? [{ id: "welcome", sender: "bot", text: defaultWelcome }]
        : prev
    );
  }, [defaultWelcome]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping]);

  const pushExchange = (
    ownerText: string,
    botReply: Omit<ChatMessage, "id" | "sender">
  ) => {
    if (isTyping) return;
    const ownerMsg: ChatMessage = {
      id: `owner-${Date.now()}`,
      sender: "owner",
      text: ownerText,
    };
    setMessages((prev) => [...prev, ownerMsg]);
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          ...botReply,
        },
      ]);
    }, 320);
  };

  const handleSelectShopType = (item: (typeof SHOP_OWNER_TYPES)[number]) => {
    pushExchange(lang === "bn" ? item.ownerMsgBn : item.ownerMsgEn, {
      text: lang === "bn" ? item.botReplyBn : item.botReplyEn,
      presetAction: item.preset,
      actionLabel: lang === "bn" ? item.actionBn : item.actionEn,
    });
  };

  const handleSelectQuestion = (q: (typeof QUICK_QUESTIONS)[number]) => {
    pushExchange(lang === "bn" ? q.qBn : q.qEn, {
      text: lang === "bn" ? q.aBn : q.aEn,
      planHighlight: q.planHighlight,
    });
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || isTyping) return;
    setInputValue("");

    const lower = trimmed.toLowerCase();
    let replyText = "";
    let presetAction: PresetCode | undefined;
    let actionLabel: string | undefined;

    if (
      lower.includes("price") ||
      lower.includes("cost") ||
      lower.includes("কত") ||
      lower.includes("দাম") ||
      lower.includes("খরচ") ||
      lower.includes("টাকা")
    ) {
      replyText =
        lang === "bn"
          ? "০% মাসিক কমিশন। এককালীন স্টার্টার লঞ্চপ্যাড ৳২৫,০০০ এবং কুরিয়ার, বিকাশ ও ৩০টি প্রোডাক্ট সেটআপসহ বিজনেস প্রো স্কেলার ৳৪৫,০০০।"
          : "0% monthly commission. Starter Launchpad is ৳25,000 one-time, and turnkey Business Pro Scaler (with couriers, bKash & 30 products uploaded) is ৳45,000.";
    } else if (
      lower.includes("food") ||
      lower.includes("honey") ||
      lower.includes("মধু") ||
      lower.includes("ঘি") ||
      lower.includes("ফুড")
    ) {
      replyText =
        lang === "bn"
          ? "অর্গানিক ফুড ও এগ্রো ব্র্যান্ডের লাইভ স্টোরটি নিচের বাটনে ক্লিক করে চালিয়ে দেখুন।"
          : "Open our Organic Food & Agro storefront demo below.";
      presetAction = "food";
      actionLabel =
        lang === "bn" ? "লাইভ ফুড স্টোর দেখুন" : "Open food demo";
    } else if (
      lower.includes("fashion") ||
      lower.includes("cloth") ||
      lower.includes("ফ্যাশন") ||
      lower.includes("পাঞ্জাবি") ||
      lower.includes("শাড়ি") ||
      lower.includes("বুটিক")
    ) {
      replyText =
        lang === "bn"
          ? "ফ্যাশন ও ক্লোদিং ব্র্যান্ডের লুকবুক ও সাইজ স্টক ডেমোটি নিচে ক্লিক করে দেখুন।"
          : "Explore our Fashion & Apparel label storefront with size variants below.";
      presetAction = "fashion";
      actionLabel =
        lang === "bn" ? "লাইভ ফ্যাশন স্টোর দেখুন" : "Open fashion demo";
    } else if (
      lower.includes("tech") ||
      lower.includes("it") ||
      lower.includes("gadget") ||
      lower.includes("আইটি") ||
      lower.includes("গ্যাজেট") ||
      lower.includes("কম্পিউটার")
    ) {
      replyText =
        lang === "bn"
          ? "আইটি, কম্পিউটার ও স্মার্ট গ্যাজেট শপের লাইভ ডেমো স্টোরটি নিচে ক্লিক করে দেখুন।"
          : "Explore our IT, Tech & Smart Gadgets storefront demo below.";
      presetAction = "tech";
      actionLabel =
        lang === "bn" ? "লাইভ আইটি শপ দেখুন" : "Open IT & gadget demo";
    } else if (
      lower.includes("super") ||
      lower.includes("mart") ||
      lower.includes("grocery") ||
      lower.includes("সুপার") ||
      lower.includes("মার্ট") ||
      lower.includes("বাজার")
    ) {
      replyText =
        lang === "bn"
          ? "অনলাইন সুপার শপ ও ডেইলি মার্টের গ্রোসারি স্টোরফ্রন্টটি নিচে ক্লিক করে দেখুন।"
          : "Open our Super Shop & Daily Mart storefront demo below.";
      presetAction = "supershop";
      actionLabel =
        lang === "bn" ? "লাইভ সুপার শপ দেখুন" : "Open super shop demo";
    } else if (
      lower.includes("appliance") ||
      lower.includes("home") ||
      lower.includes("kitchen") ||
      lower.includes("হোম") ||
      lower.includes("কিচেন") ||
      lower.includes("ইলেকট্রনিক্স")
    ) {
      replyText =
        lang === "bn"
          ? "হোম ও কিচেন অ্যাপ্লায়েন্স ব্র্যান্ডের লাইভ স্টোরটি নিচে ক্লিক করে দেখুন।"
          : "Preview our Home & Kitchen Appliances storefront demo below.";
      presetAction = "electronics";
      actionLabel =
        lang === "bn" ? "লাইভ অ্যাপ্লায়েন্স শপ দেখুন" : "Open appliances demo";
    } else {
      replyText =
        lang === "bn"
          ? "নিচের বাটনে ক্লিক করে সরাসরি আমাদের ইঞ্জিনিয়ারিং টিমের সাথে WhatsApp-এ আপনার প্রয়োজন নিয়ে কথা বলতে পারেন।"
          : "Use the link below to discuss your exact requirements directly with our engineering team on WhatsApp.";
    }

    pushExchange(trimmed, {
      text: replyText,
      presetAction,
      actionLabel,
      whatsappPrompt: trimmed,
    });
  };

  const resetConversation = () => {
    setMessages([{ id: "welcome", sender: "bot", text: defaultWelcome }]);
  };

  return (
    <section
      ref={sectionRef}
      id="shop-owner-bot"
      className="py-20 sm:py-24 bg-white border-b border-[#DAD1C7]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Calm Studio Advisor Selector */}
          <ScrollReveal variant="fade-up" className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#650039]">
                {lang === "bn"
                  ? "স্টোর ওনার গাইড"
                  : "Merchant setup guide"}
              </p>
              <h2 className="brand-title mt-2 text-2xl sm:text-3xl font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "আপনার ব্যবসার ধরন অনুযায়ী স্টোর কীভাবে কাজ করবে দেখুন"
                  : "See how Banijjo fits your exact product category"}
              </h2>
              <p className="mt-2 text-sm text-[#665C62] leading-relaxed">
                {lang === "bn"
                  ? "মেসেজে ম্যানুয়ালি অর্ডার নেওয়ার বদলে আপনার পণ্যের ক্যাটাগরিতে কীভাবে অটোমেটিক COD চেকআউট ও স্টক কাজ করে তা বেছে নিন।"
                  : "Pick a category below to inspect how variants, COD delivery zones, and stock rules work for your store."}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-medium text-[#665C62]">
                {lang === "bn"
                  ? "ব্যবসার ক্যাটাগরি বেছে নিন"
                  : "Choose a store category"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SHOP_OWNER_TYPES.map((shop) => {
                  const Icon = shop.icon;
                  return (
                    <button
                      key={shop.id}
                      type="button"
                      onClick={() => handleSelectShopType(shop)}
                      className="group w-full flex items-center justify-between rounded-[10px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] hover:bg-white px-3 py-2.5 text-left transition-colors duration-150 active:scale-[0.98]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-white border border-[#DAD1C7] text-[#665C62] group-hover:text-[#650039] transition-colors">
                          <Icon className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                        <span className="text-xs font-medium text-[#241C21] truncate">
                          {lang === "bn" ? shop.labelBn : shop.labelEn}
                        </span>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#665C62] group-hover:text-[#650039] transition-colors"
                        strokeWidth={1.5}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Clean Interactive Q&A Window */}
          <ScrollReveal
            variant="fade-up"
            delay={80}
            className="lg:col-span-7"
          >
            <div className="rounded-[16px] border border-[#DAD1C7] bg-[#FBF6EC] shadow-soft-xl overflow-hidden flex flex-col">
              <div className="surface-dark bg-[#241C21] px-5 py-3 flex items-center justify-between text-white">
                <div className="flex items-center gap-3">
                  <BrandThreeDots size={6} color="#FF6633" />
                  <div className="flex items-center gap-2">
                    <img
                      src="/banijjo-logo-symbol-white.png"
                      alt="Banijjo Studio"
                      className="h-5 w-5 object-contain"
                    />
                    <span className="text-xs sm:text-sm font-medium text-white">
                      {lang === "bn"
                        ? "Banijjo প্রোডাক্ট গাইড"
                        : "Banijjo product guide"}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={resetConversation}
                  className="inline-flex items-center gap-1.5 rounded-[8px] bg-white/10 hover:bg-white/15 px-2.5 py-1 text-xs text-white/90 transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{lang === "bn" ? "রিসেট" : "Reset"}</span>
                </button>
              </div>

              {/* Conversation Body */}
              <div
                ref={chatScrollRef}
                className="p-5 space-y-3 max-h-[320px] min-h-[240px] overflow-y-auto bg-white"
              >
                {messages.map((msg) =>
                  msg.sender === "owner" ? (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[85%] rounded-[12px] bg-[#650039] px-4 py-2.5 text-xs sm:text-sm text-white leading-relaxed">
                        {msg.text}
                      </div>
                    </div>
                  ) : (
                    <div key={msg.id} className="flex justify-start">
                      <div className="max-w-[90%] rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC] p-4 space-y-3 text-xs sm:text-sm text-[#241C21] leading-relaxed">
                        <p>{msg.text}</p>

                        {msg.planHighlight && (
                          <div className="inline-block rounded-[6px] bg-white border border-[#DAD1C7] px-3 py-1 text-xs font-medium text-[#650039] tabular-nums">
                            {msg.planHighlight}
                          </div>
                        )}

                        {msg.presetAction && msg.actionLabel && (
                          <div>
                            <button
                              type="button"
                              onClick={() => onLaunchPreset(msg.presetAction!)}
                              className="inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2 text-xs font-medium text-white transition-colors"
                            >
                              <MonitorPlay
                                className="h-4 w-4"
                                strokeWidth={1.5}
                              />
                              <span>{msg.actionLabel}</span>
                              <ArrowRight
                                className="h-3.5 w-3.5"
                                strokeWidth={1.5}
                              />
                            </button>
                          </div>
                        )}

                        {msg.whatsappPrompt && (
                          <div>
                            <a
                              href={buildWhatsAppUrl(
                                `Hello Banijjo Studio, I have a question: ${msg.whatsappPrompt}`
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-3.5 py-2 text-xs font-medium text-[#241C21] transition-colors"
                            >
                              <MessageCircle
                                className="h-4 w-4 text-[#650039]"
                                strokeWidth={1.5}
                              />
                              <span>
                                {lang === "bn"
                                  ? "WhatsApp-এ টিমের সাথে কথা বলুন"
                                  : "Ask our team on WhatsApp"}
                              </span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                )}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="inline-flex items-center gap-1.5 rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC] px-4 py-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#665C62] animate-typing-1" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#665C62] animate-typing-2" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#665C62] animate-typing-3" />
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Question Chips */}
              <div className="border-t border-[#DAD1C7] bg-[#FBF6EC] px-4 py-3 space-y-2">
                <div className="flex flex-wrap gap-2">
                  {QUICK_QUESTIONS.map((q) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => handleSelectQuestion(q)}
                      className="rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-3 py-1.5 text-xs text-[#241C21] transition-colors"
                    >
                      {lang === "bn" ? q.qBn : q.qEn}
                    </button>
                  ))}
                </div>

                <form onSubmit={handleCustomSubmit} className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={
                      lang === "bn"
                        ? "প্রশ্ন লিখুন (যেমন: দাম কত, সুপার শপ, কুরিয়ার)"
                        : "Ask a question (pricing, super shop, courier)"
                    }
                    className="flex-1 rounded-[8px] border border-[#DAD1C7] bg-white px-3 py-2 text-xs sm:text-sm text-[#241C21] placeholder-[#665C62] focus:border-[#650039] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2 text-xs font-medium text-white transition-colors shrink-0"
                  >
                    <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>{lang === "bn" ? "পাঠান" : "Ask"}</span>
                  </button>
                </form>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
