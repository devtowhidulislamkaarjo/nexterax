import { BLOG_ARTICLES_PART1 } from "@/data/blog-posts-part1";
import { BLOG_ARTICLES_PART2 } from "@/data/blog-posts-part2";

export interface BlogSectionTable {
  caption?: { bn: string; en: string };
  headers: { bn: string[]; en: string[] };
  rows: { bn: string[][]; en: string[][] };
}

export interface BlogArticleSection {
  heading: { bn: string; en: string };
  paragraphs: { bn: string[]; en: string[] };
  bullets?: { bn: string[]; en: string[] };
  table?: BlogSectionTable;
  callout?: { bn: string; en: string };
}

export interface BlogArticle {
  slug: string;
  metaTitle: string; // Bangla title <= 55 chars
  metaDescription: string; // Bangla complete sentence <= 120 chars
  enMetaTitle: string; // English title <= 55 chars
  enMetaDescription: string; // English complete sentence <= 150 chars
  publishedDate: string;
  readTime: { bn: string; en: string };
  category: { bn: string; en: string };
  title: { bn: string; en: string };
  excerpt: { bn: string; en: string };
  directAnswer: { bn: string; en: string };
  sections: BlogArticleSection[];
  faqs: {
    q: { bn: string; en: string };
    a: { bn: string; en: string };
  }[];
  ctaLink: string;
  ctaLabel: { bn: string; en: string };
}

const affordableGuide = BLOG_ARTICLES_PART2.find(
  (a) => a.slug === "kothay-kom-dame-website-banano-jay-bangladesh"
);

export const BLOG_ARTICLES: BlogArticle[] = [
  ...(affordableGuide ? [affordableGuide] : []),
  ...BLOG_ARTICLES_PART1.filter(
    (a) => a.slug !== "ecommerce-website-cost-bangladesh"
  ),
  ...BLOG_ARTICLES_PART2.filter(
    (a) => a.slug !== "kothay-kom-dame-website-banano-jay-bangladesh"
  ),
];
