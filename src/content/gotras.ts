import type { Claim, Gotra } from "@/lib/types";

/**
 * Gotra reference seed. Each gotra is described only by its traditional eponymous
 * rishi and general, non-family-specific statements. No surname, caste or community
 * is linked to any gotra — a gotra is a matter of a family's own records and tradition.
 */

const D = "2026-12-05";

const common = (rishi: string): Claim[] => [
  { text: `Traditionally, members of this gotra regard the rishi ${rishi} as their eponymous ancestor in the paternal line.`, kind: "traditional" },
  { text: "By tradition, gotra membership passes patrilineally, and marriage within the same gotra (sagotra) has customarily been avoided in many Hindu communities.", kind: "traditional", refs: ["inden-marriage-rank"] },
  { text: "A gotra cannot be inferred from a surname: families sharing a surname may belong to different gotras, and the same gotra is found among many surnames. Only a family's own records or tradition can establish it.", kind: "scholarly" },
];

const pravara: Claim[] = [
  { text: "Pravara lists (the sequence of rishis recited with the gotra) vary between textual traditions and between families; Dear Bangali does not publish a pravara for this gotra until a specific source is verified.", kind: "uncertain" },
];

function g(slug: string, en: string, bn: string, rishi: string, extra: Claim[] = []): Gotra {
  return { slug, en, bn, rishi, summary: [...extra, ...common(rishi)], pravaraNote: pravara, refs: ["inden-marriage-rank"], status: "fact_check_pending", updated: D };
}

export const GOTRAS: Gotra[] = [
  g("bharadvaja", "Bharadvaja", "ভরদ্বাজ", "Bharadvaja", [
    { text: "Bharadvaja is traditionally counted among the Saptarishi and is associated with the sixth mandala of the Rigveda.", kind: "traditional" },
  ]),
  g("kashyapa", "Kashyapa", "কাশ্যপ", "Kashyapa", [
    { text: "Kashyapa is traditionally counted among the Saptarishi and appears in Puranic genealogies as a progenitor of many beings.", kind: "traditional" },
  ]),
  g("shandilya", "Shandilya", "শাণ্ডিল্য", "Shandilya", [
    { text: "Shandilya is traditionally associated with the Shandilya Vidya teaching of the Chandogya Upanishad.", kind: "traditional" },
  ]),
  g("vashistha", "Vashistha", "বশিষ্ঠ", "Vasishtha", [
    { text: "Vasishtha is traditionally counted among the Saptarishi and associated with the seventh mandala of the Rigveda.", kind: "traditional" },
  ]),
  g("gautama", "Gautama", "গৌতম", "Gautama", [
    { text: "Gautama Maharishi is traditionally counted among the Saptarishi; he is distinct from Siddhartha Gautama, the Buddha.", kind: "traditional" },
  ]),
  g("atri", "Atri", "অত্রি", "Atri", [
    { text: "Atri is traditionally counted among the Saptarishi and associated with the fifth mandala of the Rigveda.", kind: "traditional" },
  ]),
  g("agastya", "Agastya", "অগস্ত্য", "Agastya", [
    { text: "Agastya is a revered rishi of Vedic and Puranic tradition, associated in legend with the spread of Vedic learning to the south.", kind: "traditional" },
  ]),
  g("jamadagni", "Jamadagni", "জমদগ্নি", "Jamadagni", [
    { text: "Jamadagni is traditionally counted among the Saptarishi in some lists and is known in the Puranas as the father of Parashurama.", kind: "traditional" },
  ]),
  g("vishvamitra", "Vishvamitra", "বিশ্বামিত্র", "Vishvamitra", [
    { text: "Vishvamitra is traditionally associated with the third mandala of the Rigveda, including the Gayatri mantra.", kind: "traditional" },
  ]),
  g("vatsya", "Vatsya", "বাৎস্য", "Vatsa", [
    { text: "Vatsya (Vatsa) is a gotra name found in traditional gotra lists; its attribution to a rishi Vatsa follows tradition.", kind: "traditional" },
  ]),
  g("savarna", "Savarna", "সাবর্ণ", "Savarni (traditional attribution)", [
    { text: "Savarna is a gotra name found in Bengali family traditions; the identity of its eponymous rishi is given differently in different accounts.", kind: "uncertain" },
  ]),
  g("kaushika", "Kaushika", "কৌশিক", "Kaushika (Vishvamitra, by tradition)", [
    { text: "Kaushika is traditionally linked with Vishvamitra, who is called Kaushika as a descendant of Kushika.", kind: "traditional" },
  ]),
];
