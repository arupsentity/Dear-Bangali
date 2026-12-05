import { test } from "node:test";
import assert from "node:assert/strict";
import { romanKey, bengaliKey, bengaliToRoman } from "../src/lib/translit.ts";

test("spelling variants collapse to one key", () => {
  for (const [a, b] of [["Mukherjee", "Mukharji"], ["Chowdhury", "Choudhuri"], ["Bhattacharya", "Bhattacharyya"], ["Chatterjee", "Chatterji"], ["Ghosh", "Ghose"], ["Banerjee", "Banerji"]])
    assert.equal(romanKey(a), romanKey(b), `${a} vs ${b}`);
});
test("Bengali orthographic variants fold", () => {
  assert.equal(bengaliKey("লাহিড়ী"), bengaliKey("লাহিড়ি"));
});
test("Bengali to Roman approximates", () => {
  assert.equal(romanKey(bengaliToRoman("মিত্র")), romanKey("Mitra"));
  assert.equal(romanKey(bengaliToRoman("ঘোষ")), romanKey("Ghosh"));
});
