import "server-only";
import { z } from "zod";
import type { ProjectSlug } from "@/data/projects";
import { getGitHubToken } from "@/lib/env";

const REPOS = {
  flickstat: "ARNAV2684/Flickstat",
  "ai-study-buddy": "vedantnarang/ai-studdy-buddy",
  "shared-wallet": "vedantnarang/Shared-Wallet",
  "face-attendance": "vedantnarang/face-recognition-attendance-with-spoof-detection",
  "visitor-management": "vedantnarang/visitor-management-system",
} satisfies Record<ProjectSlug, string>;

const bytesByLanguage = z.record(z.string(), z.number().positive());

export type LanguageShare = { name: string; percent: number };

/** Largest first. Empty when GitHub is unavailable or finds no code in the repository. */
export async function getLanguages(slug: ProjectSlug): Promise<LanguageShare[]> {
  const token = getGitHubToken();
  try {
    const response = await fetch(`https://api.github.com/repos/${REPOS[slug]}/languages`, {
      // The repositories are public. A token only raises the rate limit.
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      signal: AbortSignal.timeout(5000),
      // The mix of languages drifts slowly, so a daily refresh is plenty.
      next: { revalidate: 24 * 60 * 60 },
    });
    if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);

    const languages = Object.entries(bytesByLanguage.parse(await response.json()));
    const total = languages.reduce((sum, [, bytes]) => sum + bytes, 0);
    return languages
      .map(([name, bytes]) => ({ name, percent: (bytes / total) * 100 }))
      .sort((a, b) => b.percent - a.percent);
  } catch (error) {
    console.error(`Languages unavailable for ${slug}`, error instanceof Error ? error.message : error);
    return [];
  }
}
