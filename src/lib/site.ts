const rawSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").trim();
const normalizedSiteUrl = /^[a-zA-Z][a-zA-Z\\d+.-]*:\\/\\//.test(rawSiteUrl)
  ? rawSiteUrl
  : `https://${rawSiteUrl}`;

export const SITE = {
  url: normalizedSiteUrl.replace(/\\/$/, ""),
  name: "Dear Bangali",
  nameBn: "ডিয়ার বাঙালি",
  tagline: "Our Roots. Our History. Our Identity.",
  taglineBn: "আমাদের শিকড়। আমাদের ইতিহাস। আমাদের পরিচয়।",
  description:
    "Dear Bangali (ডিয়ার বাঙালি) is a research-driven home for Bengali heritage: surnames, names, gotra and lineage, the history of Bengal, religion, temples, festivals, language, literature and culture — with sources and transparent research status.",
  contactEmail: "editors@dearbangali.com",
};

export const abs = (path: string) => `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;

/** Whether a research status may be indexed by search engines. */
export function isIndexable(status: string): boolean {
  if (status === "verified" || status === "published") return true;
  return process.env.INDEX_UNVERIFIED === "true" && status === "fact_check_pending";
}

export const supabaseConfigured = () =>
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
