import { getResearchSnapshot } from "@/lib/research-data";
import { getIconCount } from "@/lib/icons-data";
import { LICENSE_URL } from "@/lib/seo";
import { LINKS } from "@/constants";
import { LUCIDE_ANIMATED_FACTS } from "@/lib/compare/lucide-animated-facts";

export const COMPARE_SLUGS = ["lucide-animated"] as const;
export type CompareSlug = (typeof COMPARE_SLUGS)[number];

export function isCompareSlug(slug: string): slug is CompareSlug {
  return (COMPARE_SLUGS as readonly string[]).includes(slug);
}

export type CompareRow = {
  label: string;
  itsHover: string;
  other: string;
};

export function getItsHoverCompareFacts() {
  const snap = getResearchSnapshot();
  return {
    iconCount: getIconCount(),
    license: "Apache-2.0",
    licenseUrl: LICENSE_URL,
    installCommand: `npx shadcn@latest add ${LINKS.SITE_URL}/r/github-icon.json`,
    animationLibrary: "Motion",
    framework: snap.reactCompatibilityNote,
    categoryPages: snap.indexableCategoryCount,
    brandLogos: snap.brandLogoCount,
    aiLogos: snap.aiLogoCount,
    refApiPercent: snap.refApiSharePercent,
    registryDependencies: snap.registryDependencies.join(", "),
    hasResearchPage: true,
    siteUrl: LINKS.SITE_URL,
    repoUrl: LINKS.GITHUB,
  };
}

export function getLucideAnimatedCompareTable(): CompareRow[] {
  const ours = getItsHoverCompareFacts();
  const other = LUCIDE_ANIMATED_FACTS;
  return [
    {
      label: "Icon count (verified)",
      itsHover: `${ours.iconCount} (registry)`,
      other: `${other.iconCount} (llms.txt, ${other.asOf})`,
    },
    {
      label: "License",
      itsHover: ours.license,
      other: other.licenseName,
    },
    {
      label: "Animation library",
      itsHover: ours.animationLibrary,
      other: other.animationLibrary,
    },
    {
      label: "Icon lineage",
      itsHover: "Original set (brand & AI logos included)",
      other: `Based on ${other.basedOn}`,
    },
    {
      label: "shadcn CLI install",
      itsHover: "Yes (itshover.com/r/<slug>.json)",
      other: "Yes (lucide-animated.com/r/<slug>.json)",
    },
    {
      label: "Category browse pages",
      itsHover: `${ours.categoryPages} categories on itshover.com`,
      other: "Single gallery (no category hub listed in llms.txt)",
    },
    {
      label: "Brand / AI logo icons",
      itsHover: `${ours.brandLogos} brand + ${ours.aiLogos} AI logos`,
      other: "Not listed as a dedicated set in llms.txt",
    },
    {
      label: "Ref startAnimation / stopAnimation",
      itsHover: `${ours.refApiPercent}% of icons (source scan)`,
      other: "Hover-driven animations (per llms.txt usage)",
    },
    {
      label: "llms.txt",
      itsHover: "Yes",
      other: other.hasLlmsTxt ? "Yes" : "No",
    },
    {
      label: "MCP",
      itsHover: "No",
      other: other.hasMcp ? "Yes (/mcp)" : "No",
    },
  ];
}

export function getCompareIntroParagraph(slug: CompareSlug): string {
  if (slug !== "lucide-animated") return "";
  const ours = getItsHoverCompareFacts();
  const other = LUCIDE_ANIMATED_FACTS;
  return `Its Hover (${ours.iconCount} Apache-2.0 icons, shadcn registry on ${ours.siteUrl}) emphasizes brand and AI logo categories and documents ${ours.refApiPercent}% ref API coverage on its research page. lucide-animated (${other.iconCount} MIT icons, verified ${other.asOf}) is a larger Lucide-derived animated set with per-icon pages, llms.txt, and an MCP endpoint—both install via the shadcn CLI and use Motion for React.`;
}
