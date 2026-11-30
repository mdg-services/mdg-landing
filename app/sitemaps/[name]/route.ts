import { sitemapFiles, urlsetXml } from "@/seo/sitemap";

/** /sitemaps/<name>.xml: one language's addresses (`hi.xml`, and `hi-2.xml` when it is long). Built fresh, like the index. */
export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }): Promise<Response> {
  const { name } = await params;
  const file = sitemapFiles().find((f) => `${f.name}.xml` === name);
  if (!file) return new Response("Not found", { status: 404, headers: { "content-type": "text/plain; charset=utf-8" } });
  return new Response(urlsetXml(file.entries), { headers: { "content-type": "application/xml; charset=utf-8" } });
}
