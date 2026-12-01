import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_ARTICLES } from "@/data/blog-posts";
import { BlogPostView } from "@/components/BlogPostView";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexterax-digital.com";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_ARTICLES.find((p) => p.slug === slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}/`;
  const enUrl = `${SITE_URL}/en/blog/${post.slug}/`;
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        "bn-BD": url,
        en: enUrl,
        "en-US": enUrl,
        "x-default": url,
      },
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url,
      siteName: "Banijjo Studio | NexteraX Digital",
      locale: "bn_BD",
      alternateLocale: ["en_US"],
      type: "article",
      publishedTime: `${post.publishedDate}T00:00:00+06:00`,
      modifiedTime: `${post.publishedDate}T00:00:00+06:00`,
      images: [
        {
          url: "/banijjo-social-preview.jpg",
          width: 1200,
          height: 630,
          alt: post.title.en,
        },
      ],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_ARTICLES.find((p) => p.slug === slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${post.slug}/`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: post.title.bn,
        description: post.metaDescription,
        inLanguage: "bn-BD",
        datePublished: `${post.publishedDate}T00:00:00+06:00`,
        dateModified: `${post.publishedDate}T00:00:00+06:00`,
        author: {
          "@type": "Person",
          name: "Towhidul Islam",
          url: `${SITE_URL}/about/`,
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: url,
        image: `${SITE_URL}/banijjo-social-preview.jpg`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "হোম", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "ব্লগ",
            item: `${SITE_URL}/blog/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title.bn,
            item: url,
          },
        ],
      },
      ...(post.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
              mainEntity: post.faqs.map((f) => ({
                "@type": "Question",
                name: f.q.bn,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: f.a.bn,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <BlogPostView article={post} initialLang="bn" />
    </>
  );
}
