import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SECTIONS } from "@/content/sections";
import { articlePath, getArticle, getArticles } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { ArticleView } from "@/components/article/ArticleView";

export const dynamicParams = false;
const HUBS = SECTIONS.filter(s => s.kinds && s.key !== "gotra");
const seg = (p: string) => p.replace(/\//g, "");

export async function generateStaticParams() {
  const all = await getArticles();
  return all.filter(a => HUBS.some(h => h.key === a.section)).map(a => ({ section: seg(HUBS.find(h => h.key === a.section)!.path), slug: a.slug }));
}

async function load(p: Promise<{ section: string; slug: string }>) {
  const { section, slug } = await p;
  const sec = HUBS.find(h => seg(h.path) === section);
  return sec ? getArticle(sec.key, slug) : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ section: string; slug: string }> }): Promise<Metadata> {
  const a = await load(params);
  if (!a) return {};
  return pageMeta({ title: a.titleBn ? `${a.title} (${a.titleBn})` : a.title, description: a.answer, path: articlePath(a), status: a.status, type: "article", modified: a.updated });
}

export default async function ArticlePage({ params }: { params: Promise<{ section: string; slug: string }> }) {
  const a = await load(params);
  if (!a) notFound();
  return <ArticleView a={a} />;
}
