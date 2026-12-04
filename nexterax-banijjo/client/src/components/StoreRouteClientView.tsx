"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  LiveStorefrontExperience,
  type StorePageRouteView,
} from "@/components/LiveStorefrontExperience";
import {
  LIVE_STORE_PRESETS,
  type PresetCode,
} from "@/data/live-store-presets";

function StoreRouteInner({
  preset,
  view,
}: {
  preset: PresetCode;
  view: StorePageRouteView;
}) {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("cat") || "all";

  return (
    <LiveStorefrontExperience
      initialPreset={preset}
      initialView={view}
      initialCategorySlug={catParam}
    />
  );
}

export function StoreRouteClientView({
  preset,
  view,
}: {
  preset: PresetCode;
  view: StorePageRouteView;
}) {
  const storeInfo = LIVE_STORE_PRESETS[preset];

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-[#F8FAFC] text-slate-900 text-sm font-medium">
          <div
            className={`flex h-11 w-11 items-center justify-center rounded-xl text-white text-base font-bold shadow-xs ${storeInfo.theme.primaryBg}`}
          >
            {storeInfo.storeName.en.charAt(0)}
          </div>
          <span>{storeInfo.storeName.bn} লোড হচ্ছে...</span>
        </div>
      }
    >
      <StoreRouteInner preset={preset} view={view} />
    </Suspense>
  );
}
