"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/data/banijjo-data";

export const LANG_STORAGE_KEY = "banijjo_site_lang";

/**
 * Strips any leading `/en` prefix and ensures trailing slash consistency.
 */
export function stripLangPrefix(pathname: string): string {
  if (!pathname) return "/";
  if (pathname === "/en" || pathname === "/en/") return "/";
  if (pathname.startsWith("/en/")) {
    return pathname.slice(3);
  }
  return pathname;
}

/**
 * Maps an internal site path to its Bangla (`/path/`) or English (`/en/path/`) URL.
 * Demo simulator routes (`/live-store/food/` etc.) stay unprefixed while preserving language via localStorage.
 */
export function localizePath(href: string, lang: Lang): string {
  if (!href || !href.startsWith("/")) return href;

  // Separate path from hash or query
  const hashIdx = href.indexOf("#");
  const hash = hashIdx >= 0 ? href.slice(hashIdx) : "";
  const rawPath = hashIdx >= 0 ? href.slice(0, hashIdx) : href;

  const base = stripLangPrefix(rawPath || "/");

  // Demo store preset subroutes (/live-store/food/, etc.) do not have /en/ duplicates (marked noindex)
  if (
    base.startsWith("/live-store/") &&
    base !== "/live-store/" &&
    base !== "/live-store"
  ) {
    const normalizedDemo = base.endsWith("/") ? base : `${base}/`;
    return `${normalizedDemo}${hash}`;
  }

  const normalizedBase = base === "/" ? "/" : base.endsWith("/") ? base : `${base}/`;

  if (lang === "en") {
    const enPath = normalizedBase === "/" ? "/en/" : `/en${normalizedBase}`;
    return `${enPath}${hash}`;
  }

  return `${normalizedBase}${hash}`;
}

/**
 * Synchronizes page language with URL (`/en/...` vs `/...`) and persists selection in localStorage
 * so navigating across any page or opening demo stores preserves Bangla or English seamlessly.
 */
export function useSiteLanguage(initialLang: Lang = "bn"): [Lang, (next: Lang) => void] {
  const pathname = usePathname();
  const isEnRoute =
    pathname === "/en" ||
    pathname === "/en/" ||
    (pathname ? pathname.startsWith("/en/") : false);

  const [lang, setLangState] = useState<Lang>(isEnRoute ? "en" : initialLang);

  useEffect(() => {
    const resolved: Lang = isEnRoute ? "en" : initialLang;
    setLangState(resolved);
    document.documentElement.lang = resolved;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, resolved);
    } catch {
      // ignore storage errors
    }
  }, [isEnRoute, initialLang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  return [lang, setLang];
}

/**
 * Crawl-friendly Language Switcher Pill that navigates between the exact Bangla (`/path/`)
 * and English (`/en/path/`) URLs of the current page while persisting preference.
 */
export function SiteLanguageSwitcher({
  lang,
  onSelectLang,
}: {
  lang: Lang;
  onSelectLang?: (next: Lang) => void;
}) {
  const pathname = usePathname() || "/";
  const bnHref = localizePath(pathname, "bn");
  const enHref = localizePath(pathname, "en");

  const persist = (next: Lang) => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore
    }
    onSelectLang?.(next);
  };

  return (
    <div className="inline-flex items-center rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] p-0.5 text-xs font-medium shrink-0">
      <Link
        href={bnHref}
        onClick={() => persist("bn")}
        className={`rounded-[6px] px-2.5 py-1 whitespace-nowrap transition-colors duration-150 ${
          lang === "bn"
            ? "bg-white text-[#650039] shadow-2xs font-semibold"
            : "text-[#665C62] hover:text-[#241C21]"
        }`}
      >
        বাংলা
      </Link>
      <Link
        href={enHref}
        onClick={() => persist("en")}
        className={`rounded-[6px] px-2.5 py-1 whitespace-nowrap transition-colors duration-150 ${
          lang === "en"
            ? "bg-white text-[#650039] shadow-2xs font-semibold"
            : "text-[#665C62] hover:text-[#241C21]"
        }`}
      >
        EN
      </Link>
    </div>
  );
}
