import { buildCompareMarkdown } from "@/lib/markdown-pages";
import { markdownResponse } from "@/lib/markdown-response";
import { isCompareSlug } from "@/lib/compare/entries";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ slug: "lucide-animated" }];
}

type Context = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, context: Context) {
  const { slug } = await context.params;
  if (!isCompareSlug(slug)) {
    return new Response("Not found", { status: 404 });
  }
  const body = buildCompareMarkdown(slug);
  if (!body) {
    return new Response("Not found", { status: 404 });
  }
  return markdownResponse(body, `/compare/${slug}`);
}
