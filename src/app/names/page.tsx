import type { Metadata } from "next";
import { getNames, namePath } from "@/lib/content";
import { breadcrumbSchema, collectionSchema, pageMeta } from "@/lib/seo";
import { Crumbs, JsonLd } from "@/components/ui/bits";
import { NameExplorer } from "@/components/directory/NameExplorer";

const INTRO = "Bengali first names for boys and girls, and gender-neutral names — with Bengali spelling, Roman spelling, meaning, language of origin and cultural association.";
export const metadata: Metadata = pageMeta({ title: "Bengali Names with Meanings — Boys, Girls and Gender-Neutral (বাংলা নাম)", description: INTRO, path: "/names/" });

export default async function NamesPage() {
  const names = await getNames();
  const crumbs = [{ name: "Home", path: "/" }, { name: "Bengali Names", path: "/names/" }];
  return (
    <>
      <header className="page-head dark"><div className="wrap">
        <Crumbs items={crumbs} /><h1>Bengali Names</h1><p className="title-bn" lang="bn">বাংলা নাম ও তার অর্থ</p><p className="lede measure">{INTRO}</p>
      </div></header>
      <div className="wrap" style={{ padding: "2.5rem var(--gutter) 5rem" }}>
        <NameExplorer names={names.map(({ slug, en, bn, gender, origin, meaning, tags }) => ({ slug, en, bn, gender, origin, meaning, tags }))} />
      </div>
      <JsonLd data={collectionSchema({ name: "Bengali Names", path: "/names/", description: INTRO, items: names.map(n => ({ name: n.en, path: namePath(n) })) })} />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
