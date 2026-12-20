import fs from "fs";
import path from "path";
import {
  getIconsForCategory,
  getIndexableCategories,
  type CategorySlug,
} from "@/lib/icon-categories";
import { getIconRegistry } from "@/lib/icon-registry";
import { iconDisplayName, LICENSE_URL } from "@/lib/seo";
import { LINKS } from "@/constants";

export type ResearchSnapshot = {
  generatedAt: string;
  totalIcons: number;
  indexableCategoryCount: number;
  categoryRows: {
    slug: CategorySlug;
    label: string;
    count: number;
  }[];
  brandLogoCount: number;
  brandLogoNames: string[];
  aiLogoCount: number;
  aiLogoNames: string[];
  iconsWithCustomProps: number;
  customPropNames: string[];
  keywordStats: {
    average: number;
    median: number;
    mostCommon: { keyword: string; count: number }[];
  };
  registryDependencies: string[];
  refApiCount: number;
  refApiSharePercent: number;
  sourceSizeBytes: {
    median: number;
    min: number;
    max: number;
  };
  sourceLineCount: {
    median: number;
    min: number;
    max: number;
  };
  reactCompatibilityNote: string;
};

function median(sorted: number[]): number {
  if (sorted.length === 0) return 0;
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return Math.round((sorted[mid - 1] + sorted[mid]) / 2);
  }
  return sorted[mid];
}

function parseRegistryDependencies(): string[] {
  const registryPath = path.join(process.cwd(), "registry.json");
  const raw = JSON.parse(fs.readFileSync(registryPath, "utf-8")) as {
    items: { dependencies?: string[] }[];
  };
  const set = new Set<string>();
  for (const item of raw.items) {
    for (const dep of item.dependencies ?? []) {
      set.add(dep);
    }
  }
  return [...set].sort();
}

function measureIconSources(slugs: string[]): {
  bytes: number[];
  lines: number[];
  refApiSlugs: string[];
} {
  const bytes: number[] = [];
  const lines: number[] = [];
  const refApiSlugs: string[] = [];
  const iconsDir = path.join(process.cwd(), "icons");

  for (const slug of slugs) {
    const filePath = path.join(iconsDir, `${slug}.tsx`);
    if (!fs.existsSync(filePath)) continue;
    const content = fs.readFileSync(filePath, "utf-8");
    bytes.push(Buffer.byteLength(content, "utf-8"));
    lines.push(content.split(/\r?\n/).length);
    if (
      content.includes("startAnimation") &&
      content.includes("stopAnimation")
    ) {
      refApiSlugs.push(slug);
    }
  }

  return { bytes, lines, refApiSlugs };
}

let cachedSnapshot: ResearchSnapshot | null = null;

export function getResearchSnapshot(): ResearchSnapshot {
  if (cachedSnapshot) return cachedSnapshot;

  const registry = getIconRegistry();
  const slugs = registry.map((i) => i.name);
  const categories = getIndexableCategories();
  const brandSlugs = getIconsForCategory("brand-logos");
  const aiSlugs = getIconsForCategory("ai-logos");

  const withCustom = registry.filter(
    (i) => i.customProps && i.customProps.length > 0,
  );
  const propNameCounts = new Map<string, number>();
  for (const icon of withCustom) {
    for (const prop of icon.customProps ?? []) {
      propNameCounts.set(prop.name, (propNameCounts.get(prop.name) ?? 0) + 1);
    }
  }

  const keywordCounts = registry.map((i) => i.keywords.length);
  const sortedKw = [...keywordCounts].sort((a, b) => a - b);
  const kwTotal = keywordCounts.reduce((a, b) => a + b, 0);

  const keywordFreq = new Map<string, number>();
  for (const icon of registry) {
    for (const kw of icon.keywords) {
      keywordFreq.set(kw, (keywordFreq.get(kw) ?? 0) + 1);
    }
  }
  const mostCommon = [...keywordFreq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 12)
    .map(([keyword, count]) => ({ keyword, count }));

  const { bytes, lines, refApiSlugs } = measureIconSources(slugs);
  const sortedBytes = [...bytes].sort((a, b) => a - b);
  const sortedLines = [...lines].sort((a, b) => a - b);

  const generatedAt = new Date().toISOString().slice(0, 10);

  cachedSnapshot = {
    generatedAt,
    totalIcons: registry.length,
    indexableCategoryCount: categories.length,
    categoryRows: categories.map((c) => ({
      slug: c.slug,
      label: c.label,
      count: c.count,
    })),
    brandLogoCount: brandSlugs.length,
    brandLogoNames: brandSlugs.map((s) => iconDisplayName(s)),
    aiLogoCount: aiSlugs.length,
    aiLogoNames: aiSlugs.map((s) => iconDisplayName(s)),
    iconsWithCustomProps: withCustom.length,
    customPropNames: [...propNameCounts.keys()].sort(),
    keywordStats: {
      average:
        registry.length > 0
          ? Math.round((kwTotal / registry.length) * 10) / 10
          : 0,
      median: median(sortedKw),
      mostCommon,
    },
    registryDependencies: parseRegistryDependencies(),
    refApiCount: refApiSlugs.length,
    refApiSharePercent:
      slugs.length > 0
        ? Math.round((refApiSlugs.length / slugs.length) * 1000) / 10
        : 0,
    sourceSizeBytes: {
      median: median(sortedBytes),
      min: sortedBytes[0] ?? 0,
      max: sortedBytes[sortedBytes.length - 1] ?? 0,
    },
    sourceLineCount: {
      median: median(sortedLines),
      min: sortedLines[0] ?? 0,
      max: sortedLines[sortedLines.length - 1] ?? 0,
    },
    reactCompatibilityNote:
      'React 18+ client components; Next.js App Router requires "use client" where Motion runs.',
  };

  return cachedSnapshot;
}

export function getResearchIntroParagraph(): string {
  const s = getResearchSnapshot();
  const motionOnly = s.registryDependencies.join(", ");
  return `As of ${s.generatedAt}, Its Hover ships ${s.totalIcons} animated React icons across ${s.indexableCategoryCount} public categories (${s.brandLogoCount} brand logos and ${s.aiLogoCount} AI logos). Every registry item lists ${motionOnly} as its only npm dependency; ${s.refApiCount} icons (${s.refApiSharePercent}%) expose startAnimation() and stopAnimation() via ref in source.`;
}

export function getResearchFaqs(): {
  question: string;
  answer: string;
}[] {
  const s = getResearchSnapshot();
  return [
    {
      question: "How many animated React icons does Its Hover include?",
      answer: `Its Hover includes ${s.totalIcons} animated React icons in the public registry as of ${s.generatedAt}.`,
    },
    {
      question: "How many brand and AI logo icons are in Its Hover?",
      answer: `Its Hover has ${s.brandLogoCount} brand logo icons and ${s.aiLogoCount} AI logo icons in its indexed categories as of ${s.generatedAt}.`,
    },
    {
      question: "What npm dependencies do Its Hover registry icons require?",
      answer: `Each Its Hover registry item declares these npm dependencies: ${s.registryDependencies.join(", ")}.`,
    },
    {
      question:
        "What share of Its Hover icons expose startAnimation and stopAnimation?",
      answer: `${s.refApiCount} of ${s.totalIcons} icons (${s.refApiSharePercent}%) include startAnimation() and stopAnimation() on their ref API in the TSX source as of ${s.generatedAt}.`,
    },
    {
      question: "What license covers Its Hover icon source?",
      answer: `Its Hover icon source is licensed under Apache-2.0. See ${LICENSE_URL}.`,
    },
  ];
}

export const RESEARCH_METHOD_SOURCES = [
  "icons/index.ts (ICON_LIST)",
  "lib/icon-categories.ts",
  "registry.json",
  "icons/*.tsx (per-icon source files)",
] as const;

export function researchCiteLine(): string {
  return `Cite: ${LINKS.SITE_URL}/research — use section anchors such as #icon-count, #category-breakdown, #dependencies, #ref-api.`;
}
