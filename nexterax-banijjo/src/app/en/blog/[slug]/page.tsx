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

  const bnUrl = `${SITE_URL}/blog/${post.slug}/`;
  const enUrl = `${SITE_URL}/en/blog/${post.slug}/`;
  return {
    title: post.enMetaTitle,
    description: post.enMetaDescription,
    alternates: {
      canonical: enUrl,
      languages: {
        "bn-BD": bnUrl,
        en: enUrl,
        "en-US": enUrl,
        "x-default": bnUrl,
      },
    },
    openGraph: {
      title: post.enMetaTitle,
      description: post.enMetaDescription,
      url: enUrl,
      siteName: "Banijjo Studio | NexteraX Digital",
      locale: "en_US",
      alternateLocale: ["bn_BD"],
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
    twitter: {
      card: "summary_large_image",
      title: post.enMetaTitle,
      description: post.enMetaDescription,
      images: ["/banijjo-social-preview.jpg"],
    },
  };
}

export default async function EnglishBlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_ARTICLES.find((p) => p.slug === slug);
  if (!post) notFound();

  const enUrl = `${SITE_URL}/en/blog/${post.slug}/`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${enUrl}#article`,
        headline: post.title.en,
        description: post.enMetaDescription,
        inLanguage: "en",
        datePublished: `${post.publishedDate}T00:00:00+06:00`,
        dateModified: `${post.publishedDate}T00:00:00+06:00`,
        author: {
          "@type": "Person",
          name: "Towhidul Islam",
          url: `${SITE_URL}/en/about/`,
        },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: enUrl,
        image: `${SITE_URL}/banijjo-social-preview.jpg`,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${enUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/en/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: `${SITE_URL}/en/blog/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title.en,
            item: enUrl,
          },
        ],
      },
      ...(post.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${enUrl}#faq`,
              mainEntity: post.faqs.map((f) => ({
                "@type": "Question",
                name: f.q.en,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: f.a.en,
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
      <BlogPostView article={post} initialLang="en" />
    </>
  );
}
