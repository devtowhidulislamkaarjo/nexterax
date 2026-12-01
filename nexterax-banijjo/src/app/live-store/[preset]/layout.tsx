import type { Metadata } from "next";
import {
  ALL_PRESET_CODES,
  LIVE_STORE_PRESETS,
  type PresetCode,
} from "@/data/live-store-presets";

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

  const title = `${store.storeName.bn} — ${store.storeName.en}`;
  const description = `${store.tagline.bn} — ${store.categories
    .map((c) => c.name.bn)
    .join(", ")} ক্যাটাগরিতে দ্রুত হোম ডেলিভারি ও ক্যাশ অন ডেলিভারি সুবিধা।`;
  const canonicalUrl = `${SITE_URL}/live-store/${presetCode}/`;
  const heroImage = store.heroSlides[0]?.imageUrl;

  return {
    title,
    description,
    robots: {
      index: false,
      follow: true,
    },
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: store.storeName.en,
      locale: "bn_BD",
      type: "website",
      images: heroImage
        ? [
            {
              url: heroImage,
              width: 1200,
              height: 630,
              alt: `${store.storeName.bn} — ${store.tagline.bn}`,
            },
          ]
        : undefined,
    },
  };
}

export default function StorePresetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
