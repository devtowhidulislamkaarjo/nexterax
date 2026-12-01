"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  ListOrdered,
  MessageCircle,
} from "lucide-react";
import { BLOG_ARTICLES, type BlogArticle } from "@/data/blog-posts";
import { buildWhatsAppUrl, PHONE_DISPLAY, type Lang } from "@/data/banijjo-data";
import {
  localizePath,
  SiteLanguageSwitcher,
  useSiteLanguage,
} from "@/lib/i18n-routing";
import { BrandThreeDots } from "@/components/BrandThreeDots";
import { SiteMainFooter } from "@/components/SiteMainFooter";

export function BlogPostView({
  article,
  initialLang = "bn",
}: {
  article: BlogArticle;
  initialLang?: Lang;
}) {
  const [lang, setLang] = useSiteLanguage(initialLang);

  const relatedArticles = BLOG_ARTICLES.filter(
    (p) => p.slug !== article.slug
  ).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col pt-[72px] bg-[#FBF6EC] text-[#241C21]">
      <header className="fixed top-0 inset-x-0 z-50 border-b border-[#DAD1C7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-[72px]">
          <Link
            href={localizePath("/", lang)}
            className="flex items-center py-2 shrink-0"
          >
            <img
              src="/banijjo-logo-horizontal.png"
              alt="Banijjo Studio"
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
              href={localizePath("/blog/", lang)}
              className="font-semibold text-[#650039]"
            >
              {lang === "bn" ? "সকল গাইড" : "All Guides"}
            </Link>
            <Link
              href={localizePath("/ecommerce-website-price-bangladesh/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "খরচ ও ক্যালকুলেটর" : "Pricing & Calculator"}
            </Link>
            <Link
              href={localizePath("/services/", lang)}
              className="hover:text-[#650039] transition-colors"
            >
              {lang === "bn" ? "সার্ভিসসমূহ" : "Services"}
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <SiteLanguageSwitcher lang={lang} onSelectLang={setLang} />

            <a
              href={buildWhatsAppUrl(
                `Hello Banijjo Studio, I read your guide "${article.title.en}" and want to discuss our project.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors"
            >
              <MessageCircle
                className="h-4 w-4 text-[#FF6633]"
                strokeWidth={1.75}
              />
              <span>{lang === "bn" ? "পরামর্শ নিন" : "WhatsApp"}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <article className="py-12 sm:py-16 bg-white border-b border-[#DAD1C7]">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb & Back Link */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <Link
                href={localizePath("/blog/", lang)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#650039] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>
                  {lang === "bn" ? "সকল গাইডে ফিরে যান" : "Back to All Guides"}
                </span>
              </Link>

              <span className="inline-flex items-center gap-1.5 text-xs text-[#665C62]">
                <BookOpen className="h-3.5 w-3.5 text-[#650039]" />
                <span>
                  {lang === "bn"
                    ? "রিসার্চ ভিত্তিক পূর্ণাঙ্গ গাইড"
                    : "In-Depth Practical Guide"}
                </span>
              </span>
            </div>

            {/* Meta Badges */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#665C62] tabular-nums">
              <span className="rounded-[6px] bg-[#FBF6EC] border border-[#DAD1C7] px-2.5 py-0.5 font-semibold text-[#650039]">
                {article.category[lang]}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                {article.readTime[lang]}
              </span>
              <span>·</span>
              <span>
                {lang === "bn" ? "লেখক: " : "Reviewed by "}
                <Link
                  href={localizePath("/about/", lang)}
                  className="font-medium text-[#241C21] hover:text-[#650039] underline decoration-[#DAD1C7] underline-offset-2"
                >
                  Towhidul Islam
                </Link>
              </span>
              <span>·</span>
              <span>
                {lang === "bn" ? "হালনাগাদ: " : "Updated: "}
                <time dateTime={article.publishedDate}>
                  {article.publishedDate}
                </time>
              </span>
            </div>

            {/* Main Article H1 */}
            <h1 className="brand-display mt-4 text-2xl sm:text-4xl lg:text-[40px] font-semibold leading-[1.2] text-[#241C21]">
              {article.title[lang]}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#665C62] leading-relaxed">
              {article.excerpt[lang]}
            </p>

            {/* AI Overview / Direct Answer Box */}
            <div
              id="quick-answer"
              className="mt-7 rounded-[14px] border-l-4 border-l-[#650039] border border-[#DAD1C7] bg-[#FBF6EC] p-5 sm:p-6"
            >
              <p className="text-xs font-semibold text-[#650039] mb-2">
                {lang === "bn"
                  ? "এক নজরে মূল উত্তর (সারসংক্ষেপ)"
                  : "Quick Answer & Key Summary"}
              </p>
              <p className="text-sm sm:text-base text-[#241C21] leading-relaxed font-medium">
                {article.directAnswer[lang]}
              </p>
            </div>

            {/* Structured Table of Contents for Readers & Search Jump-Links */}
            {article.sections.length > 2 && (
              <nav
                aria-label={lang === "bn" ? "গাইডের সূচিপত্র" : "Table of contents"}
                className="mt-7 rounded-[12px] border border-[#DAD1C7] bg-white p-5"
              >
                <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#241C21] mb-3">
                  <ListOrdered className="h-4 w-4 text-[#650039]" />
                  <span>
                    {lang === "bn"
                      ? "এই গাইডে যা যা থাকছে (সূচিপত্র)"
                      : "What You Will Learn in This Guide"}
                  </span>
                </div>
                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  {article.sections.map((sec, idx) => (
                    <li key={idx}>
                      <a
                        href={`#section-${idx + 1}`}
                        className="text-[#665C62] hover:text-[#650039] transition-colors flex items-start gap-2"
                      >
                        <span className="font-semibold text-[#650039] shrink-0 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span className="leading-snug">
                          {sec.heading[lang].replace(/^[০-৯0-9]+\.\s*/, "")}
                        </span>
                      </a>
                    </li>
                  ))}
                  {article.faqs.length > 0 && (
                    <li>
                      <a
                        href="#article-faqs"
                        className="text-[#665C62] hover:text-[#650039] transition-colors flex items-start gap-2"
                      >
                        <span className="font-semibold text-[#650039] shrink-0">
                          •
                        </span>
                        <span>
                          {lang === "bn"
                            ? "সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর (FAQ)"
                            : "Frequently Asked Questions (FAQ)"}
                        </span>
                      </a>
                    </li>
                  )}
                </ol>
              </nav>
            )}

            {/* Main Long-Form Sections */}
            <div className="mt-10 space-y-12">
              {article.sections.map((sec, idx) => (
                <section
                  key={idx}
                  id={`section-${idx + 1}`}
                  className="space-y-4 scroll-mt-24"
                >
                  <h2 className="brand-title text-xl sm:text-2xl font-semibold text-[#241C21] leading-snug">
                    {sec.heading[lang]}
                  </h2>

                  {sec.paragraphs[lang].map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-[16px] text-[#241C21]/90 leading-[1.8]"
                    >
                      {para}
                    </p>
                  ))}

                  {/* Structured Data Table (Highly Citable by Google AI Overviews) */}
                  {sec.table && (
                    <div className="my-5 overflow-x-auto rounded-[12px] border border-[#DAD1C7] bg-white">
                      <table className="w-full text-left border-collapse min-w-[540px] text-xs sm:text-sm tabular-nums">
                        {sec.table.caption && (
                          <caption className="px-4 py-2.5 text-left text-xs font-semibold text-[#650039] bg-[#FBF6EC] border-b border-[#DAD1C7]">
                            {sec.table.caption[lang]}
                          </caption>
                        )}
                        <thead>
                          <tr className="bg-[#FBF6EC]/80 border-b border-[#DAD1C7]">
                            {sec.table.headers[lang].map((h, hIdx) => (
                              <th
                                key={hIdx}
                                className="py-3 px-4 font-semibold text-[#241C21]"
                              >
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#DAD1C7]">
                          {sec.table.rows[lang].map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="hover:bg-[#FBF6EC]/40 transition-colors"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`py-3 px-4 leading-relaxed ${
                                    cIdx === 0
                                      ? "font-semibold text-[#241C21]"
                                      : "text-[#665C62]"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Bullet Checklist */}
                  {sec.bullets && (
                    <ul className="space-y-2.5 pt-1 rounded-[12px] border border-[#DAD1C7]/80 bg-[#FBF6EC]/50 p-4 sm:p-5 text-xs sm:text-[15px] text-[#241C21]">
                      {sec.bullets[lang].map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                          <Check className="h-4 w-4 text-[#650039] shrink-0 mt-1" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Practical Pro-Tip Callout */}
                  {sec.callout && (
                    <div className="rounded-[10px] border border-[#DAD1C7] bg-[#FBF6EC] px-4 py-3.5 text-xs sm:text-sm text-[#241C21] leading-relaxed">
                      <strong className="text-[#650039]">
                        {lang === "bn" ? "বাস্তব পরামর্শ: " : "Practical Tip: "}
                      </strong>
                      <span>{sec.callout[lang]}</span>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Expanded FAQ Section */}
            {article.faqs.length > 0 && (
              <section
                id="article-faqs"
                className="mt-14 pt-10 border-t border-[#DAD1C7] space-y-4 scroll-mt-24"
              >
                <h2 className="brand-title text-xl sm:text-2xl font-semibold text-[#241C21]">
                  {lang === "bn"
                    ? "সচরাচর জিজ্ঞাসিত প্রশ্ন ও উত্তর (FAQ)"
                    : "Frequently Asked Questions (FAQ)"}
                </h2>
                <div className="space-y-3.5">
                  {article.faqs.map((f, fIdx) => (
                    <div
                      key={fIdx}
                      className="rounded-[12px] border border-[#DAD1C7] bg-[#FBF6EC]/60 p-5"
                    >
                      <h3 className="text-sm sm:text-base font-semibold text-[#241C21]">
                        {f.q[lang]}
                      </h3>
                      <p className="mt-2 text-xs sm:text-[15px] text-[#665C62] leading-relaxed">
                        {f.a[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Author E-E-A-T Attribution Box */}
            <div className="mt-12 rounded-[14px] border border-[#DAD1C7] bg-[#FBF6EC] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <img
                src="/towhidul-islam-founder.png"
                alt="Towhidul Islam, Founder and CEO of NexteraX Digital"
                loading="lazy"
                className="h-16 w-16 rounded-[10px] object-cover border border-[#DAD1C7] shrink-0"
              />
              <div className="space-y-1 text-xs sm:text-sm">
                <div className="font-semibold text-[#241C21]">
                  {lang === "bn"
                    ? "লেখক ও টেকনিক্যাল রিভিউয়ার: Towhidul Islam"
                    : "Written & Reviewed by Towhidul Islam"}
                </div>
                <div className="text-xs font-medium text-[#650039]">
                  Founder &amp; CEO · NexteraX Digital &amp; Banijjo Studio (Dhaka, Bangladesh)
                </div>
                <p className="text-xs text-[#665C62] leading-relaxed">
                  {lang === "bn"
                    ? "বাংলাদেশের অনলাইন ব্র্যান্ড, কর্পোরেট প্রতিষ্ঠান ও সেলস টিমের জন্য দ্রুতগতির Next.js 15 স্টোরফ্রন্ট, কাস্টম ওয়েব পোর্টাল এবং প্রাইভেট CRM ও ERP আর্কিটেকচার নিয়ে কাজ করছেন।"
                    : "Architecting fast Next.js 15 commerce storefronts, corporate web portals, and isolated PostgreSQL 17 CRM and ERP systems for Bangladeshi businesses."}
                </p>
              </div>
            </div>

            {/* Closing Action Banner */}
            <div className="mt-10 surface-dark rounded-[16px] bg-[#650039] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="space-y-2 max-w-xl">
                <BrandThreeDots size={6} color="#FF6633" />
                <h3 className="text-lg sm:text-xl font-semibold text-white pt-1">
                  {lang === "bn"
                    ? "আপনার নিজের ব্র্যান্ড স্টোর, কর্পোরেট সাইট বা কাস্টম সফটওয়্যার শুরু করতে চান?"
                    : "Ready to Launch Your Own Storefront, Website, or Custom CRM?"}
                </h3>
                <p className="text-xs sm:text-sm text-white/85">
                  {lang === "bn"
                    ? `সরাসরি আমাদের ইঞ্জিনিয়ারিং টিমের সাথে কথা বলুন (${PHONE_DISPLAY}) অথবা নিচের গাইড ও ক্যালকুলেটর দেখুন।`
                    : `Speak directly with our engineering team (${PHONE_DISPLAY}) or explore our packages below.`}
                </p>
              </div>
              <Link
                href={localizePath(article.ctaLink, lang)}
                className="inline-flex items-center gap-2 rounded-[8px] bg-white hover:bg-[#FBF6EC] px-5 py-3 text-xs sm:text-sm font-semibold text-[#650039] shrink-0 transition-colors"
              >
                <span>{article.ctaLabel[lang]}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>

        {/* Related Guides */}
        <section className="py-14 bg-[#FBF6EC]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="brand-title text-lg sm:text-xl font-semibold text-[#241C21]">
                {lang === "bn"
                  ? "সম্পর্কিত আরও বিস্তারিত গাইড পড়ুন"
                  : "Explore More Practical Guides"}
              </h2>
              <Link
                href={localizePath("/blog/", lang)}
                className="text-xs font-semibold text-[#650039] hover:underline"
              >
                {lang === "bn" ? "সবগুলো ১০টি গাইড দেখুন →" : "View All 10 Guides →"}
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={localizePath(`/blog/${rel.slug}/`, lang)}
                  className="rounded-[12px] border border-[#DAD1C7] bg-white hover:border-[#650039] p-5 transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="text-[11px] font-semibold text-[#650039]">
                      {rel.category[lang]}
                    </span>
                    <h3 className="mt-1.5 text-sm font-semibold text-[#241C21] leading-snug">
                      {rel.title[lang]}
                    </h3>
                    <p className="mt-2 text-xs text-[#665C62] line-clamp-2 leading-relaxed">
                      {rel.excerpt[lang]}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#650039] inline-flex items-center gap-1 pt-1">
                    <span>
                      {lang === "bn" ? "বিস্তারিত পড়ুন" : "Read Full Guide"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteMainFooter lang={lang} />
    </div>
  );
}
