import Link from "next/link";
import {
  getResearchFaqs,
  getResearchIntroParagraph,
  getResearchSnapshot,
  RESEARCH_METHOD_SOURCES,
  researchCiteLine,
} from "@/lib/research-data";
import { LICENSE_URL, pageUrl } from "@/lib/seo";
import { LINKS } from "@/constants";

const navSections = [
  { id: "icon-count", label: "Icon count" },
  { id: "category-breakdown", label: "Categories" },
  { id: "brand-and-ai-logos", label: "Brand & AI logos" },
  { id: "custom-props", label: "Custom props" },
  { id: "keywords", label: "Keywords" },
  { id: "dependencies", label: "Dependencies" },
  { id: "bundle-size", label: "Source size" },
  { id: "ref-api", label: "Ref API" },
  { id: "methodology", label: "Methodology" },
  { id: "cite", label: "Cite" },
  { id: "faq", label: "FAQ" },
] as const;

export default function ResearchPageContent() {
  const data = getResearchSnapshot();
  const intro = getResearchIntroParagraph();
  const faqs = getResearchFaqs();

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="px-4 py-12 sm:mr-20 sm:ml-20 sm:px-0">
        <p className="text-muted-foreground mb-2 text-sm">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Research</span>
        </p>

        <h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Its Hover icon data {data.generatedAt.slice(0, 4)}
        </h1>
        <p className="text-foreground mb-8 max-w-3xl text-lg leading-relaxed">
          {intro}
        </p>

        <nav
          aria-label="On this page"
          className="text-muted-foreground mb-10 flex flex-wrap gap-3 text-sm"
        >
          {navSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="hover:text-foreground underline-offset-4 hover:underline"
            >
              {section.label}
            </a>
          ))}
        </nav>

        <section id="icon-count" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-semibold">Icon count</h2>
          <p className="text-muted-foreground max-w-3xl text-sm leading-relaxed">
            The ICON_LIST registry contains{" "}
            <strong className="text-foreground">{data.totalIcons}</strong>{" "}
            icons. Counts on this page match{" "}
            <code className="text-foreground">icons/index.ts</code> at build
            time ({data.generatedAt}).
          </p>
        </section>

        <section id="category-breakdown" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-semibold">Category breakdown</h2>
          <p className="text-muted-foreground mb-4 max-w-3xl text-sm">
            Indexed categories use the same gate as{" "}
            <Link
              href="/icons/categories"
              className="text-primary hover:underline"
            >
              /icons/categories
            </Link>
            : at least eight icons mapped in{" "}
            <code className="text-foreground">lib/icon-categories.ts</code> that
            exist in the registry ({data.indexableCategoryCount} categories).
          </p>
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full min-w-[280px] text-left text-sm">
              <thead className="bg-muted/40 border-b">
                <tr>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Icons</th>
                </tr>
              </thead>
              <tbody>
                {data.categoryRows.map((row) => (
                  <tr key={row.slug} className="border-b last:border-0">
                    <td className="px-4 py-2.5">
                      <Link
                        href={`/icons/category/${row.slug}`}
                        className="text-primary hover:underline"
                      >
                        {row.label}
                      </Link>
                    </td>
                    <td className="px-4 py-2.5 tabular-nums">{row.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="brand-and-ai-logos" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-semibold">Brand and AI logos</h2>
          <p className="text-muted-foreground mb-4 text-sm">
            <strong className="text-foreground">{data.brandLogoCount}</strong>{" "}
            brand logo icons in{" "}
            <Link
              href="/icons/category/brand-logos"
              className="text-primary hover:underline"
            >
              brand-logos
            </Link>
            ; <strong className="text-foreground">{data.aiLogoCount}</strong> AI
            logo icons in{" "}
            <Link
              href="/icons/category/ai-logos"
              className="text-primary hover:underline"
            >
              ai-logos
            </Link>
            .
          </p>
          <h3 className="mb-2 text-sm font-semibold">Brand logos</h3>
          <p className="text-muted-foreground mb-4 text-sm">
            {data.brandLogoNames.join(", ")}.
          </p>
          <h3 className="mb-2 text-sm font-semibold">AI logos</h3>
          <p className="text-muted-foreground text-sm">
            {data.aiLogoNames.join(", ")}.
          </p>
        </section>

        <section id="custom-props" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-semibold">Custom props</h2>
          <p className="text-muted-foreground text-sm">
            <strong className="text-foreground">
              {data.iconsWithCustomProps}
            </strong>{" "}
            icons declare <code className="text-foreground">customProps</code>{" "}
            in ICON_LIST beyond size, color, strokeWidth, and className. Prop
            names seen:{" "}
            {data.customPropNames.length > 0
              ? data.customPropNames.join(", ")
              : "none"}
            .
          </p>
        </section>

        <section id="keywords" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-semibold">Keywords per icon</h2>
          <p className="text-muted-foreground mb-4 text-sm">
            Mean{" "}
            <strong className="text-foreground">
              {data.keywordStats.average}
            </strong>{" "}
            keywords per icon; median{" "}
            <strong className="text-foreground">
              {data.keywordStats.median}
            </strong>
            .
          </p>
          <ul className="text-muted-foreground list-disc space-y-1 pl-5 text-sm">
            {data.keywordStats.mostCommon.slice(0, 8).map((kw) => (
              <li key={kw.keyword}>
                {kw.keyword} ({kw.count} icons)
              </li>
            ))}
          </ul>
        </section>

        <section id="dependencies" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-semibold">Registry dependencies</h2>
          <p className="text-muted-foreground mb-2 text-sm">
            Every item in <code className="text-foreground">registry.json</code>{" "}
            lists these npm dependencies:{" "}
            <strong className="text-foreground">
              {data.registryDependencies.join(", ")}
            </strong>
            .
          </p>
          <p className="text-muted-foreground text-sm">
            {data.reactCompatibilityNote}{" "}
            <Link href="/docs" className="text-primary hover:underline">
              Docs
            </Link>{" "}
            describe Next.js and Vite usage.
          </p>
        </section>

        <section id="bundle-size" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-semibold">Per-icon source size</h2>
          <p className="text-muted-foreground text-sm">
            TSX bytes (UTF-8): median{" "}
            <strong className="text-foreground">
              {data.sourceSizeBytes.median}
            </strong>
            , range {data.sourceSizeBytes.min}–{data.sourceSizeBytes.max}. Lines
            of code: median{" "}
            <strong className="text-foreground">
              {data.sourceLineCount.median}
            </strong>
            , range {data.sourceLineCount.min}–{data.sourceLineCount.max}.
          </p>
        </section>

        <section id="ref-api" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-semibold">Ref API coverage</h2>
          <p className="text-muted-foreground text-sm">
            <strong className="text-foreground">{data.refApiCount}</strong> of{" "}
            {data.totalIcons} icons ({data.refApiSharePercent}%) include{" "}
            <code className="text-foreground">startAnimation</code> and{" "}
            <code className="text-foreground">stopAnimation</code> in their TSX
            source.
          </p>
        </section>

        <section id="methodology" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-semibold">Methodology</h2>
          <p className="text-muted-foreground mb-4 text-sm">
            Numbers are computed at Next.js build time from:
          </p>
          <ul className="text-muted-foreground mb-4 list-disc space-y-1 pl-5 text-sm">
            {RESEARCH_METHOD_SOURCES.map((src) => (
              <li key={src}>
                <code className="text-foreground">{src}</code>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground text-sm">
            Build date for this snapshot:{" "}
            <strong className="text-foreground">{data.generatedAt}</strong>.
            Values update on each production deploy from the same sources.
            Repository:{" "}
            <Link
              href={LINKS.GITHUB}
              className="text-primary hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </Link>
            .
          </p>
        </section>

        <section id="cite" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-semibold">Cite this data</h2>
          <p className="text-muted-foreground text-sm">
            {researchCiteLine()} License:{" "}
            <Link
              href={LICENSE_URL}
              className="text-primary hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Apache-2.0
            </Link>
            . Markdown twin:{" "}
            <a
              href={pageUrl("/research.md")}
              className="text-primary hover:underline"
            >
              research.md
            </a>
            .
          </p>
        </section>

        <section id="faq" className="mb-14 scroll-mt-24">
          <h2 className="mb-4 text-2xl font-semibold">FAQ</h2>
          <dl className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="text-foreground mb-1 font-medium">
                  {faq.question}
                </dt>
                <dd className="text-muted-foreground text-sm">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
