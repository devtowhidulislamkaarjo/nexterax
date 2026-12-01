"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, MessageCircle } from "lucide-react";
import { BLOG_ARTICLES } from "@/data/blog-posts";
import { buildWhatsAppUrl, type Lang } from "@/data/banijjo-data";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { SiteMainFooter } from "@/components/SiteMainFooter";
import {
  localizePath,
  SiteLanguageSwitcher,
  useSiteLanguage,
} from "@/lib/i18n-routing";

export function BlogIndexView({ initialLang = "bn" }: { initialLang?: Lang }) {
  const [lang, setLang] = useSiteLanguage(initialLang);

  const canonicalUrl =
    lang === "en"
      ? "https://nexterax-digital.com/en/blog/"
      : "https://nexterax-digital.com/blog/";

  const blogHubSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name:
          lang === "en"
            ? "Banijjo Studio Blog | E-Commerce & Web Engineering Guides BD"
            : "Banijjo Studio Blog | ই কমার্স ও ওয়েব ইঞ্জিনিয়ারিং গাইড বাংলাদেশ",
        inLanguage: lang === "en" ? "en" : "bn-BD",
        datePublished: "2026-12-01T00:00:00+06:00",
        dateModified: "2026-12-01T00:00:00+06:00",
        isPartOf: { "@id": "https://nexterax-digital.com/#website" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: lang === "en" ? "Home" : "হোম",
            item:
              lang === "en"
                ? "https://nexterax-digital.com/en/"
                : "https://nexterax-digital.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: lang === "en" ? "Blog & Guides" : "ব্লগ ও গাইড",
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogHubSchema) }}
      />

      <header className="fixed top-0 inset-x-0 z-50 border-b border-[#DAD1C7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-[72px]">
          <Link href={localizePath("/", lang)} className="flex items-center py-2 shrink-0">
            <img
              src="/banijjo-logo-horizontal.png"
              alt="Banijjo Studio by NexteraX Digital"
              className="h-9 sm:h-10 w-auto min-w-[144px] object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#241C21]">
            <Link
              href={localizePath("/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "হোম" : "Home"}
            </Link>
            <Link
              href={localizePath("/ecommerce-website-price-bangladesh/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "খরচের গাইড ও ক্যালকুলেটর" : "Pricing & Calculator"}
            </Link>
            <Link
              href={localizePath("/live-store/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "লাইভ ডেমো" : "Live Demos"}
            </Link>
            <Link
              href={localizePath("/services/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "সার্ভিসসমূহ" : "Services"}
            </Link>
            <Link
              href={localizePath("/blog/", lang)}
              className="font-semibold text-[#650039]"
            >
              {lang === "bn" ? "ব্লগ" : "Blog"}
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <SiteLanguageSwitcher lang={lang} onSelectLang={setLang} />

            <a
              href={buildWhatsAppUrl(
                "Hello Banijjo Studio, I read your e-commerce guides and want to discuss launching our website."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#FF6633]" strokeWidth={1.75} />
              <span>{lang === "bn" ? "ফ্রি পরামর্শ নিন" : "Talk on WhatsApp"}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-12 sm:py-20 border-b border-[#DAD1C7] bg-[#FBF6EC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-[6px] bg-white border border-[#DAD1C7] px-3 py-1 text-xs font-semibold text-[#650039]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? "বাংলাদেশি অনলাইন ব্র্যান্ড ও সফটওয়্যার রিসোর্স হাব"
                  : "Bangladesh D2C & Web Engineering Guides"}
              </span>
            </div>

            <h1 className="brand-display mt-4 text-3xl sm:text-4xl lg:text-[44px] font-semibold leading-[1.18] text-[#241C21]">
              {lang === "bn"
                ? "ই কমার্স ওয়েবসাইট খরচ, কুরিয়ার অটোমেশন ও অ্যাড কনভার্সন গাইড"
                : "Practical Guides on E-Commerce Cost, Couriers and Ad ROAS in Bangladesh"}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#665C62] leading-relaxed max-w-3xl">
              {lang === "bn"
                ? "বাংলাদেশে অনলাইন স্টোর ও কাস্টম সফটওয়্যার বড় করার বাস্তবসম্মত গাইড এখানে পাবেন, যার মধ্যে ওয়েবসাইট বাজেট, সার্ভার সাইড ট্র্যাকিং, কুরিয়ার ক্যাশফ্লো এবং ফেক ক্যাশ অন ডেলিভারি অর্ডার নিয়ন্ত্রণের কৌশল বিস্তারিতভাবে আলোচনা করা হয়েছে।"
                : "Read practical engineering playbooks written by the NexteraX Digital team in Dhaka to help Bangladeshi merchants plan website budgets, improve ad conversion tracking, automate courier dispatch, and reduce fake COD returns."}
            </p>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_ARTICLES.map((post) => (
              <article
                key={post.slug}
                className="rounded-[14px] border border-[#DAD1C7] bg-[#FBF6EC]/60 hover:bg-white hover:border-[#650039] transition-colors p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#665C62]">
                    <span className="rounded-[6px] bg-white border border-[#DAD1C7] px-2.5 py-0.5 font-semibold text-[#650039]">
                      {post.category[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime[lang]}
                    </span>
                  </div>

                  <h2 className="brand-title mt-4 text-lg sm:text-xl font-semibold text-[#241C21] leading-snug">
                    <Link
                      href={localizePath(`/blog/${post.slug}/`, lang)}
                      className="hover:text-[#650039] transition-colors"
                    >
                      {post.title[lang]}
                    </Link>
                  </h2>

                  <p className="mt-2.5 text-xs sm:text-sm text-[#665C62] leading-relaxed">
                    {post.excerpt[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DAD1C7]/70 flex items-center justify-between text-xs font-semibold text-[#650039]">
                  <Link
                    href={localizePath(`/blog/${post.slug}/`, lang)}
                    className="inline-flex items-center gap-1.5 hover:underline"
                  >
                    <span>
                      {lang === "bn" ? "পূর্ণাঙ্গ গাইড পড়ুন" : "Read Full Guide"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <BrandThreeDots size={5} color="#FF6633" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteMainFooter lang={lang} />
    </div>
  );
}
