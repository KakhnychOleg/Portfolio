import type { BlogCategory, Post } from "../types";
import { post as aiSearch } from "./ai-search-optimization";
import { post as coreWebVitals } from "./core-web-vitals-guide";
import { post as multilingual } from "./multilingual-website-hreflang";
import { post as seoChecklist } from "./technical-seo-launch-checklist";
import { post as brief } from "./website-brief-template";
import { post as cost } from "./website-cost-factors";
import { post as takeover } from "./website-takeover-checklist";
import { post as wix } from "./wix-to-wordpress-migration";
import { post as cms } from "./wordpress-vs-headless-cms";

export const blogCategories: BlogCategory[] = [
  "development",
  "performance-seo",
  "cms-ecommerce",
  "business",
];

/** Newest first; ties keep the order below. */
export const posts: Post[] = [
  coreWebVitals,
  wix,
  cost,
  takeover,
  seoChecklist,
  cms,
  aiSearch,
  brief,
  multilingual,
].sort((a, b) => b.date.localeCompare(a.date));
