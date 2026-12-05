import type { Article } from "@/lib/types";
import { HISTORY_ARTICLES } from "./history";
import { REGION_ARTICLES } from "./regions";
import { DYNASTY_ARTICLES } from "./dynasties";
import { PERSONALITY_ARTICLES } from "./personalities";
import { LANGUAGE_LIT_ARTICLES } from "./language-literature";
import { RELIGION_ARTICLES } from "./religion";
import { DEITY_ARTICLES } from "./deities";
import { TEMPLE_ARTICLES } from "./temples";
import { FESTIVAL_ARTICLES } from "./festivals";
import { CULTURE_ARTICLES } from "./culture";

export const ALL_ARTICLES: Article[] = [
  ...HISTORY_ARTICLES, ...REGION_ARTICLES, ...DYNASTY_ARTICLES, ...PERSONALITY_ARTICLES,
  ...LANGUAGE_LIT_ARTICLES, ...RELIGION_ARTICLES, ...DEITY_ARTICLES, ...TEMPLE_ARTICLES,
  ...FESTIVAL_ARTICLES, ...CULTURE_ARTICLES,
];
