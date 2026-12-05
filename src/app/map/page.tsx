import Link from "next/link";
import type { Metadata } from "next";
import { sectionByKey } from "@/content/sections";
import { articlePath, getArticles } from "@/lib/content";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { Crumbs, JsonLd } from "@/components/ui/bits";
import { MapClient } from "./MapClient";

const sec = sectionByKey("map");
export const metadata: Metadata = pageMeta({ title: "Historical Map of Bengal — Temples, Sites and Birthplaces", description: sec.intro, path: sec.path });

export default async function MapPage({ searchParams }: { searchParams: Promise<{ focus?: string }> }) {
  const { focus } = await searchParams;
  const articles = (await getArticles()).filter(a => a.geo);
  const points = articles.map(a => ({
    key: `${a.section}/${a.slug}`, title: a.title, titleBn: a.titleBn, path: articlePath(a), lat: a.geo!.lat, lng: a.geo!.lng, approximate: a.geo!.approximate,
    category: sectionByKey(a.section).nav.replace(" & Pilgrimage", "s").replace("Temples & Pilgrimages", "Temples"), period: a.period, tradition: a.tradition, district: a.geo!.district,
  })).map(p => ({ ...p, category: p.category === "Temples" || p.category.startsWith("Temples") ? "Temples" : p.category }));
  const crumbs = [{ name: "Home", path: "/" }, { name: sec.title, path: sec.path }];
  return (
    <>
      <header className="page-head dark"><div className="wrap"><Crumbs items={crumbs} /><h1>{sec.title}</h1><p className="title-bn" lang="bn">{sec.titleBn}</p><p className="lede measure">{sec.intro}</p></div></header>
      <div className="wrap" style={{ padding: "2.5rem var(--gutter) 3rem" }}>
        <MapClient points={points} focus={focus} />
        <h2 style={{ marginTop: "3rem" }}>All mapped places</h2>
        <table className="table"><thead><tr><th>Place</th><th>Category</th><th>District</th><th>Coordinates</th></tr></thead>
          <tbody>{points.map(p => <tr key={p.key}><td><Link href={p.path}>{p.title}</Link></td><td>{p.category}</td><td>{p.district ?? "—"}</td><td className="small">{p.lat.toFixed(3)}, {p.lng.toFixed(3)} {p.approximate ? "(approx.)" : ""}</td></tr>)}</tbody></table>
      </div>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
