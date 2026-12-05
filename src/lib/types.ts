// Core content model for Dear Bangali. Mirrors supabase/migrations (see 0001_schema.sql).

/** Editorial workflow states. Only "verified" and "published" content is indexable. */
export type ResearchStatus =
  | "draft"
  | "researching"
  | "fact_check_pending"
  | "verified"
  | "published"
  | "needs_revision";

/** How strongly a claim is supported. Shown next to claims, never hidden. */
export type ClaimKind =
  | "documented"   // supported by primary/secondary sources
  | "scholarly"    // scholarly interpretation
  | "traditional"  // traditional / religious belief
  | "oral"         // family oral history
  | "uncertain";   // disputed or unestablished

export type SourceType =
  | "encyclopedia" | "archive" | "book" | "journal" | "government"
  | "manuscript" | "census" | "gazetteer" | "website" | "institution";

export interface Reference {
  id: string;
  title: string;
  author?: string;
  publisher?: string;
  year?: string;
  url?: string;              // only real, known URLs — never fabricated
  archivalId?: string;
  sourceType: SourceType;
  subjects: string[];
  verification: "verified" | "unverified" | "to_locate";
  note?: string;
}

export interface Claim { text: string; kind: ClaimKind; refs?: string[] }

export interface Surname {
  slug: string;            // url key, e.g. "mukherjee"
  en: string;              // primary English spelling
  bn: string;              // Bengali spelling
  variants: string[];      // alternative Roman spellings (search aliases)
  bnVariants?: string[];
  pronunciation?: string;  // simple IPA-ish or respelling
  /** Slug of a canonical surname when this is an anglicised/alternate form (e.g. mukherjee -> mukhopadhyay). */
  formOf?: string;
  meaning?: Claim[];
  etymology?: Claim[];
  regions?: Claim[];       // geographic associations (only when supported)
  history?: Claim[];
  notablePeople?: string[]; // slugs of personality articles
  gotraNote?: string;      // ONLY when specifically documented; default explains non-inference
  refs: string[];
  status: ResearchStatus;
  updated: string;         // ISO date
}

export type Gender = "male" | "female" | "neutral";
export type NameOrigin = "sanskrit" | "bengali" | "perso-arabic" | "other";
export type NameTag = "historical" | "literary" | "mythological" | "religious" | "traditional" | "modern" | "nature";

export interface GivenName {
  slug: string;
  en: string;
  bn: string;
  gender: Gender;
  origin: NameOrigin;
  meaning: string;
  etymology?: string;
  pronunciation?: string;
  tags: NameTag[];
  association?: string;     // cultural association
  related?: string[];       // slugs
  status: ResearchStatus;
}

export interface Gotra {
  slug: string;
  en: string;
  bn: string;
  rishi: string;            // eponymous rishi (traditional attribution)
  summary: Claim[];
  pravaraNote?: Claim[];
  refs: string[];
  status: ResearchStatus;
  updated: string;
}

export interface TimelineEntry { date: string; label: string; kind?: ClaimKind }
export interface ArticleSection { heading: string; paragraphs: string[] }
export interface Faq { q: string; a: string }

export interface Geo { lat: number; lng: number; approximate: boolean; district?: string; country?: "IN" | "BD" }

export type ArticleKind =
  | "history" | "region" | "dynasty" | "religion" | "deity" | "temple" | "festival"
  | "culture" | "language" | "literature" | "food" | "personality" | "architecture"
  | "folklore" | "family" | "concept";

export interface Article {
  slug: string;
  section: SectionKey;       // which hub it belongs to; URL = section.path + slug
  kind: ArticleKind;
  title: string;
  titleBn?: string;
  /** Concise direct answer near the top (AEO). */
  answer: string;
  body: ArticleSection[];
  timeline?: TimelineEntry[];
  facts?: { label: string; value: string }[];
  faq?: Faq[];
  related?: string[];        // internal paths
  refs: string[];
  status: ResearchStatus;
  updated: string;
  period?: PeriodKey;
  tradition?: string;        // e.g. "shakta", "vaishnava", "buddhist", "islamic"
  geo?: Geo;
  person?: { born?: string; died?: string; birthplace?: string; occupation?: string[]; datesNote?: string };
  image?: { src: string; alt: string; credit: string; isReconstruction?: boolean };
}

export type PeriodKey = "ancient" | "early-medieval" | "sultanate" | "mughal" | "colonial" | "modern";

export type SectionKey =
  | "home" | "roots" | "surnames" | "names" | "gotra" | "history" | "religion" | "deities"
  | "temples" | "festivals" | "culture" | "language" | "literature" | "food" | "personalities"
  | "dynasties" | "ancient" | "family-traditions" | "architecture" | "folklore" | "library"
  | "family" | "about" | "map";

export interface Section {
  key: SectionKey;
  path: string;              // with trailing slash
  title: string;
  titleBn: string;
  nav: string;               // short nav label
  group: "roots" | "history" | "faith" | "culture" | "research";
  intro: string;
  /** Article kinds that belong to this hub. */
  kinds?: ArticleKind[];
}

export const INDEXABLE: ResearchStatus[] = ["verified", "published"];
export const STATUS_LABEL: Record<ResearchStatus, string> = {
  draft: "Draft",
  researching: "Researching",
  fact_check_pending: "Fact-check pending",
  verified: "Verified",
  published: "Published",
  needs_revision: "Needs revision",
};
export const CLAIM_LABEL: Record<ClaimKind, string> = {
  documented: "Documented",
  scholarly: "Scholarly interpretation",
  traditional: "Traditional belief",
  oral: "Family oral history",
  uncertain: "Uncertain / not established",
};
