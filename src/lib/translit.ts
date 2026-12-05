// Spelling-variation aware keys for Bengali surnames, names and subjects.
// Roman: collapses the many ways Bengali sounds are romanised (Mukherjee / Mukharji /
// Mookerjee; Chowdhury / Choudhuri / Chaudhuri; Bhattacharya / Bhattacharjee).
// Bengali: NFC-normalised, with common orthographic alternates folded together.

const DIACRITICS = /[̀-ͯ]/g;

export function romanKey(input: string): string {
  let s = input.normalize("NFD").replace(DIACRITICS, "").toLowerCase().replace(/[^a-z]/g, "");
  const rules: [RegExp, string][] = [
    [/jee$|ji$|jea$|jie$/, "ji"],
    [/(ow|ou|au)/g, "o"],
    [/ee|ea|ie|ey$|y$/g, "i"],
    [/oo/g, "u"],
    [/ph/g, "f"], [/bh/g, "b"], [/v/g, "b"], [/w/g, "o"], [/z/g, "j"],
    [/kh/g, "k"], [/gh/g, "g"], [/chh/g, "c"], [/ch/g, "c"], [/jh/g, "j"],
    [/th/g, "t"], [/dh/g, "d"], [/sh/g, "s"], [/x/g, "ks"], [/q/g, "k"],
    [/y/g, "i"],
    [/h/g, ""],
    [/(.)\1+/g, "$1"],
  ];
  for (const [re, rep] of rules) s = s.replace(re, rep);
  // Inherent-vowel alternation: romanisations swap a/o/e between consonants (Mukherjee/Mukharji),
  // and the final inherent vowel is often dropped (Mitra/Mitr, Ghose/Ghosh). i/u stay distinctive.
  s = s.replace(/(?<=[^aeiou])[aoe](?=[^aeiou])/g, "a");
  return s.length > 2 ? s.replace(/[aoe]$/, "") : s;
}

// Bengali: fold ী/ি, ূ/ু, ড়/ঢ়/র variants that differ between spellings (লাহিড়ী / লাহিড়ি).
const BN_FOLD: [RegExp, string][] = [
  [/ী/g, "ি"], // ী → ি
  [/ূ/g, "ু"], // ূ → ু
  [/ণ/g, "ন"], // ণ → ন
  [/শ|ষ/g, "স"], // শ, ষ → স
  [/য়/g, "য়"], // য + nukta → য়
  [/‌|‍/g, ""],
];
export function bengaliKey(input: string): string {
  let s = input.normalize("NFC").replace(/[^ঀ-৿]/g, "");
  for (const [re, rep] of BN_FOLD) s = s.replace(re, rep);
  return s;
}

export const hasBengali = (s: string) => /[ঀ-৿]/.test(s);

// Rough Bengali → Roman for cross-script matching (মিত্র → mitra). Used as a fallback key.
const V: Record<string, string> = { "অ": "o", "আ": "a", "ই": "i", "ঈ": "i", "উ": "u", "ঊ": "u", "ঋ": "ri", "এ": "e", "ঐ": "oi", "ও": "o", "ঔ": "ou" };
const M: Record<string, string> = { "া": "a", "ি": "i", "ী": "i", "ু": "u", "ূ": "u", "ৃ": "ri", "ে": "e", "ৈ": "oi", "ো": "o", "ৌ": "ou" };
const C: Record<string, string> = {
  "ক": "k", "খ": "kh", "গ": "g", "ঘ": "gh", "ঙ": "ng", "চ": "ch", "ছ": "chh", "জ": "j", "ঝ": "jh", "ঞ": "n",
  "ট": "t", "ঠ": "th", "ড": "d", "ঢ": "dh", "ণ": "n", "ত": "t", "থ": "th", "দ": "d", "ধ": "dh", "ন": "n",
  "প": "p", "ফ": "ph", "ব": "b", "ভ": "bh", "ম": "m", "য": "j", "র": "r", "ল": "l", "শ": "sh", "ষ": "sh",
  "স": "s", "হ": "h", "ড়": "r", "ঢ়": "rh", "য়": "y", "ৎ": "t", "ং": "ng", "ঃ": "", "ঁ": "",
};
export function bengaliToRoman(input: string): string {
  const s = input.normalize("NFC").replace(/ড়/g, "ড়").replace(/ঢ়/g, "ঢ়").replace(/য়/g, "য়");
  let out = "";
  const chars = [...s];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i], next = chars[i + 1];
    if (V[ch]) { out += V[ch]; continue; }
    if (C[ch] !== undefined) {
      out += C[ch];
      const isConsonant = !"ংঃঁৎ".includes(ch);
      if (isConsonant && next !== "্" && !(next && M[next]) && next && C[next] !== undefined) out += "o";
      continue;
    }
    if (M[ch]) { out += M[ch]; continue; }
    if (ch === "্") continue;
    if (/\s/.test(ch)) out += " ";
  }
  return out.trim();
}
