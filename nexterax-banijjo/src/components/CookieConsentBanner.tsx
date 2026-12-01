"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { localizePath } from "@/lib/i18n-routing";

export const CONSENT_STORAGE_KEY = "banijjo_cookie_consent_v1";
export const OPEN_COOKIE_SETTINGS_EVENT = "banijjo:open-cookie-settings";

export type ConsentChoice = "accepted" | "essential";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function applyGoogleConsentUpdate(choice: ConsentChoice) {
  if (typeof window === "undefined") return;
  const granted = choice === "accepted" ? "granted" : "denied";

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      ad_storage: granted,
      ad_user_data: granted,
      ad_personalization: granted,
      analytics_storage: granted,
    });
  } else {
    window.dataLayer.push([
      "consent",
      "update",
      {
        ad_storage: granted,
        ad_user_data: granted,
        ad_personalization: granted,
        analytics_storage: granted,
      },
    ]);
  }
}

export function openCookieSettingsModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
  }
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [docLang, setDocLang] = useState<"bn" | "en">("bn");

  useEffect(() => {
    const syncLang = () => {
      const current = document.documentElement.lang;
      setDocLang(current === "en" ? "en" : "bn");
    };
    syncLang();

    const observer = new MutationObserver(syncLang);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });

    try {
      const saved = window.localStorage.getItem(
        CONSENT_STORAGE_KEY
      ) as ConsentChoice | null;
      if (saved === "accepted" || saved === "essential") {
        applyGoogleConsentUpdate(saved);
      } else {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);

    return () => {
      observer.disconnect();
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    };
  }, []);

  const handleSelect = (choice: ConsentChoice) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage write errors in private browsing modes
    }
    applyGoogleConsentUpdate(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label={
        docLang === "bn"
          ? "কুকি ও প্রাইভেসি সম্মতি"
          : "Cookie and privacy preferences"
      }
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 rounded-[12px] border border-[#DAD1C7] bg-white p-4 sm:p-6 text-[#241C21] shadow-lg animate-panel-reveal"
    >
      <div className="space-y-3">
        <div className="text-xs font-semibold text-[#241C21]">
          {docLang === "bn"
            ? "কুকি ও বিজ্ঞাপন প্রাইভেসি সেটিংস"
            : "Cookie & advertising privacy"}
        </div>

        <p className="text-xs text-[#665C62] leading-relaxed">
          {docLang === "bn" ? (
            <>
              সাইটের পারফরম্যান্স বিশ্লেষণ এবং প্রাসঙ্গিক বিজ্ঞাপন (Google
              AdSense) প্রদর্শনের জন্য আমরা কুকিজ ব্যবহার করি। বিস্তারিত দেখুন{" "}
              <Link
                href={localizePath("/privacy/", "bn")}
                className="font-medium text-[#650039] underline underline-offset-2"
              >
                প্রাইভেসি পলিসি
              </Link>{" "}
              ও{" "}
              <Link
                href={localizePath("/cookie-policy/", "bn")}
                className="font-medium text-[#650039] underline underline-offset-2"
              >
                কুকি নীতিমালায়
              </Link>
              ।
            </>
          ) : (
            <>
              We use cookies to measure site performance and serve relevant ads
              via Google AdSense. Read our{" "}
              <Link
                href={localizePath("/privacy/", "en")}
                className="font-medium text-[#650039] underline underline-offset-2"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href={localizePath("/cookie-policy/", "en")}
                className="font-medium text-[#650039] underline underline-offset-2"
              >
                Cookie Policy
              </Link>
              .
            </>
          )}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleSelect("accepted")}
            className="rounded-[6px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2 text-xs font-medium text-white transition-colors duration-150"
          >
            {docLang === "bn" ? "সব অনুমোদন করুন" : "Accept all"}
          </button>
          <button
            type="button"
            onClick={() => handleSelect("essential")}
            className="rounded-[6px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] px-4 py-2 text-xs font-medium text-[#241C21] transition-colors duration-150"
          >
            {docLang === "bn" ? "শুধু প্রয়োজনীয়" : "Essential only"}
          </button>
        </div>
      </div>
    </aside>
  );
}
