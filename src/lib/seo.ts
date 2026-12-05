import type { Metadata } from "next";
import { SITE, abs, isIndexable } from "./site";
import type { Article, ResearchStatus } from "./types";
import { refById } from "@/content/references";

export function pageMeta(o: { title: string; description: string; path: string; status?: ResearchStatus; noindex?: boolean; type?: "website" | "article"; modified?: string; image?: string }): Metadata {
  const index = !o.noindex && (o.status ? isIndexable(o.status) : true);
  const desc = o.description.length > 158 ? `${o.description.slice(0, 155).replace(/\s+\S*$/, "")}…` : o.description;
  return {
    title: o.title,
    description: desc,
    alternates: { canonical: abs(o.path) },
    robots: index ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } : { index: false, follow: true },
    openGraph: {
      type: o.type ?? "website", url: abs(o.path), siteName: `${SITE.name} · ${SITE.nameBn}`, title: o.title, description: desc, locale: "en_IN",
      images: [{ url: abs(o.image ?? "/og-default.png"), width: 1200, height: 630, alt: "ডিয়ার বাঙালি — Dear Bangali" }],
      ...(o.modified ? { modifiedTime: o.modified } : {}),
    },
    twitter: { card: "summary_large_image", title: o.title, description: desc, images: [abs(o.image ?? "/og-default.png")] },
  };
}

export const ORG_ID = `${SITE.url}/#organization`;
export const SITE_ID = `${SITE.url}/#website`;

export function orgSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", "@id": ORG_ID, name: SITE.name, alternateName: SITE.nameBn, url: SITE.url,
        logo: { "@type": "ImageObject", url: abs("/brand/wordmark-maroon-on-parchment.png"), width: 2400 },
        description: SITE.description, slogan: SITE.tagline,
      },
      {
        "@type": "WebSite", "@id": SITE_ID, url: SITE.url, name: SITE.name, alternateName: SITE.nameBn, inLanguage: ["en", "bn"], publisher: { "@id": ORG_ID },
        potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${SITE.url}/search/?q={search_term_string}` }, "query-input": "required name=search_term_string" },
      },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

export function collectionSchema(o: { name: string; path: string; description: string; items: { name: string; path: string }[] }) {
  return {
    "@context": "https://schema.org", "@type": "CollectionPage", name: o.name, url: abs(o.path), description: o.description,
    isPartOf: { "@id": SITE_ID }, publisher: { "@id": ORG_ID },
    mainEntity: { "@type": "ItemList", numberOfItems: o.items.length, itemListElement: o.items.slice(0, 100).map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: abs(it.path) })) },
  };
}

/** JSON-LD for an article; adds Person / Place entities only from visible, recorded fields. */
export function articleSchema(a: Article, path: string) {
  const citations = a.refs.map(refById).filter(Boolean).map(r => ({ "@type": "CreativeWork", name: r!.title, ...(r!.author ? { author: r!.author } : {}), ...(r!.url ? { url: r!.url } : {}) }));
  const base: Record<string, unknown> = {
    "@type": "Article", "@id": `${abs(path)}#article`, headline: a.title, ...(a.titleBn ? { alternativeHeadline: a.titleBn } : {}),
    description: a.answer, url: abs(path), mainEntityOfPage: abs(path), inLanguage: "en",
    dateModified: a.updated, datePublished: a.updated,
    author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, image: abs("/og-default.png"),
    ...(citations.length ? { citation: citations } : {}),
  };
  const graph: Record<string, unknown>[] = [base];
  if (a.kind === "personality" && a.person) {
    const p: Record<string, unknown> = { "@type": "Person", "@id": `${abs(path)}#person`, name: a.title.replace(/^(Sri|Swami|Raja|Begum|Lord)\s/, (m) => m), ...(a.titleBn ? { alternateName: a.titleBn } : {}) };
    if (a.person.born && /^\d{4}(-\d{2}-\d{2})?$/.test(a.person.born)) p.birthDate = a.person.born;
    if (a.person.died && /^\d{4}(-\d{2}-\d{2})?$/.test(a.person.died) && !a.person.datesNote) p.deathDate = a.person.died;
    if (a.person.birthplace) p.birthPlace = { "@type": "Place", name: a.person.birthplace };
    if (a.person.occupation?.length) p.hasOccupation = a.person.occupation.map(o => ({ "@type": "Occupation", name: o }));
    graph.push(p); base.about = { "@id": p["@id"] };
  }
  if ((a.kind === "temple" || a.kind === "region") && a.geo && !a.geo.approximate) {
    const pl = { "@type": a.kind === "temple" ? ["LandmarksOrHistoricalBuildings", "PlaceOfWorship"] : "Place", "@id": `${abs(path)}#place`, name: a.title, geo: { "@type": "GeoCoordinates", latitude: a.geo.lat, longitude: a.geo.lng } };
    graph.push(pl); base.about = { "@id": pl["@id"] };
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
