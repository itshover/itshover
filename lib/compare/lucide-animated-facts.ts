/**
 * Externally verified facts about lucide-animated (not computed from our repo).
 * Update sources when re-verifying; do not invent fields.
 */
export type LucideAnimatedFacts = {
  asOf: string;
  productName: string;
  siteUrl: string;
  repoUrl: string;
  licenseName: string;
  licenseUrl: string;
  iconCount: number;
  iconCountSource: string;
  animationLibrary: string;
  animationLibrarySource: string;
  basedOn: string;
  basedOnSource: string;
  installCommand: string;
  installSource: string;
  framework: string;
  frameworkSource: string;
  perIconPages: boolean;
  perIconPagesSource: string;
  hasLlmsTxt: boolean;
  llmsTxtUrl: string;
  hasMcp: boolean;
  mcpNote: string;
  mcpSource: string;
  sources: { label: string; url: string }[];
};

export const LUCIDE_ANIMATED_FACTS: LucideAnimatedFacts = {
  asOf: "2026-11-30",
  productName: "lucide-animated",
  siteUrl: "https://lucide-animated.com",
  repoUrl: "https://github.com/pqoqubbw/icons",
  licenseName: "MIT",
  licenseUrl: "https://github.com/pqoqubbw/icons/blob/main/LICENSE",
  iconCount: 469,
  iconCountSource: "https://lucide-animated.com/llms.txt",
  animationLibrary: "Motion",
  animationLibrarySource: "https://lucide-animated.com/",
  basedOn: "Lucide",
  basedOnSource: "https://lucide-animated.com/llms.txt",
  installCommand:
    'npx shadcn@latest add "https://lucide-animated.com/r/activity.json"',
  installSource: "https://lucide-animated.com/llms.txt",
  framework: "React (TypeScript components)",
  frameworkSource: "https://lucide-animated.com/llms.txt",
  perIconPages: true,
  perIconPagesSource:
    "https://lucide-animated.com/icons/activity.md (per-icon markdown pages)",
  hasLlmsTxt: true,
  llmsTxtUrl: "https://lucide-animated.com/llms.txt",
  hasMcp: true,
  mcpNote: "MCP endpoint at /mcp (search_icons, list_icons, get_icon)",
  mcpSource: "https://lucide-animated.com/llms.txt",
  sources: [
    { label: "lucide-animated.com", url: "https://lucide-animated.com/" },
    { label: "llms.txt", url: "https://lucide-animated.com/llms.txt" },
    {
      label: "GitHub pqoqubbw/icons",
      url: "https://github.com/pqoqubbw/icons",
    },
  ],
};
