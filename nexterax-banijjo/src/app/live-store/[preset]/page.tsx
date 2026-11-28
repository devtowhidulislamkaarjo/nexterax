import React from "react";
import {
  ALL_PRESET_CODES,
  type PresetCode,
} from "@/data/live-store-presets";
import { StoreRouteClientView } from "@/components/StoreRouteClientView";

export function generateStaticParams() {
  return ALL_PRESET_CODES.map((preset) => ({ preset }));
}

export default async function StorePresetHomePage({
  params,
}: {
  params: Promise<{ preset: string }>;
}) {
  const { preset: rawPreset } = await params;
  const validPreset: PresetCode = ALL_PRESET_CODES.includes(
    rawPreset as PresetCode
  )
    ? (rawPreset as PresetCode)
    : "food";

  return <StoreRouteClientView preset={validPreset} view="home" />;
}
