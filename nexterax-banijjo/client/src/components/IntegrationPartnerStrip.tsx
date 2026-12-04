"use client";

import React from "react";
import {
  Activity,
  BarChart3,
  CreditCard,
  Package,
  Send,
  Smartphone,
  Truck,
  Zap,
} from "lucide-react";
import type { Lang } from "@/data/banijjo-data";
import { ScrollReveal } from "@/components/ScrollReveal";

interface PartnerItem {
  id: string;
  name: string;
  roleBn: string;
  roleEn: string;
  icon: React.ElementType;
}

const COURIER_AND_PAYMENT_PARTNERS: PartnerItem[] = [
  {
    id: "steadfast",
    name: "Steadfast",
    roleBn: "১ ক্লিকে কুরিয়ার বুকিং",
    roleEn: "1-click courier API",
    icon: Zap,
  },
  {
    id: "pathao",
    name: "Pathao Courier",
    roleBn: "অটো পার্সেল ও COD সিঙ্ক",
    roleEn: "Auto parcel & COD",
    icon: Truck,
  },
  {
    id: "redx",
    name: "RedX",
    roleBn: "দেশব্যাপী ডিসপ্যাচ",
    roleEn: "Nationwide dispatch",
    icon: Package,
  },
  {
    id: "ecourier",
    name: "eCourier",
    roleBn: "লাইভ পার্সেল ট্র্যাকিং",
    roleEn: "Live parcel tracking",
    icon: Truck,
  },
  {
    id: "paperfly",
    name: "Paperfly",
    roleBn: "৬৪ জেলায় হোম ডেলিভারি",
    roleEn: "64-district coverage",
    icon: Send,
  },
  {
    id: "bkash",
    name: "bKash",
    roleBn: "মার্চেন্ট টোকেনাইজড পেমেন্ট",
    roleEn: "Tokenized merchant pay",
    icon: Smartphone,
  },
  {
    id: "nagad",
    name: "Nagad",
    roleBn: "মোবাইল ব্যাংকিং গেটওয়ে",
    roleEn: "Mobile banking checkout",
    icon: Smartphone,
  },
  {
    id: "sslcommerz",
    name: "SSLCommerz",
    roleBn: "ভিসা, মাস্টারকার্ড ও ব্যাংক",
    roleEn: "Cards & net banking",
    icon: CreditCard,
  },
  {
    id: "meta-capi",
    name: "Meta Pixel + CAPI",
    roleBn: "সার্ভার সাইড অ্যাড ট্র্যাকিং",
    roleEn: "Server-side event sync",
    icon: Activity,
  },
  {
    id: "ga4",
    name: "Google Analytics 4",
    roleBn: "লাইভ ফানেল ও সেলস ডেটা",
    roleEn: "Funnel & order events",
    icon: BarChart3,
  },
];

export function IntegrationPartnerStrip({ lang }: { lang: Lang }) {
  return (
    <section className="border-b border-[#DAD1C7] bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h2 className="text-sm sm:text-base font-semibold text-[#241C21]">
              {lang === "bn"
                ? "বাংলাদেশের কুরিয়ার, পেমেন্ট গেটওয়ে ও অ্যাড ট্র্যাকিংয়ের সাথে প্রস্তুত"
                : "Ready for Bangladesh’s couriers, payment gateways & ad attribution"}
            </h2>
            <span className="text-xs font-medium text-[#665C62]">
              {lang === "bn"
                ? "১ ক্লিকে পার্সেল বুকিং ও ক্যাশফ্লো সিঙ্ক"
                : "1-click parcel dispatch & cashflow sync"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {COURIER_AND_PAYMENT_PARTNERS.map((partner) => {
              const Icon = partner.icon;
              return (
                <div
                  key={partner.id}
                  className="flex items-center gap-3 rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC]/60 hover:bg-[#FBF6EC] hover:border-[#650039]/40 p-3 transition-colors duration-150"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[#DAD1C7] bg-white text-[#665C62]">
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-medium text-[#241C21] truncate">
                      {partner.name}
                    </div>
                    <div className="text-xs text-[#665C62] truncate">
                      {lang === "bn" ? partner.roleBn : partner.roleEn}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
