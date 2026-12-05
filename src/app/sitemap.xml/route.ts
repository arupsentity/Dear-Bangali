import { sitemapIndex, xml } from "@/lib/crawl";
export const revalidate = 3600;
export async function GET() { return xml(await sitemapIndex()); }
