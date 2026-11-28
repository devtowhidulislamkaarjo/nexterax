"use client";

import React, { useState } from "react";
import {
  Check,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Send,
  Star,
} from "lucide-react";
import { buildWhatsAppUrl, type Lang } from "@/data/banijjo-data";
import {
  CLIENT_FEEDBACK_FORM_ACTION_URL,
  CLIENT_FEEDBACK_HEADER_IMAGE,
} from "@/data/custom-services-data";

/**
 * Exact Google Form field IDs & option strings mapped to:
 * https://forms.gle/FmAuPu4WQKs2w1xe9
 */
const GF_FIELDS = {
  fullName: "entry.1248447081",
  roleAndCompany: "entry.974047753",
  websiteOrSystem: "entry.1906348463",
  serviceType: "entry.590451488",
  rating: "entry.2027356356",
  feedbackText: "entry.188687139",
  permission: "entry.1600362312",
} as const;

const SERVICE_OPTIONS: {
  value: string;
  bn: string;
  en: string;
}[] = [
  {
    value: "Business / E-Commerce Website",
    bn: "বিজনেস বা ই-কমার্স ওয়েবসাইট",
    en: "Business / E-commerce website",
  },
  {
    value: "Personal / Corporate Portfolio",
    bn: "পার্সোনাল বা কর্পোরেট পোর্টফোলিও",
    en: "Personal / corporate portfolio",
  },
  {
    value: "Custom Web Platform / System",
    bn: "কাস্টম ওয়েব প্ল্যাটফর্ম বা সিস্টেম",
    en: "Custom web platform / system",
  },
  {
    value: "Internal Office CRM",
    bn: "ইন্টারনাল অফিস সিআরএম (CRM)",
    en: "Internal office CRM",
  },
  {
    value: "Unified ERP Software",
    bn: "পূর্ণাঙ্গ ইআরপি সফটওয়্যার (ERP)",
    en: "Unified ERP software",
  },
];

const RATING_OPTIONS: {
  value: "1" | "2" | "3" | "4" | "5";
  bn: string;
  en: string;
}[] = [
  { value: "1", bn: "উন্নতি প্রয়োজন", en: "Needs work" },
  { value: "2", bn: "মোটামুটি", en: "Fair" },
  { value: "3", bn: "ভালো", en: "Good" },
  { value: "4", bn: "খুব ভালো", en: "Very good" },
  { value: "5", bn: "অসাধারণ", en: "Excellent" },
];

const PERMISSION_OPTIONS: {
  value: string;
  bn: string;
  en: string;
}[] = [
  {
    value:
      "Yes, you may publish my name, photo and feedback on the NexteraX Digital website",
    bn: "হ্যাঁ, আমার নাম, ছবি ও মতামত NexteraX Digital ওয়েবসাইটে প্রকাশ করতে পারেন",
    en: "Yes, publish my name, photo, and feedback on the NexteraX Digital website",
  },
  {
    value:
      "Publish only my company name and feedback (without a personal photo)",
    bn: "শুধুমাত্র প্রতিষ্ঠানের নাম ও মতামত প্রকাশ করুন (ব্যক্তিগত ছবি ছাড়া)",
    en: "Publish only my company name and feedback (without a personal photo)",
  },
  {
    value: "Keep it for internal review only",
    bn: "শুধুমাত্র ইন্টারনাল সার্ভিস রিভিউ হিসেবে রাখুন",
    en: "Keep it for internal review only",
  },
];

interface ClientFeedbackNativeFormProps {
  lang: Lang;
  showBanner?: boolean;
  onSubmittedClose?: () => void;
}

export function ClientFeedbackNativeForm({
  lang,
  showBanner = true,
  onSubmittedClose,
}: ClientFeedbackNativeFormProps) {
  const [fullName, setFullName] = useState("");
  const [roleAndCompany, setRoleAndCompany] = useState("");
  const [websiteOrSystem, setWebsiteOrSystem] = useState("");
  const [serviceType, setServiceType] = useState<string>(
    SERVICE_OPTIONS[0].value
  );
  const [rating, setRating] = useState<"1" | "2" | "3" | "4" | "5">("5");
  const [feedbackText, setFeedbackText] = useState("");
  const [permission, setPermission] = useState<string>(
    PERMISSION_OPTIONS[0].value
  );

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (
      !fullName.trim() ||
      !roleAndCompany.trim() ||
      !feedbackText.trim()
    ) {
      setErrorMsg(
        lang === "bn"
          ? "অনুগ্রহ করে নাম, পদবি/প্রতিষ্ঠান এবং আপনার মতামত লিখুন।"
          : "Please fill in your name, company/role, and project feedback."
      );
      return;
    }

    setSubmitting(true);

    try {
      const params = new URLSearchParams();
      params.append(GF_FIELDS.fullName, fullName.trim());
      params.append(GF_FIELDS.roleAndCompany, roleAndCompany.trim());
      if (websiteOrSystem.trim()) {
        params.append(GF_FIELDS.websiteOrSystem, websiteOrSystem.trim());
      }
      params.append(GF_FIELDS.serviceType, serviceType);
      params.append(GF_FIELDS.rating, rating);
      params.append(GF_FIELDS.feedbackText, feedbackText.trim());
      params.append(GF_FIELDS.permission, permission);

      await fetch(CLIENT_FEEDBACK_FORM_ACTION_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: params.toString(),
      });

      setSubmitted(true);
    } catch {
      setErrorMsg(
        lang === "bn"
          ? "নেটওয়ার্ক সমস্যার কারণে জমা হয়নি। অনুগ্রহ করে আবার চেষ্টা করুন।"
          : "Could not submit due to a network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName("");
    setRoleAndCompany("");
    setWebsiteOrSystem("");
    setServiceType(SERVICE_OPTIONS[0].value);
    setRating("5");
    setFeedbackText("");
    setPermission(PERMISSION_OPTIONS[0].value);
    setErrorMsg(null);
    setSubmitted(false);
  };

  const photoShareWhatsAppHref = buildWhatsAppUrl(
    `Hello NexteraX Digital, I am ${fullName.trim() || "a client"} (${
      roleAndCompany.trim() || "Project Review"
    }). I just submitted my feedback on your website and would like to share my portrait photo / company logo.`
  );

  if (submitted) {
    return (
      <div className="bg-white p-6 sm:p-8 space-y-6 animate-panel-reveal">
        {showBanner && (
          <img
            src={CLIENT_FEEDBACK_HEADER_IMAGE}
            alt="Banijjo Studio — Client Feedback & Project Review"
            className="w-full h-auto rounded-[12px] border border-[#DAD1C7]"
          />
        )}

        <div className="rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC] p-6 sm:p-8 space-y-4">
          <div className="inline-flex items-center gap-2 rounded-[6px] bg-white border border-[#DAD1C7] px-3 py-1 text-xs font-semibold text-[#650039]">
            <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
            <span>
              {lang === "bn"
                ? "মতামত সফলভাবে জমা হয়েছে"
                : "Feedback submitted"}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-semibold text-[#241C21]">
            {lang === "bn"
              ? `ধন্যবাদ, ${fullName} — আপনার মতামত আমাদের শিটে সংরক্ষিত হয়েছে`
              : `Thank you, ${fullName} — your review has been recorded`}
          </h3>

          <p className="text-sm text-[#665C62] leading-relaxed">
            {lang === "bn"
              ? "আপনার মূল্যবান ফিডব্যাক আমাদের ইঞ্জিনিয়ারিং ও সাপোর্ট টিমের কাছে পৌঁছে গেছে। ওয়েবসাইটের টেস্টিমোনিয়াল কার্ডে আপনার প্রফেশনাল ছবি বা প্রতিষ্ঠানের লোগো যুক্ত করতে চাইলে নিচের বাটনে ক্লিক করে WhatsApp-এ পাঠিয়ে দিন।"
              : "Your review has been saved directly to our client feedback sheet. If you would like your portrait photo or company logo displayed alongside your quote, send it directly on WhatsApp below."}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {permission === PERMISSION_OPTIONS[0].value && (
              <a
                href={photoShareWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-6 text-xs sm:text-sm font-medium text-white transition-colors duration-150"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                <span>
                  {lang === "bn"
                    ? "WhatsApp-এ আপনার ছবি বা লোগো পাঠান"
                    : "Send photo or logo on WhatsApp"}
                </span>
              </a>
            )}

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-4 text-xs sm:text-sm font-medium text-[#241C21] transition-colors duration-150"
            >
              <RotateCcw className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
              <span>
                {lang === "bn"
                  ? "নতুন আরেকটি মতামত দিন"
                  : "Submit another response"}
              </span>
            </button>

            {onSubmittedClose && (
              <button
                type="button"
                onClick={onSubmittedClose}
                className="inline-flex h-11 items-center justify-center rounded-[8px] border border-[#DAD1C7] bg-white hover:border-[#650039] px-4 text-xs sm:text-sm font-medium text-[#241C21] transition-colors duration-150"
              >
                {lang === "bn" ? "বন্ধ করুন" : "Close"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white p-6 sm:p-8 space-y-6"
    >
      {showBanner && (
        <img
          src={CLIENT_FEEDBACK_HEADER_IMAGE}
          alt="Banijjo Studio — Client Feedback & Project Review"
          className="w-full h-auto rounded-[12px] border border-[#DAD1C7]"
        />
      )}

      {/* Row 1: Full Name + Designation & Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#241C21] mb-2">
            {lang === "bn" ? "১. আপনার পূর্ণ নাম *" : "1. Full name *"}
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={
              lang === "bn" ? "মো. রাশেদুল ইসলাম" : "Md. Rashedul Islam"
            }
            className="w-full h-11 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC]/60 px-4 text-sm text-[#241C21] focus:border-[#650039] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#241C21] mb-2">
            {lang === "bn"
              ? "২. পদবি ও প্রতিষ্ঠানের নাম *"
              : "2. Designation & company name *"}
          </label>
          <input
            type="text"
            required
            value={roleAndCompany}
            onChange={(e) => setRoleAndCompany(e.target.value)}
            placeholder={
              lang === "bn"
                ? "Founder, LegalMax BD"
                : "Founder, LegalMax BD"
            }
            className="w-full h-11 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC]/60 px-4 text-sm text-[#241C21] focus:border-[#650039] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Row 2: Service Built + Website URL / System Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#241C21] mb-2">
            {lang === "bn"
              ? "৩. কোন সার্ভিসটি নিয়েছেন? *"
              : "3. Which service did we build? *"}
          </label>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full h-11 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC]/60 px-4 text-sm text-[#241C21] focus:border-[#650039] focus:bg-white focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {lang === "bn" ? opt.bn : opt.en}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#241C21] mb-2">
            {lang === "bn"
              ? "৪. ওয়েবসাইট লিংক বা সিস্টেমের নাম (ঐচ্ছিক)"
              : "4. Website URL or system name (optional)"}
          </label>
          <input
            type="text"
            value={websiteOrSystem}
            onChange={(e) => setWebsiteOrSystem(e.target.value)}
            placeholder={
              lang === "bn"
                ? "https://thelegalmax.com"
                : "https://thelegalmax.com"
            }
            className="w-full h-11 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC]/60 px-4 text-sm text-[#241C21] focus:border-[#650039] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Row 3: 1-5 Experience Rating */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-[#241C21]">
          {lang === "bn"
            ? "৫. আমাদের কাজের মান, ডেলিভারি গতি ও সাপোর্ট রেটিং *"
            : "5. Rate our work quality, delivery speed & support *"}
        </label>
        <div className="grid grid-cols-5 gap-2 tabular-nums">
          {RATING_OPTIONS.map((item) => {
            const selected = Number(item.value) <= Number(rating);
            const exact = item.value === rating;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setRating(item.value)}
                className={`rounded-[8px] border p-3 text-center transition-colors duration-150 flex flex-col items-center justify-center gap-1 ${
                  exact
                    ? "border-[#650039] bg-[#650039] text-white"
                    : selected
                    ? "border-[#650039]/50 bg-[#F6EBF1] text-[#650039]"
                    : "border-[#DAD1C7] bg-[#FBF6EC]/60 text-[#665C62] hover:border-[#650039]/40"
                }`}
              >
                <div className="inline-flex items-center gap-1 text-sm font-semibold">
                  <Star
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    fill={selected ? "currentColor" : "none"}
                  />
                  <span>{item.value}</span>
                </div>
                <span
                  className={`hidden sm:block text-[11px] truncate max-w-full ${
                    exact ? "text-white/90" : "text-[#665C62]"
                  }`}
                >
                  {lang === "bn" ? item.bn : item.en}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 4: Brief Feedback */}
      <div>
        <label className="block text-xs font-semibold text-[#241C21] mb-2">
          {lang === "bn"
            ? "৬. প্রজেক্টটি নিয়ে আপনার সংক্ষিপ্ত মতামত (২–৩ লাইনে) *"
            : "6. Your brief feedback about the project (2–3 lines) *"}
        </label>
        <textarea
          rows={4}
          required
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          placeholder={
            lang === "bn"
              ? "ওয়েবসাইট বা সফটওয়্যারটি আপনার প্রতিদিনের কাজ কীভাবে সহজ করেছে এবং আমাদের সাপোর্ট কেমন লেগেছে লিখুন..."
              : "Share how the website or software helped your operations and how our team supported you..."
          }
          className="w-full rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC]/60 p-4 text-sm text-[#241C21] leading-relaxed focus:border-[#650039] focus:bg-white focus:outline-none"
        />
      </div>

      {/* Row 5: Permission to Feature */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-[#241C21]">
          {lang === "bn"
            ? "৭. ওয়েবসাইটে প্রকাশের সম্মতি *"
            : "7. Permission to feature *"}
        </label>
        <div className="space-y-2">
          {PERMISSION_OPTIONS.map((opt) => {
            const active = permission === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setPermission(opt.value)}
                className={`w-full rounded-[8px] border px-4 py-3 text-left text-xs sm:text-sm transition-colors duration-150 flex items-center justify-between gap-3 ${
                  active
                    ? "border-[#650039] bg-[#F6EBF1] text-[#241C21] font-medium"
                    : "border-[#DAD1C7] bg-[#FBF6EC]/60 text-[#665C62] hover:border-[#650039]/40"
                }`}
              >
                <span>{lang === "bn" ? opt.bn : opt.en}</span>
                <span
                  className={`inline-flex h-4 w-4 items-center justify-center rounded-[4px] border shrink-0 ${
                    active
                      ? "border-[#650039] bg-[#650039] text-white"
                      : "border-[#DAD1C7] bg-white"
                  }`}
                >
                  {active && <Check className="h-3 w-3" strokeWidth={1.5} />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-[8px] border border-[#B42318]/30 bg-[#FEF3F2] px-4 py-3 text-xs font-medium text-[#B42318]">
          {errorMsg}
        </div>
      )}

      {/* Submit Bar */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#DAD1C7]">
        <p className="text-xs text-[#665C62]">
          {lang === "bn"
            ? "সাবমিট করার পর চাইলে আপনার ছবি বা লোগো WhatsApp-এ পাঠাতে পারবেন।"
            : "After submitting, you can optionally send your portrait or logo on WhatsApp."}
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] disabled:opacity-60 px-8 text-sm font-medium text-white transition-colors duration-150 shrink-0"
        >
          <Send className="h-4 w-4" strokeWidth={1.5} />
          <span>
            {submitting
              ? lang === "bn"
                ? "জমা হচ্ছে..."
                : "Submitting..."
              : lang === "bn"
              ? "মতামত জমা দিন"
              : "Submit review"}
          </span>
        </button>
      </div>
    </form>
  );
}
