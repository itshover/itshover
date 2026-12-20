import { Metadata } from "next";
import { notFound } from "next/navigation";
import ComparePageContent from "./compare-page-content";
import { JsonLd } from "@/components/json-ld";
import {
  COMPARE_SLUGS,
  getCompareIntroParagraph,
  isCompareSlug,
  type CompareSlug,
} from "@/lib/compare/entries";
import { buildPageMetadata, pageUrl } from "@/lib/seo";
import { LINKS } from "@/constants";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return COMPARE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isCompareSlug(slug)) {
    return { title: "Comparison not found | Its Hover" };
  }
  const description = getCompareIntroParagraph(slug as CompareSlug).slice(
    0,
    155,
  );
  return buildPageMetadata({
    title: "Its Hover vs lucide-animated: React Icons (2026)",
    description,
    path: `/compare/${slug}`,
    markdownPath: `/compare/${slug}.md`,
  });
}

export default async function ComparePage({ params }: Props) {
  const { slug } = await params;
  if (!isCompareSlug(slug)) {
    notFound();
  }

  const compareSlug = slug as CompareSlug;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Its Hover vs lucide-animated",
    description: getCompareIntroParagraph(compareSlug),
    url: pageUrl(`/compare/${slug}`),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: LINKS.SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Compare",
        item: pageUrl("/compare/lucide-animated"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "lucide-animated",
        item: pageUrl(`/compare/${slug}`),
      },
    ],
  };

  return (
    <>
      <JsonLd data={[articleJsonLd, breadcrumbJsonLd]} />
      <ComparePageContent slug={compareSlug} />
    </>
  );
}
