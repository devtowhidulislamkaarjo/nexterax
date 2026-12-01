import React from "react";
import type { Metadata } from "next";
import {
  ALL_PRESET_CODES,
  LIVE_STORE_PRESETS,
  type PresetCode,
} from "@/data/live-store-presets";
import { StoreRouteClientView } from "@/components/StoreRouteClientView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export function generateStaticParams() {
  return ALL_PRESET_CODES.map((preset) => ({ preset }));
}

function resolvePresetCode(raw: string): PresetCode {
  return ALL_PRESET_CODES.includes(raw as PresetCode)
    ? (raw as PresetCode)
    : "food";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ preset: string }>;
}): Promise<Metadata> {
  const { preset: rawPreset } = await params;
  const presetCode = resolvePresetCode(rawPreset);
  const store = LIVE_STORE_PRESETS[presetCode];
  const canonicalUrl = `${SITE_URL}/live-store/${presetCode}/products/`;

  return {
    title: `সব পণ্য — ${store.storeName.bn} | Banijjo`,
    description: `${store.storeName.bn}-এর সকল ক্যাটাগরি ও পণ্যের তালিকা, মূল্য ও দ্রুত অর্ডার ডেমো।`,
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `সব পণ্য — ${store.storeName.bn}`,
      description: `${store.categories
        .map((c) => c.name.bn)
        .join(", ")} সেগমেন্টের সকল পণ্য এক পেজে দেখুন।`,
      url: canonicalUrl,
      siteName: store.storeName.en,
      locale: "bn_BD",
      type: "website",
    },
  };
}

export default async function StorePresetAllProductsPage({
  params,
}: {
  params: Promise<{ preset: string }>;
}) {
  const { preset: rawPreset } = await params;
  const validPreset = resolvePresetCode(rawPreset);

  return <StoreRouteClientView preset={validPreset} view="all-products" />;
}
