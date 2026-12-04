"use client";

import React, { useMemo, useState } from "react";
import { Calculator, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, type Lang } from "@/data/banijjo-data";

export function EcommerceRoiCalculator({ lang }: { lang: Lang }) {
  const [monthlyOrders, setMonthlyOrders] = useState<number>(350);
  const [avgOrderValue, setAvgOrderValue] = useState<number>(1450);
  const [returnRatePct, setReturnRatePct] = useState<number>(12);
  const [courierFeeBdt, setCourierFeeBdt] = useState<number>(95);

  const stats = useMemo(() => {
    const grossPlaced = monthlyOrders * avgOrderValue;
    const returnedOrders = Math.round((monthlyOrders * returnRatePct) / 100);
    const deliveredOrders = Math.max(0, monthlyOrders - returnedOrders);
    const deliveredRevenue = deliveredOrders * avgOrderValue;
    const returnLossBdt = returnedOrders * (courierFeeBdt + 35); // courier + packing

    // 3-year platform software fees comparison (transparent 36-month math, excluding standard domain/hosting)
    const banijjo3Yr = 45000; // Business Pro one-time (Starter is ৳25,000)
    const saas3Yr = 2500 * 36; // ৳2,500/mo × 36 months = ৳90,000
    const shopify3Yr = (39 + 15) * 125 * 36; // ($39 Basic + $15 COD/CAPI apps) × ৳125 × 36 mos = ৳2,43,000

    return {
      grossPlaced,
      deliveredOrders,
      returnedOrders,
      deliveredRevenue,
      returnLossBdt,
      banijjo3Yr,
      saas3Yr,
      shopify3Yr,
      threeYearSavingsVsSaas: Math.max(0, saas3Yr - banijjo3Yr),
    };
  }, [monthlyOrders, avgOrderValue, returnRatePct, courierFeeBdt]);

  return (
    <section
      id="roi-calculator"
      className="py-16 sm:py-24 bg-white border-b border-[#DAD1C7]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 rounded-[6px] bg-[#FBF6EC] border border-[#DAD1C7] px-3 py-1 text-xs font-semibold text-[#650039]">
            <Calculator className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "ইন্টারেক্টিভ COD ক্যাশফ্লো ও ৩ বছরের খরচ ক্যালকুলেটর"
                : "Interactive COD Cashflow & 3-Year Website Cost Calculator"}
            </span>
          </div>

          <h2 className="brand-title mt-3 text-2xl sm:text-3xl font-semibold text-[#241C21]">
            {lang === "bn"
              ? "আপনার মাসিক অর্ডার অনুযায়ী আসল COD রেভিনিউ ও প্ল্যাটফর্ম সাশ্রয় হিসাব করুন"
              : "Estimate your real monthly COD revenue, courier return cost & 3-year savings"}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sliders */}
          <div className="lg:col-span-6 rounded-[14px] border border-[#DAD1C7] bg-[#FBF6EC] p-6 sm:p-7 space-y-6 tabular-nums">
            <div>
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#241C21] mb-2">
                <label htmlFor="calc-orders">
                  {lang === "bn" ? "মাসিক মোট অর্ডার সংখ্যা" : "Monthly Total Orders"}
                </label>
                <span className="text-[#650039]">{monthlyOrders} orders/mo</span>
              </div>
              <input
                id="calc-orders"
                type="range"
                min={50}
                max={3000}
                step={25}
                value={monthlyOrders}
                onChange={(e) => setMonthlyOrders(Number(e.target.value))}
                className="w-full accent-[#650039]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#241C21] mb-2">
                <label htmlFor="calc-aov">
                  {lang === "bn"
                    ? "গড় অর্ডার মূল্য (Average Order Value)"
                    : "Average Order Value (BDT)"}
                </label>
                <span className="text-[#650039]">
                  ৳{avgOrderValue.toLocaleString("en-IN")}
                </span>
              </div>
              <input
                id="calc-aov"
                type="range"
                min={400}
                max={6000}
                step={50}
                value={avgOrderValue}
                onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                className="w-full accent-[#650039]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#241C21] mb-2">
                <label htmlFor="calc-return">
                  {lang === "bn"
                    ? "কুরিয়ার রিটার্ন রেট (COD Return %)"
                    : "COD Return Rate (%)"}
                </label>
                <span className="text-[#650039]">{returnRatePct}%</span>
              </div>
              <input
                id="calc-return"
                type="range"
                min={2}
                max={35}
                step={1}
                value={returnRatePct}
                onChange={(e) => setReturnRatePct(Number(e.target.value))}
                className="w-full accent-[#650039]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#241C21] mb-2">
                <label htmlFor="calc-courier">
                  {lang === "bn"
                    ? "গড় কুরিয়ার চার্জ (ঢাকা + সারাদেশ)"
                    : "Average Courier Charge (BDT)"}
                </label>
                <span className="text-[#650039]">৳{courierFeeBdt}</span>
              </div>
              <input
                id="calc-courier"
                type="range"
                min={60}
                max={150}
                step={5}
                value={courierFeeBdt}
                onChange={(e) => setCourierFeeBdt(Number(e.target.value))}
                className="w-full accent-[#650039]"
              />
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-6 rounded-[14px] border border-[#DAD1C7] bg-white p-6 sm:p-7 space-y-5 tabular-nums shadow-soft-md">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-[10px] bg-[#FBF6EC] border border-[#DAD1C7] p-4">
                <div className="text-[11px] text-[#665C62]">
                  {lang === "bn"
                    ? "মাসিক ডেলিভার্ড সেলস"
                    : "Monthly Delivered Revenue"}
                </div>
                <div className="mt-1 text-xl sm:text-2xl font-bold text-[#146649]">
                  ৳{stats.deliveredRevenue.toLocaleString("en-IN")}
                </div>
                <div className="mt-0.5 text-[11px] text-[#665C62]">
                  {stats.deliveredOrders}{" "}
                  {lang === "bn" ? "সফল ডেলিভারি" : "successful parcels"}
                </div>
              </div>

              <div className="rounded-[10px] bg-[#FBECEE]/60 border border-[#DAD1C7] p-4">
                <div className="text-[11px] text-[#665C62]">
                  {lang === "bn"
                    ? "রিটার্ন পার্সেল কুরিয়ার ও প্যাকিং লস"
                    : "Monthly Return Courier & Pack Loss"}
                </div>
                <div className="mt-1 text-xl sm:text-2xl font-bold text-[#A22A3A]">
                  ৳{stats.returnLossBdt.toLocaleString("en-IN")}
                </div>
                <div className="mt-0.5 text-[11px] text-[#665C62]">
                  {stats.returnedOrders}{" "}
                  {lang === "bn" ? "রিটার্ন অর্ডার" : "returned parcels"}
                </div>
              </div>
            </div>

            <div className="border-t border-[#DAD1C7] pt-4 space-y-2.5 text-xs sm:text-sm">
              <div className="font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "৩ বছরের প্ল্যাটফর্ম খরচ তুলনা (3-Year Platform Cost):"
                  : "3-Year Platform Cost Comparison:"}
              </div>

              <div className="flex items-center justify-between rounded-[8px] bg-[#F6EBF1] border border-[#650039]/30 px-3.5 py-2.5 font-semibold text-[#650039]">
                <span>
                  {lang === "bn"
                    ? "Banijjo Studio Business Pro (এককালীন, ০% কমিশন)"
                    : "Banijjo Studio Business Pro (One-Time, 0% Fee)"}
                </span>
                <span>৳{stats.banijjo3Yr.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex items-center justify-between rounded-[8px] bg-[#FBF6EC] px-3.5 py-2 text-[#665C62]">
                <span>
                  {lang === "bn"
                    ? "মাসিক লোকাল SaaS (৳২,৫০০ × ৩৬ মাস)"
                    : "Monthly Local SaaS (৳2,500 × 36 mos)"}
                </span>
                <span>৳{stats.saas3Yr.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex items-center justify-between rounded-[8px] bg-[#FBF6EC] px-3.5 py-2 text-[#665C62]">
                <span>
                  {lang === "bn"
                    ? "Shopify Basic + COD অ্যাপস ($৫৪ × ৩৬ মাস)"
                    : "Shopify Basic + COD Apps ($54 × 36 mos)"}
                </span>
                <span>৳{stats.shopify3Yr.toLocaleString("en-IN")}</span>
              </div>

              <p className="text-[11px] text-[#665C62] leading-relaxed pt-1">
                {lang === "bn"
                  ? "হিসাব সূত্র: Banijjo Business Pro এককালীন ৳৪৫,০০০ (স্টার্টার ৳২৫,০০০); লোকাল SaaS ৳২,৫০০/মাস × ৩৬ মাস = ৳৯০,০০০; Shopify Basic $৩৯ + COD/CAPI অ্যাপ $১৫ = $৫৪/মাস × ৩৬ মাস × ৳১২৫ = ৳২,৪৩,০০০। (নিজস্ব ডোমেইন বছরে ~৳১,৫০০ ও ক্লাউড হোস্টিং আলাদা)।"
                  : "Formula: Banijjo Business Pro ৳45,000 one-time (Starter ৳25,000); Local SaaS ৳2,500/mo × 36 mos = ৳90,000; Shopify Basic $39 + $15 COD/CAPI apps = $54/mo × 36 mos @ ৳125/USD = ৳2,43,000 (excluding standard annual domain ~৳1,500 & server renewal)."}
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Hello Banijjo Studio, I used your ROI Calculator (~${monthlyOrders} orders/mo, AOV ৳${avgOrderValue}) and want to launch a Business Pro store.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#FF6633]" strokeWidth={1.75} />
              <span>
                {lang === "bn"
                  ? `৳${stats.threeYearSavingsVsSaas.toLocaleString("en-IN")}+ সাশ্রয়ে নিজস্ব স্টোর শুরু করুন`
                  : "Discuss Your Store Setup on WhatsApp"}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
