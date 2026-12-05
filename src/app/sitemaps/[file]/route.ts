import { sitemapGroups, urlset, xml } from "@/lib/crawl";
export const revalidate = 3600;
export async function generateStaticParams() { return Object.keys(await sitemapGroups()).map(k => ({ file: `${k}.xml` })); }
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const groups = await sitemapGroups();
  const key = file.replace(/\.xml$/, "");
  if (!file.endsWith(".xml") || !(key in groups)) return new Response("Not found", { status: 404 });
  return xml(urlset(groups[key]));
}
