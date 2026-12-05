import type { Metadata } from "next";
import Link from "next/link";
import { sectionByKey } from "@/content/sections";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";
import { Crumbs, JsonLd } from "@/components/ui/bits";
import { SITE } from "@/lib/site";

const sec = sectionByKey("about");
export const metadata: Metadata = pageMeta({ title: "About Dear Bangali — Purpose and Editorial Methodology", description: "Why Dear Bangali exists, how we research and verify, how we handle sources, uncertainty and private family records.", path: sec.path });

export default function About() {
  const crumbs = [{ name: "Home", path: "/" }, { name: sec.title, path: sec.path }];
  return (
    <>
      <header className="page-head dark"><div className="wrap"><Crumbs items={crumbs} /><h1>{sec.title}</h1><p className="title-bn" lang="bn">{sec.titleBn}</p><p className="lede measure">To preserve, document, research and present the history, ancestry, religion, traditions, language, culture and civilisation of Bengal.</p></div></header>
      <div className="wrap article-layout"><div className="prose">
        <h2 id="purpose">Our purpose</h2>
        <p>Dear Bangali — <span lang="bn">ডিয়ার বাঙালি</span> — is a research platform for Bengali identity: a place to look up a surname, understand gotra traditions, study Bengal&apos;s kingdoms and faiths, and preserve a family&apos;s own history. {SITE.tagline}</p>
        <h2 id="methodology">Editorial methodology</h2>
        <p>Every article, surname, name and gotra entry carries a research status: <strong>Draft</strong>, <strong>Researching</strong>, <strong>Fact-check pending</strong>, <strong>Verified</strong>, <strong>Published</strong> or <strong>Needs revision</strong>. The status is shown on the page. Only verified and published content is offered to search engines.</p>
        <p>We distinguish documented facts, scholarly interpretations, traditional beliefs, family oral histories and uncertain claims, and label them as such. When evidence is unavailable we say “not established”.</p>
        <p>We do not infer gotra, caste, religion, community or lineage from a surname. We do not invent ancestry, dates, quotations, scriptural references or citations.</p>
        <h2 id="ai">Use of AI</h2>
        <p>AI tools may assist research and drafting. Any AI-assisted text passes through editorial review before publication, and AI-generated answers on the site are labelled and grounded in our own cited articles. AI-generated or reconstructed illustrations are labelled as such and never presented as historical evidence.</p>
        <h2 id="sources">Sources and citation policy</h2>
        <p>We prioritise Banglapedia, the Asiatic Society, university archives, the Archaeological Survey of India, national archives, gazetteers, census publications, digital manuscript collections and peer-reviewed scholarship. Each reference records its type, subject and verification status. We do not reproduce copyrighted books or articles. See the <Link href="/research-library/">Research Library</Link>.</p>
        <h2 id="imagery">Imagery</h2>
        <p>Illustrations on this site are studio compositions unless credited otherwise. Historical artworks are used only when public-domain, licensed or authorised, and are credited. Religious imagery is used respectfully and in context.</p>
        <h2 id="privacy">Privacy and family records</h2>
        <p>Family archives are private by default. Family trees, documents, photographs and oral histories are visible only to their owner and people they invite, and are never exposed through public pages, APIs, sitemaps or search engines. A family history is published only with explicit consent.</p>
        <h2 id="content-use">Public content use</h2>
        <p>Public editorial pages may be read, indexed and cited by search engines and answer engines with attribution to Dear Bangali and a link to the page. See <a href="/llms.txt">llms.txt</a>.</p>
        <h2 id="contact">Contact</h2>
        <p>Corrections, sources and suggestions: <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.</p>
      </div></div>
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
