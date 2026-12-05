export const TABLES = {
  articles: { label: "Articles", title: "title", cols: ["section", "slug", "title", "status", "updated_at"] },
  surnames: { label: "Surnames", title: "en", cols: ["slug", "en", "bn", "status", "updated_at"] },
  names: { label: "First names", title: "en", cols: ["slug", "en", "bn", "gender", "status"] },
  gotras: { label: "Gotras", title: "en", cols: ["slug", "en", "bn", "rishi", "status"] },
} as const;
export type TableKey = keyof typeof TABLES;
export const isTable = (t: string): t is TableKey => t in TABLES;
