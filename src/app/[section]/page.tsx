import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SECTIONS } from "@/content/sections";
import { articlePath, getSectionArticles } from "@/lib/content";
import { breadcrumbSchema, collectionSchema, pageMeta } from "@/lib/seo";
import { Crumbs, JsonLd, Status } from "@/components/ui/bits";
import type { Article, PeriodKey } from "@/lib/types";

export const dynamicParams = false;
const HUBS = SECTIONS.filter(s => s.kinds && s.key !== "gotra");
const seg = (p: string) => p.replace(/\//g, "");
const find = (s: string) => HUBS.find(h => seg(h.path) === s);

export function generateStaticParams() { return HUBS.map(h => ({ section: seg(h.path) })); }

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const sec = find((await params).section);
  if (!sec) return {};
  return pageMeta({ title: `${sec.title} (${sec.titleBn})`, description: sec.intro, path: sec.path });
}

const PERIOD_LABEL: Record<PeriodKey, string> = { ancient: "Ancient Bengal", "early-medieval": "Early medieval", sultanate: "Sultanate", mughal: "Mughal & Nawabi", colonial: "Colonial Bengal", modern: "Modern Bengal" };
const ORDER: PeriodKey[] = ["ancient", "early-medieval", "sultanate", "mughal", "colonial", "modern"];

function Listing({ items }: { items: Article[] }) {
  return (
    <div className="entry-grid">
      {items.map(a => (
        <Link key={a.slug} href={articlePath(a)} className="entry">
          {a.titleBn && <span className="bn" lang="bn">{a.titleBn}</span>}
          <strong>{a.title}</strong>
          <p>{a.answer.length > 150 ? `${a.answer.slice(0, 147).replace(/\s+\S*$/, "")}…` : a.answer}</p>
          <span className="meta"><Status s={a.status} />{a.person?.born && <span className="tag">{a.person.born.slice(0, 4)}–{a.person.died?.slice(0, 4)}</span>}{a.geo?.district && <span className="tag">{a.geo.district}</span>}</span>
        </Link>
      ))}
    </div>
  );
}

export default async function SectionHub({ params }: { params: Promise<{ section: string }> }) {
  const sec = find((await params).section);
  if (!sec) notFound();
  const items = (await getSectionArticles(sec.key)).sort((a, b) => a.title.localeCompare(b.title));
  const crumbs = [{ name: "Home", path: "/" }, { name: sec.title, path: sec.path }];
  const byPeriod = sec.key === "history" || sec.key === "dynasties";
  const byTradition = sec.key === "temples" || sec.key === "religion";
  return (
    <>
      <header className="page-head dark">
        <div className="wrap">
          <Crumbs items={crumbs} />
          <h1>{sec.title}</h1>
          <p className="title-bn" lang="bn">{sec.titleBn}</p>
          <p className="lede measure">{sec.intro}</p>
        </div>
      </header>
      <div className="wrap" style={{ padding: "3rem var(--gutter) 5rem" }}>
        {items.length === 0 && (
          <div className="placeholder"><h3>Articles in preparation</h3><p>This section is in the editorial research queue. Entries appear here as they reach fact-check.</p></div>
        )}
        {byPeriod ? ORDER.map(p => {
          const list = items.filter(a => (a.period ?? "modern") === p);
          return list.length ? <section key={p} className="letter-group"><h2>{PERIOD_LABEL[p]}</h2><Listing items={list} /></section> : null;
        }) : byTradition ? [...new Set(items.map(a => a.tradition ?? "general"))].sort().map(t => (
          <section key={t} className="letter-group"><h2 style={{ textTransform: "capitalize" }}>{t.replace(/-/g, " ")}</h2><Listing items={items.filter(a => (a.tradition ?? "general") === t)} /></section>
        )) : <Listing items={items} />}
      </div>
      <JsonLd data={collectionSchema({ name: sec.title, path: sec.path, description: sec.intro, items: items.map(a => ({ name: a.title, path: articlePath(a) })) })} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
