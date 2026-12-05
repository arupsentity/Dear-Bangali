import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { search } from "./search";
import { articlePath, getArticles } from "./content";
import { STATUS_LABEL } from "./types";

export interface AskResult { answer: { text: string; cites: number[] }[]; sources: { title: string; path: string; status: string }[]; refused?: boolean }

const SYSTEM = `You are the research assistant of Dear Bangali, a Bengali heritage encyclopedia.
Answer ONLY from the documents provided, which are Dear Bangali articles. Cite them.
If the documents do not answer the question, say plainly that Dear Bangali has not yet researched it — do not use outside knowledge, and never invent dates, quotations, references, gotras, origins or genealogies.
Never infer a person's gotra, caste, religion, community or lineage from a surname.
Keep traditional belief, scholarly interpretation and documented fact distinct, as the articles do. Mention when a source article is marked "Fact-check pending".
Write in British English, concisely (under 250 words), in plain prose without headings.`;

/** Retrieval-augmented, citation-grounded answer over published site content. */
export async function ask(question: string): Promise<AskResult> {
  const hits = (await search(question, { type: "article", limit: 5 }));
  const all = await getArticles();
  const docs = hits.map(h => all.find(a => articlePath(a) === h.path)!).filter(Boolean);
  const sources = docs.map(a => ({ title: a.title, path: articlePath(a), status: STATUS_LABEL[a.status] }));
  if (!docs.length) return { answer: [{ text: "Dear Bangali has no researched article on this yet. The question has been noted for our editors.", cites: [] }], sources };

  const client = new Anthropic(); // ANTHROPIC_API_KEY (server-side only)
  const res = await client.beta.messages.create({
    model: process.env.ANTHROPIC_MODEL || "claude-opus-5-5",
    max_tokens: 4000,
    output_config: { effort: "low" },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: SYSTEM,
    messages: [{
      role: "user",
      content: [
        ...docs.map(a => ({
          type: "document" as const,
          title: `${a.title} — status: ${STATUS_LABEL[a.status]}`,
          source: { type: "text" as const, media_type: "text/plain" as const, data: [a.answer, ...a.body.flatMap(s => [s.heading, ...s.paragraphs])].join("\n\n") },
          citations: { enabled: true },
        })),
        { type: "text" as const, text: question },
      ],
    }],
  });
  if (res.stop_reason === "refusal") return { answer: [{ text: "This question can't be answered here.", cites: [] }], sources, refused: true };
  const answer: AskResult["answer"] = [];
  for (const b of res.content) {
    if (b.type !== "text") continue;
    const cites = [...new Set((b.citations ?? []).map(c => ("document_index" in c ? c.document_index : -1)).filter(i => i >= 0))];
    answer.push({ text: b.text, cites });
  }
  return { answer, sources };
}
