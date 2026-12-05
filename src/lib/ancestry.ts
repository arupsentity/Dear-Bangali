import "server-only";
import type { Article, Claim, ClaimKind, Surname } from "./types";
import { articlePath, getArticles, getSurnames, surnamePath } from "./content";
import { refById } from "@/content/references";
import { bengaliKey, bengaliToRoman, hasBengali, romanKey } from "./translit";

export interface AncestryInput {
  firstName: string; surname: string; surnameBn: string; district: string; village: string;
  region: string; tradition: string; gotra: string; pravara: string; documents: string;
}
export interface ProfileItem { title: string; status: "evidence" | "family" | "hypothesis" | "not_established"; text: string; claims?: Claim[]; links?: { label: string; href: string }[] }
export interface ResearchProfile {
  input: AncestryInput; surname?: Surname; canonical?: Surname; matchedBy?: string;
  items: ProfileItem[]; confidence: 0 | 1 | 2 | 3 | 4 | 5; confidenceText: string;
  bibliography: { title: string; author?: string; year?: string; verification: string }[];
  generatedAt: string;
}

const NE = "Not established.";
const fromClaims = (c?: Claim[]): ProfileItem["status"] => !c?.length ? "not_established" : c.some(x => x.kind === "documented") ? "evidence" : "hypothesis";
const okKinds: ClaimKind[] = ["documented", "scholarly"];

function matchSurname(all: Surname[], en: string, bn: string) {
  const bk = bn && hasBengali(bn) ? bengaliKey(bn) : en && hasBengali(en) ? bengaliKey(en) : "";
  if (bk) {
    const s = all.find(x => bengaliKey(x.bn) === bk || x.bnVariants?.some(v => bengaliKey(v) === bk));
    if (s) return { s, by: "Bengali spelling" };
  }
  const rk = romanKey(en && hasBengali(en) ? bengaliToRoman(en) : en);
  if (!rk) return null;
  const s = all.find(x => romanKey(x.en) === rk) ?? all.find(x => x.variants.some(v => romanKey(v) === rk));
  return s ? { s, by: romanKey(s.en) === rk ? "English spelling" : "a known spelling variant" } : null;
}

/** Builds a research profile strictly from recorded knowledge + what the user told us.
 *  It never infers gotra, caste, religion, community or lineage. */
export async function buildProfile(input: AncestryInput): Promise<ResearchProfile> {
  const [all, articles] = await Promise.all([getSurnames(), getArticles()]);
  const m = matchSurname(all, input.surname, input.surnameBn);
  const surname = m?.s;
  const canonical = surname?.formOf ? all.find(x => x.slug === surname.formOf) : undefined;
  const src = canonical ?? surname;
  const items: ProfileItem[] = [];

  items.push({
    title: "Surname origin",
    status: src ? fromClaims(src.history?.length ? src.history : src.etymology) : "not_established",
    text: src ? (src.history?.length ? "Recorded research is summarised below with its evidential basis." : src.etymology?.length ? `${NE} No sourced account of the surname's origin is recorded yet; see the etymology note below.` : `${NE} The surname is in our directory but its origin has not yet been researched from sources.`) : `${NE} “${input.surname || input.surnameBn}” is not yet in our directory; it has been noted for the research queue.`,
    claims: src?.history?.length ? src.history : undefined,
    links: surname ? [{ label: `${surname.en} (${surname.bn})`, href: surnamePath(surname) }, ...(canonical ? [{ label: `${canonical.en} (${canonical.bn})`, href: surnamePath(canonical) }] : [])] : undefined,
  });
  items.push({
    title: "Original Bengali spelling",
    status: surname ? "evidence" : input.surnameBn ? "family" : "not_established",
    text: surname ? `Standard Bengali spelling: ${src!.bn}${canonical ? ` (you entered the form ${surname.en}, commonly used for ${canonical.en})` : ""}.${input.surnameBn && bengaliKey(input.surnameBn) !== bengaliKey(src!.bn) ? ` Your family writes it ${input.surnameBn}; spelling varies between families and records.` : ""}`
      : input.surnameBn ? `Your family's spelling: ${input.surnameBn}. Not yet matched to a directory entry.` : NE,
  });
  items.push({ title: "Etymology", status: fromClaims(src?.etymology), text: src?.etymology?.length ? "" : NE, claims: src?.etymology });
  items.push({ title: "Linguistic roots", status: fromClaims(src?.meaning), text: src?.meaning?.length ? "" : NE, claims: src?.meaning });
  items.push({
    title: "Historical usage", status: src?.variants.length ? "evidence" : "not_established",
    text: src ? `Recorded spellings in use: ${[src.en, ...src.variants].join(", ")}. Colonial-era records often anglicised Bengali surnames, which is why several Roman forms exist.` : NE,
  });
  items.push({ title: "Regional associations", status: fromClaims(src?.regions), text: src?.regions?.length ? "" : `${NE} We add regional associations only when a source documents them.`, claims: src?.regions });
  items.push({
    title: "Community associations", status: input.tradition ? "family" : "not_established",
    text: (input.tradition ? `Family-reported tradition: ${input.tradition}. ` : "") + "Dear Bangali does not assign caste, religion or community from a surname.",
  });
  items.push({ title: "Historical migration possibilities", status: input.region ? "family" : "not_established",
    text: input.region ? `Family-reported original region: ${input.region}. Any migration route remains a hypothesis until supported by documents such as land records, refugee registration, census or family papers.` : `${NE} Migration is never inferred from a surname.`,
    links: input.region && /east|bangla|dhaka|faridpur|barisal|mymensingh|chittagong|sylhet|noakhali|comilla|khulna|jessore|rajshahi|pabna|bogra|dinajpur|rangpur/i.test(input.region) ? [{ label: "Partition of Bengal (1947)", href: "/history/partition-of-bengal/" }, { label: "Refugee migration", href: "/history/refugee-migration/" }].filter(l => articles.some(a => articlePath(a) === l.href)) : undefined,
  });
  items.push({ title: "Family lineage references", status: "not_established", text: `${NE} Lineage can only be established from genealogical documents (kulaji/kulapanjika entries, family registers, deeds). You can record these privately in Family Archives.`, links: [{ label: "Kula and kulapanjika", href: "/gotra/kula-and-kulapanjika/" }, { label: "Family archives", href: "/family-archives/" }] });
  items.push({ title: "Gotra references", status: input.gotra ? "family" : "not_established",
    text: input.gotra ? `Family-reported gotra: ${input.gotra}. This is recorded as your family's own tradition; it has not been — and cannot be — verified from your surname.` : `${NE} A gotra cannot be inferred from a surname. If your family records one, enter it as family-reported information.`,
    links: [{ label: "What is a gotra?", href: "/gotra/what-is-gotra/" }] });
  items.push({ title: "Pravara references", status: input.pravara ? "family" : "not_established", text: input.pravara ? `Family-reported pravara: ${input.pravara}. Pravara lists vary between texts and families.` : NE, links: [{ label: "Gotra and pravara", href: "/gotra/gotra-and-pravara/" }] });

  const place = [input.village, input.district].filter(Boolean).join(", ");
  const placeArticles: Article[] = input.district ? articles.filter(a => a.geo?.district && romanKey(a.geo.district) === romanKey(input.district)).slice(0, 6) : [];
  items.push({ title: "Ancestral village history", status: "not_established",
    text: place ? `${NE} We do not yet hold sourced village-level history for ${place}. District gazetteers and census village directories are the usual starting points.` : `${NE} Add your ancestral village and district to see related records.`,
    links: placeArticles.map(a => ({ label: a.title, href: articlePath(a) })) });

  const events = articles.filter(a => a.section === "history" && ["partition-of-bengal-1905", "partition-of-bengal", "refugee-migration", "bengal-famine-1943", "bangladesh-liberation-war"].includes(a.slug));
  items.push({ title: "Relevant historical events", status: "hypothesis", text: "Broad events that shaped many Bengali families' movements and records. Whether they affected your family is a question for your documents.", links: events.map(a => ({ label: a.title, href: articlePath(a) })) });
  items.push({ title: "Family records and available documentation", status: input.documents ? "family" : "not_established",
    text: input.documents ? `You noted: “${input.documents}”. Add scans and transcriptions to your private Family Archive and cite them here.` : `${NE} No family documents recorded.` });

  let c = 0;
  if (surname) c++;
  if ([...(src?.etymology ?? []), ...(src?.meaning ?? []), ...(src?.history ?? [])].some(x => okKinds.includes(x.kind))) c++;
  if (src?.refs.length) c++;
  if (input.documents) c++;
  if (src && (src.status === "verified" || src.status === "published")) c++;
  const confidence = Math.min(5, c) as ResearchProfile["confidence"];
  const confidenceText = ["No evidence recorded yet", "Directory match only", "Some recorded research, unverified", "Partially sourced", "Sourced and documented", "Verified research"][confidence];
  const bibliography = (src?.refs ?? []).map(refById).filter(Boolean).map(r => ({ title: r!.title, author: r!.author, year: r!.year, verification: r!.verification }));
  return { input, surname, canonical, matchedBy: m?.by, items, confidence, confidenceText, bibliography, generatedAt: new Date().toISOString() };
}
