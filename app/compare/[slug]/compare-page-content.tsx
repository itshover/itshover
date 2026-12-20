import Link from "next/link";
import { CodeBlock } from "@/components/ui/code-block";
import type { CompareSlug } from "@/lib/compare/entries";
import {
  getCompareIntroParagraph,
  getItsHoverCompareFacts,
  getLucideAnimatedCompareTable,
} from "@/lib/compare/entries";
import { LUCIDE_ANIMATED_FACTS } from "@/lib/compare/lucide-animated-facts";
import { LINKS } from "@/constants";

export default function ComparePageContent({ slug }: { slug: CompareSlug }) {
  const intro = getCompareIntroParagraph(slug);
  const table = getLucideAnimatedCompareTable();
  const ours = getItsHoverCompareFacts();
  const other = LUCIDE_ANIMATED_FACTS;

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="px-4 py-12 sm:mr-20 sm:ml-20 sm:px-0">
        <p className="text-muted-foreground mb-2 text-sm">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Compare</span>
          <span className="mx-2">/</span>
          <span className="text-foreground">lucide-animated</span>
        </p>

        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Its Hover vs lucide-animated
        </h1>
        <p className="text-foreground mb-4 max-w-3xl text-lg leading-relaxed">
          {intro}
        </p>
        <p className="text-muted-foreground mb-8 text-sm">
          lucide-animated facts verified as of {other.asOf}. Sources are linked
          at the bottom of this page.
        </p>

        <section className="mb-14">
          <h2 className="mb-4 text-2xl font-semibold">At a glance</h2>
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full min-w-[320px] text-left text-sm">
              <thead className="bg-muted/40 border-b">
                <tr>
                  <th className="px-4 py-3 font-semibold">Topic</th>
                  <th className="px-4 py-3 font-semibold">Its Hover</th>
                  <th className="px-4 py-3 font-semibold">lucide-animated</th>
                </tr>
              </thead>
              <tbody>
                {table.map((row) => (
                  <tr key={row.label} className="border-b last:border-0">
                    <td className="text-muted-foreground px-4 py-2.5">
                      {row.label}
                    </td>
                    <td className="px-4 py-2.5">{row.itsHover}</td>
                    <td className="px-4 py-2.5">{row.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-14">
          <h2 className="mb-4 text-2xl font-semibold">Choose Its Hover if…</h2>
          <ul className="text-muted-foreground list-disc space-y-2 pl-5 text-sm">
            <li>
              You want indexed{" "}
              <Link
                href="/icons/category/brand-logos"
                className="text-primary hover:underline"
              >
                brand
              </Link>{" "}
              and{" "}
              <Link
                href="/icons/category/ai-logos"
                className="text-primary hover:underline"
              >
                AI logo
              </Link>{" "}
              categories with {ours.brandLogos}+{ours.aiLogos} logos.
            </li>
            <li>
              You need documented ref coverage ({ours.refApiPercent}% in source)
              and a{" "}
              <Link href="/research" className="text-primary hover:underline">
                research page
              </Link>{" "}
              of registry statistics.
            </li>
            <li>
              Apache-2.0 licensing fits your compliance checklist (
              <Link
                href={ours.licenseUrl}
                className="text-primary hover:underline"
              >
                license
              </Link>
              ).
            </li>
          </ul>
        </section>

        <section className="mb-14">
          <h2 className="mb-4 text-2xl font-semibold">
            Choose lucide-animated if…
          </h2>
          <ul className="text-muted-foreground list-disc space-y-2 pl-5 text-sm">
            <li>
              You want a larger Lucide-aligned set ({other.iconCount} icons per
              their llms.txt).
            </li>
            <li>
              You prefer MIT licensing (
              <a
                href={other.licenseUrl}
                className="text-primary hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                license
              </a>
              ).
            </li>
            <li>
              You need their MCP endpoint or per-icon markdown pages listed in{" "}
              <a
                href={other.llmsTxtUrl}
                className="text-primary hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                llms.txt
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="mb-14">
          <h2 className="mb-4 text-2xl font-semibold">Install</h2>
          <h3 className="mb-2 text-lg font-medium">Its Hover</h3>
          <CodeBlock
            command={`${LINKS.SITE_URL}/r/github-icon.json`}
            className="mb-6 max-w-2xl"
          />
          <p className="text-muted-foreground mb-6 text-sm">
            See{" "}
            <Link href="/docs" className="text-primary hover:underline">
              docs
            </Link>{" "}
            for manual install and ref usage.
          </p>
          <h3 className="mb-2 text-lg font-medium">lucide-animated</h3>
          <pre className="bg-muted/30 mb-4 max-w-2xl overflow-x-auto rounded-xl border p-4 text-sm">
            <code>{other.installCommand}</code>
          </pre>
        </section>

        <section className="mb-14">
          <h2 className="mb-4 text-2xl font-semibold">Sources</h2>
          <ul className="text-muted-foreground list-disc space-y-1 pl-5 text-sm">
            <li>
              Its Hover data:{" "}
              <Link href="/research" className="text-primary hover:underline">
                /research
              </Link>{" "}
              and {ours.repoUrl}
            </li>
            {other.sources.map((src) => (
              <li key={src.url}>
                {src.label}:{" "}
                <a
                  href={src.url}
                  className="text-primary hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {src.url}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
