import { Metadata } from "next";
import ResearchPageContent from "./research-page-content";
import { JsonLd } from "@/components/json-ld";
import { getResearchFaqs, getResearchSnapshot } from "@/lib/research-data";
import { buildPageMetadata, LICENSE_URL, pageUrl } from "@/lib/seo";
import { LINKS } from "@/constants";

const snap = getResearchSnapshot();

export const metadata: Metadata = buildPageMetadata({
  title: `Its Hover Icon Data 2026: ${snap.totalIcons} Animated Icons`,
  description: `${snap.totalIcons} Motion-powered React icons, ${snap.indexableCategoryCount} categories, ${snap.brandLogoCount} brand logos, ${snap.aiLogoCount} AI logos—build-time stats from the Its Hover registry.`,
  path: "/research",
  markdownPath: "/research.md",
});

export default function ResearchPage() {
  const data = getResearchSnapshot();
  const faqs = getResearchFaqs();

  const datasetJsonLd = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: `Its Hover icon registry statistics (${data.generatedAt})`,
    description: `Build-time statistics for ${data.totalIcons} animated React icons on Its Hover.`,
    url: pageUrl("/research"),
    creator: {
      "@type": "Organization",
      name: "Its Hover",
      url: LINKS.SITE_URL,
    },
    license: LICENSE_URL,
    dateModified: data.generatedAt,
    variableMeasured: [
      "icon count",
      "category counts",
      "brand logo count",
      "AI logo count",
      "custom props count",
      "keywords per icon",
      "registry dependencies",
      "ref API coverage",
      "TSX source bytes",
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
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
        name: "Research",
        item: pageUrl("/research"),
      },
    ],
  };

  return (
    <>
      <JsonLd data={[datasetJsonLd, faqJsonLd, breadcrumbJsonLd]} />
      <ResearchPageContent />
    </>
  );
}
