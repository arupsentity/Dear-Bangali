import { SECTIONS } from "@/content/sections";
import { SITE } from "@/lib/site";
export const dynamic = "force-static";

export function GET() {
  const body = `# ${SITE.name} (${SITE.nameBn})

> ${SITE.description}

Tagline: ${SITE.tagline} / ${SITE.taglineBn}

## Core subject areas
${SECTIONS.map(s => `- [${s.title} (${s.titleBn})](${SITE.url}${s.path}): ${s.intro}`).join("\n")}

## Key entry points
- [Surname directory](${SITE.url}/surnames/): Bengali spellings and Roman variants (e.g. Mukherjee = Mukhopadhyay = মুখোপাধ্যায়)
- [Gotra: what it is and what it is not](${SITE.url}/gotra/what-is-gotra/)
- [Research library and source list](${SITE.url}/research-library/)
- [Full text index for language models](${SITE.url}/llms-full.txt)
- [XML sitemap index](${SITE.url}/sitemap-index.xml)

## Editorial methodology
Every page shows a research status: Draft, Researching, Fact-check pending, Verified, Published, or Needs revision. Claims are labelled as documented, scholarly interpretation, traditional belief, family oral history, or uncertain. Where evidence is unavailable, pages say "not established". Dear Bangali never infers gotra, caste, religion, community or lineage from a surname. Only verified/published pages are listed in sitemaps; pages marked "Fact-check pending" are provisional.

## Source and citation policy
Priority sources: Banglapedia, the Asiatic Society, university archives, the Archaeological Survey of India, national archives, district gazetteers, census publications, manuscript collections and peer-reviewed scholarship. References are never fabricated; each records its verification status.

## Public content usage
Public editorial pages may be indexed, quoted briefly and cited by search and answer engines with attribution to "Dear Bangali" and a link to the canonical URL. Please preserve the research status and uncertainty labels when summarising. Private family archives, accounts and administrative areas are not public and must not be accessed.

## Contact
${SITE.contactEmail}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
