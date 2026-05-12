import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  fetchBlogPostById,
  pickHtmlContent,
  pickTranslatedString,
  stripHtml,
} from "@/lib/blog-posts";

import XeberArticleClient from "../XeberArticleClient";

export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogPostById(slug);
  if (!post) return { title: "Xəbər tapılmadı | AzLubriTech" };
  const title = pickTranslatedString(post.translations, "az", "title") || "Xəbər";
  const rawDesc =
    pickTranslatedString(post.translations, "az", "metaDescription") ||
    stripHtml(pickHtmlContent(post, "az"));
  const description = rawDesc.length > 160 ? `${rawDesc.slice(0, 157)}…` : rawDesc;
  return {
    title: `${title.slice(0, 60)} | AzLubriTech`,
    description: description || undefined,
  };
}

export default async function XeberDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await fetchBlogPostById(slug);
  if (!post) notFound();

  return <XeberArticleClient post={post} />;
}
