import { test } from "node:test";
import assert from "node:assert/strict";
import { SURNAMES } from "../src/content/surnames.ts";
import { NAMES } from "../src/content/names.ts";
import { GOTRAS } from "../src/content/gotras.ts";
import { REFERENCES } from "../src/content/references.ts";
import { SECTIONS } from "../src/content/sections.ts";
import { HISTORY_ARTICLES } from "../src/content/articles/history.ts";
import { REGION_ARTICLES } from "../src/content/articles/regions.ts";
import { DYNASTY_ARTICLES } from "../src/content/articles/dynasties.ts";
import { PERSONALITY_ARTICLES } from "../src/content/articles/personalities.ts";
import { LANGUAGE_LIT_ARTICLES } from "../src/content/articles/language-literature.ts";
import { RELIGION_ARTICLES } from "../src/content/articles/religion.ts";
import { DEITY_ARTICLES } from "../src/content/articles/deities.ts";
import { TEMPLE_ARTICLES } from "../src/content/articles/temples.ts";
import { FESTIVAL_ARTICLES } from "../src/content/articles/festivals.ts";
import { CULTURE_ARTICLES } from "../src/content/articles/culture.ts";

const ARTICLES = [HISTORY_ARTICLES, REGION_ARTICLES, DYNASTY_ARTICLES, PERSONALITY_ARTICLES, LANGUAGE_LIT_ARTICLES, RELIGION_ARTICLES, DEITY_ARTICLES, TEMPLE_ARTICLES, FESTIVAL_ARTICLES, CULTURE_ARTICLES].flat();
const refIds = new Set(REFERENCES.map(r => r.id));
const uniq = (xs: string[]) => new Set(xs).size === xs.length;

test("unique slugs", () => {
  assert.ok(uniq(SURNAMES.map(s => s.slug)) && uniq(NAMES.map(n => n.slug)) && uniq(GOTRAS.map(g => g.slug)));
  assert.ok(uniq(ARTICLES.map(a => `${a.section}/${a.slug}`)));
});
test("every reference id exists (no fabricated citations)", () => {
  for (const x of [...ARTICLES, ...SURNAMES, ...GOTRAS]) for (const r of x.refs) assert.ok(refIds.has(r), `${x.slug}: ${r}`);
});
test("no surname assigns a gotra", () => {
  for (const s of SURNAMES) assert.equal(s.gotraNote, undefined, s.slug);
});
test("nothing is marked verified/published without editorial review", () => {
  for (const x of [...ARTICLES, ...SURNAMES, ...NAMES, ...GOTRAS]) assert.ok(!["verified", "published"].includes(x.status), x.slug);
});
test("Bengali spellings use Bengali script", () => {
  for (const x of [...SURNAMES, ...NAMES, ...GOTRAS]) assert.match(x.bn, /^[ঀ-৿\s‌‍'-]+$/, x.slug);
});
test("articles belong to real sections; coordinates in Bengal region", () => {
  const keys = new Set(SECTIONS.map(s => s.key));
  for (const a of ARTICLES) {
    assert.ok(keys.has(a.section), a.slug);
    if (a.geo) assert.ok(a.geo.lat > 20 && a.geo.lat < 28 && a.geo.lng > 84 && a.geo.lng < 93, `${a.slug} ${a.geo.lat},${a.geo.lng}`);
  }
});
