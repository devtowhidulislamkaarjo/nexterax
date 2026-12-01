import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

const TARGET_URL = "https://nexterax-digital.com/ecommerce-website-price-bangladesh/";

export const metadata: Metadata = {
  title: "ই-কমার্স ওয়েবসাইট বানানোর খরচ কত? | Banijjo Studio",
  robots: { index: false, follow: true },
  alternates: { canonical: TARGET_URL },
};

export default function ConsolidatedCostGuideRedirectPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FBF6EC] px-4 text-center text-[#241C21]">
      <meta httpEquiv="refresh" content="0;url=/ecommerce-website-price-bangladesh/" />
      <div className="max-w-md space-y-3 rounded-[12px] border border-[#DAD1C7] bg-white p-6">
        <p className="text-sm font-medium">
          এই গাইডটি আমাদের মূল প্রাইসিং ও ক্যালকুলেটর পেজে একীভূত করা হয়েছে।
        </p>
        <Link
          href="/ecommerce-website-price-bangladesh/"
          className="inline-block rounded-[8px] bg-[#650039] px-5 py-2.5 text-xs font-semibold text-white"
        >
          ই-কমার্স ওয়েবসাইট বানানোর খরচ ও প্যাকেজ দেখুন →
        </Link>
      </div>
    </main>
  );
}
