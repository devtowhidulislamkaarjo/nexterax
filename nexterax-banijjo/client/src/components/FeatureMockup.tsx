"use client";

import React from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  CornerDownRight,
  Eye,
  Folder,
  FolderTree,
  Globe,
  Layers,
  Lock,
  MoveVertical,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import type { FeaturePillar, Lang } from "@/data/banijjo-data";
import { BrandThreeDots } from "@/components/BrandThreeDots";

export function FeatureMockup({
  type,
  lang,
}: {
  type: FeaturePillar["mockupType"];
  lang: Lang;
}) {
  if (type === "builder") {
    return (
      <div className="rounded-[12px] border border-[#DAD1C7] bg-white p-4 sm:p-5 shadow-soft-md text-[#241C21]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DAD1C7] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <BrandThreeDots size={6} color="#FF6633" />
            <span className="text-xs font-medium text-[#241C21]">
              Banijjo Builder · Draft 14
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] px-3 py-1 text-xs font-medium text-[#241C21]">
              <RotateCcw className="h-3.5 w-3.5 text-[#665C62]" strokeWidth={1.5} />
              <span>Rollback</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] px-3 py-1 text-xs font-medium text-[#241C21]">
              <Eye className="h-3.5 w-3.5 text-[#665C62]" strokeWidth={1.5} />
              <span>Preview</span>
            </span>
            <span className="inline-flex items-center rounded-[8px] bg-[#650039] px-3 py-1 text-xs font-medium text-white">
              Publish
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-5 space-y-2 rounded-[10px] bg-[#FBF6EC] p-3 border border-[#DAD1C7]">
            <div className="text-xs font-medium text-[#665C62] mb-2">
              {lang === "bn" ? "হোমপেজ সেকশন" : "Storefront sections"}
            </div>
            {[
              "1. Hero banner",
              "2. Category grid (6)",
              "3. Featured products",
              "4. Promotion callout",
              "5. Shop notes & FAQ",
            ].map((item, i) => (
              <div
                key={item}
                className={`flex items-center justify-between rounded-[8px] px-3 py-2 text-xs ${
                  i === 1
                    ? "bg-[#650039] text-white font-medium"
                    : "bg-white text-[#241C21] border border-[#DAD1C7]"
                }`}
              >
                <span className="truncate">{item}</span>
                <MoveVertical
                  className={`h-4 w-4 shrink-0 ${
                    i === 1 ? "text-white/75" : "text-[#665C62]"
                  }`}
                  strokeWidth={1.5}
                />
              </div>
            ))}
          </div>

          <div className="sm:col-span-7 rounded-[10px] bg-[#FBF6EC] p-4 border border-[#DAD1C7] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="rounded-[6px] bg-[#EAF4F0] px-2 py-0.5 text-xs font-medium text-[#146649]">
                  Live preview
                </span>
                <span className="text-xs text-[#665C62]">
                  Desktop / Mobile
                </span>
              </div>
              <div className="rounded-[8px] bg-[#650039] p-4 mb-3 text-white">
                <div className="text-xs text-white/80">
                  Banijjo Organic Food
                </div>
                <div className="text-sm font-semibold text-white mt-1">
                  Sundarban Honey & Pure Ghee
                </div>
                <div className="mt-3 inline-block rounded-[6px] bg-white px-3 py-1 text-xs font-medium text-[#650039]">
                  Explore collection
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 tabular-nums">
                {[
                  { name: "Honey (500g)", price: "৳590" },
                  { name: "Dates (500g)", price: "৳880" },
                  { name: "Ghee (500g)", price: "৳760" },
                ].map((p) => (
                  <div
                    key={p.name}
                    className="rounded-[8px] bg-white border border-[#DAD1C7] p-2 text-center"
                  >
                    <div className="text-xs text-[#665C62]">{p.name}</div>
                    <div className="text-xs font-semibold text-[#241C21] mt-0.5">
                      {p.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-[#DAD1C7] flex items-center justify-between text-xs text-[#665C62]">
              <span>6 ready themes</span>
              <span className="text-[#146649] font-medium">1-click restore</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "storefront") {
    return (
      <div className="rounded-[12px] border border-[#DAD1C7] bg-white p-4 sm:p-5 shadow-soft-md text-[#241C21]">
        <div className="flex items-center justify-between border-b border-[#DAD1C7] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
            <span className="text-xs font-medium text-[#241C21]">
              1-step guest COD order
            </span>
          </div>
          <span className="rounded-[6px] bg-[#EAF4F0] px-2.5 py-0.5 text-xs font-medium text-[#146649]">
            Verified BD phone
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-2 rounded-[10px] bg-[#FBF6EC] p-4 border border-[#DAD1C7]">
            <div className="text-xs font-medium text-[#241C21]">
              {lang === "bn"
                ? "ক্রেতার তথ্য (লগইন ছাড়াই)"
                : "Buyer details (no login needed)"}
            </div>
            <div className="rounded-[8px] bg-white border border-[#DAD1C7] px-3 py-2 text-xs text-[#241C21]">
              নাম: মো: রাহাত ইসলাম
            </div>
            <div className="rounded-[8px] bg-[#EAF4F0] border border-[#146649]/40 px-3 py-2 text-xs text-[#241C21] font-medium flex items-center justify-between tabular-nums">
              <span>01601401607</span>
              <span className="inline-flex items-center gap-1 text-[#146649] text-xs">
                <Check className="h-3.5 w-3.5" strokeWidth={1.5} /> Valid
              </span>
            </div>
            <div className="rounded-[8px] bg-white border border-[#DAD1C7] px-3 py-2 text-xs text-[#241C21]">
              ধানমন্ডি, ঢাকা ১২0৯
            </div>
            <div className="flex gap-2 text-xs tabular-nums">
              <span className="flex-1 rounded-[8px] bg-[#650039] px-3 py-2 text-center font-medium text-white">
                ঢাকা সিটি (৳60)
              </span>
              <span className="flex-1 rounded-[8px] bg-white border border-[#DAD1C7] px-3 py-2 text-center text-[#665C62]">
                ঢাকার বাইরে (৳120)
              </span>
            </div>
          </div>

          <div className="rounded-[10px] bg-[#FBF6EC] p-4 border border-[#DAD1C7] flex flex-col justify-between tabular-nums">
            <div className="space-y-2">
              <div className="text-xs font-medium text-[#241C21]">
                Order #1008 summary
              </div>
              <div className="flex justify-between text-xs text-[#665C62]">
                <span>Sundarban Honey (500g × 2)</span>
                <span className="font-medium text-[#241C21]">৳1,180</span>
              </div>
              <div className="flex justify-between text-xs text-[#146649] font-medium">
                <span>Discount (WELCOME10)</span>
                <span>-৳118</span>
              </div>
              <div className="flex justify-between text-xs text-[#665C62]">
                <span>Delivery (Inside Dhaka)</span>
                <span>৳60</span>
              </div>
              <div className="border-t border-[#DAD1C7] pt-2 flex justify-between text-sm font-semibold text-[#241C21]">
                <span>Total due (COD)</span>
                <span className="text-[#650039]">৳1,122</span>
              </div>
            </div>
            <div className="mt-3 rounded-[8px] bg-[#650039] py-2.5 text-center text-xs font-medium text-white inline-flex items-center justify-center gap-2">
              <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
              <span>অর্ডার নিশ্চিত করুন</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "categories") {
    return (
      <div className="rounded-[12px] border border-[#DAD1C7] bg-white p-4 sm:p-5 shadow-soft-md text-[#241C21]">
        <div className="flex items-center justify-between border-b border-[#DAD1C7] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <FolderTree className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
            <span className="text-xs font-medium text-[#241C21]">
              Nested category tree & auto redirects
            </span>
          </div>
          <span className="rounded-[6px] bg-[#FBF6EC] border border-[#DAD1C7] px-2.5 py-0.5 text-xs text-[#665C62]">
            Drag to reorder
          </span>
        </div>
        <div className="space-y-2 text-xs">
          <div className="rounded-[8px] bg-[#FBF6EC] border border-[#DAD1C7] p-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-medium text-[#241C21]">
              <Folder className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
              <span>Organic foods</span>
            </span>
            <span className="text-[#665C62] font-mono text-xs">
              /categories/organic-foods
            </span>
          </div>
          <div className="ml-6 rounded-[8px] bg-[#F6EBF1] border border-[#650039]/30 p-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-medium text-[#650039]">
              <CornerDownRight className="h-4 w-4 text-[#650039]" strokeWidth={1.5} />
              <span>Natural honey</span>
            </span>
            <span className="text-[#650039] font-mono text-xs">
              /organic-foods/honey
            </span>
          </div>
          <div className="ml-12 rounded-[8px] bg-[#FBF6EC] border border-[#DAD1C7] p-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[#241C21]">
              <CornerDownRight className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
              <span>Sundarban raw honey</span>
            </span>
            <span className="rounded-[6px] bg-[#EAF4F0] px-2 py-0.5 text-xs font-medium text-[#146649]">
              308 redirect active
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "inventory") {
    return (
      <div className="rounded-[12px] border border-[#DAD1C7] bg-white p-4 sm:p-5 shadow-soft-md text-[#241C21]">
        <div className="flex items-center justify-between border-b border-[#DAD1C7] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
            <span className="text-xs font-medium text-[#241C21]">
              PostgreSQL 17 stock & order safeguards
            </span>
          </div>
          <span className="rounded-[6px] bg-[#EAF4F0] px-2.5 py-0.5 text-xs font-medium text-[#146649]">
            ACID protected
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-[8px] bg-[#FBF6EC] border border-[#DAD1C7] p-3">
            <div className="text-[#665C62]">Order reference</div>
            <div className="font-semibold text-[#241C21] mt-1">
              No duplicate orders
            </div>
            <p className="text-xs text-[#665C62] mt-1 leading-relaxed">
              Repeated mobile taps keep the same order reference instead of creating duplicates.
            </p>
          </div>
          <div className="rounded-[8px] bg-[#F6EBF1] border border-[#650039]/25 p-3">
            <div className="text-[#650039] font-medium">Stock lock</div>
            <div className="font-semibold text-[#241C21] mt-1">
              0% overselling
            </div>
            <p className="text-xs text-[#665C62] mt-1 leading-relaxed">
              Locks the final item in stock so two buyers never claim the same piece.
            </p>
          </div>
          <div className="rounded-[8px] bg-[#FBF6EC] border border-[#DAD1C7] p-3">
            <div className="text-[#665C62]">Exact totals</div>
            <div className="font-semibold text-[#241C21] mt-1">
              Verified prices
            </div>
            <p className="text-xs text-[#665C62] mt-1 leading-relaxed">
              Prices, discounts, and delivery fees are verified on the server.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (type === "admin") {
    return (
      <div className="rounded-[12px] border border-[#DAD1C7] bg-white p-4 sm:p-5 shadow-soft-md text-[#241C21]">
        <div className="flex items-center justify-between border-b border-[#DAD1C7] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
            <span className="text-xs font-medium text-[#241C21]">
              Merchant workspace · COD & cash breakdown
            </span>
          </div>
          <span className="text-xs text-[#665C62]">Today · BDT</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3 tabular-nums">
          <div className="rounded-[8px] bg-[#FBF6EC] border border-[#DAD1C7] p-3">
            <div className="text-xs text-[#665C62]">Placed orders</div>
            <div className="text-sm font-semibold text-[#241C21] mt-1">
              ৳485,200
            </div>
          </div>
          <div className="rounded-[8px] bg-[#EAF4F0] border border-[#146649]/25 p-3">
            <div className="text-xs font-medium text-[#146649]">
              Paid (collected)
            </div>
            <div className="text-sm font-semibold text-[#146649] mt-1">
              ৳392,500
            </div>
          </div>
          <div className="rounded-[8px] bg-[#FDF5E6] border border-[#805100]/25 p-3">
            <div className="text-xs font-medium text-[#805100]">
              Pending COD
            </div>
            <div className="text-sm font-semibold text-[#805100] mt-1">
              ৳78,400
            </div>
          </div>
          <div className="rounded-[8px] bg-[#FBECEE] border border-[#A22A3A]/25 p-3">
            <div className="text-xs font-medium text-[#A22A3A]">Returned</div>
            <div className="text-sm font-semibold text-[#A22A3A] mt-1">
              ৳14,300
            </div>
          </div>
        </div>
        <div className="rounded-[8px] bg-[#FBF6EC] border border-[#DAD1C7] p-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#241C21]">
          <span className="text-[#805100]">Pending</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#665C62]" strokeWidth={1.5} />
          <span className="text-[#245C82]">In review</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#665C62]" strokeWidth={1.5} />
          <span>Shipped</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#665C62]" strokeWidth={1.5} />
          <span className="inline-flex items-center gap-1 rounded-[6px] bg-[#EAF4F0] px-2 py-0.5 text-[#146649]">
            <span>Paid / Delivered</span>
            <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
        </div>
      </div>
    );
  }

  if (type === "security") {
    return (
      <div className="rounded-[12px] border border-[#DAD1C7] bg-white p-4 sm:p-5 shadow-soft-md text-[#241C21]">
        <div className="flex items-center justify-between border-b border-[#DAD1C7] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
            <span className="text-xs font-medium text-[#241C21]">
              Team roles & encrypted API vault
            </span>
          </div>
          <span className="rounded-[6px] bg-[#EAF4F0] px-2.5 py-0.5 text-xs font-medium text-[#146649]">
            2FA enabled
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {[
            {
              role: "Shop owner",
              access: "Full settings, 2FA & encrypted keys",
            },
            {
              role: "Store manager",
              access: "Products, orders, discounts & reports",
            },
            {
              role: "Order operator",
              access: "Confirm & ship parcels only",
            },
            {
              role: "Content editor",
              access: "Storefront pages, photos & SEO only",
            },
          ].map((r) => (
            <div
              key={r.role}
              className="rounded-[8px] bg-[#FBF6EC] border border-[#DAD1C7] p-3"
            >
              <div className="flex items-center gap-2 font-medium text-[#241C21]">
                <Lock className="h-3.5 w-3.5 text-[#665C62]" strokeWidth={1.5} />
                <span>{r.role}</span>
              </div>
              <div className="text-xs text-[#665C62] mt-1">{r.access}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "seo") {
    return (
      <div className="rounded-[12px] border border-[#DAD1C7] bg-white p-4 sm:p-5 shadow-soft-md text-[#241C21]">
        <div className="flex items-center justify-between border-b border-[#DAD1C7] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
            <span className="text-xs font-medium text-[#241C21]">
              Search & link preview output
            </span>
          </div>
          <span className="rounded-[6px] bg-[#EBF2F7] px-2.5 py-0.5 text-xs font-medium text-[#245C82]">
            JSON-LD schema
          </span>
        </div>
        <div className="rounded-[8px] bg-[#FBF6EC] border border-[#DAD1C7] p-4 space-y-2">
          <div className="text-xs text-[#146649]">
            https://yourshop.com › products › sundarban-honey
          </div>
          <div className="text-sm font-semibold text-[#650039]">
            Sundarban Raw Khalisha Honey (1kg)
          </div>
          <div className="text-xs text-[#665C62] leading-relaxed tabular-nums">
            <span className="text-[#146649] font-medium">
              In stock (500g) · ৳590
            </span>{" "}
            — Live price, stock status, and structured product details in Google and social previews.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[12px] border border-[#DAD1C7] bg-white p-4 sm:p-5 shadow-soft-md text-[#241C21]">
      <div className="flex items-center justify-between border-b border-[#DAD1C7] pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-[#665C62]" strokeWidth={1.5} />
          <span className="text-xs font-medium text-[#241C21]">
            Single-brand deployment
          </span>
        </div>
        <span className="rounded-[6px] bg-[#EAF4F0] px-2.5 py-0.5 text-xs font-medium text-[#146649]">
          100% isolated
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        {[
          "Your own custom domain & SSL",
          "Dedicated PostgreSQL 17 database",
          "Guided shop setup wizard",
          "0% sales commission forever",
        ].map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-[8px] bg-[#FBF6EC] border border-[#DAD1C7] p-3 font-medium text-[#241C21]"
          >
            <CheckCircle2
              className="h-4 w-4 text-[#146649] shrink-0"
              strokeWidth={1.5}
            />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
