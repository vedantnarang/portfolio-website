import "server-only";
import { unstable_cache } from "next/cache";
import { z } from "zod";
import { site } from "@/data/site";
import { getGitHubToken } from "@/lib/env";

// GitHub defaults to the past year. Keeping the query stable lets requests share one cache entry.
const QUERY = `
  query Contributions($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays { date contributionCount contributionLevel }
          }
        }
      }
    }
  }
`;

const LEVELS = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
] as const;
const daySchema = z.object({
  date: z.iso.date(),
  contributionCount: z.int().nonnegative(),
  contributionLevel: z.enum(LEVELS),
});

const calendarSchema = z.object({
  totalContributions: z.int().nonnegative(),
  weeks: z
    .array(z.object({ contributionDays: z.array(daySchema).min(1).max(7) }))
    .min(1)
    .max(54),
});

const responseSchema = z.object({
  errors: z.array(z.unknown()).max(0).optional(),
  data: z.object({
    user: z.object({
      contributionsCollection: z.object({ contributionCalendar: calendarSchema }),
    }),
  }),
});

// Only these locally defined messages are safe to include in server logs.
class CalendarError extends Error {}

async function fetchContributions(login: string) {
  const token = getGitHubToken();
  if (!token) throw new CalendarError("GITHUB_PAT is missing or invalid");

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
    signal: AbortSignal.timeout(5000),
    redirect: "error",
    // Cache only validated results. GraphQL failures can also return HTTP 200.
    cache: "no-store",
  });
  if (!response.ok) throw new CalendarError(`GitHub returned HTTP ${response.status}`);

  const parsed = responseSchema.safeParse(await response.json());
  if (!parsed.success) throw new CalendarError("GitHub returned errors or an invalid calendar");

  const calendar = parsed.data.data.user.contributionsCollection.contributionCalendar;
  const days = calendar.weeks.flatMap((week) => week.contributionDays);
  const start = Date.parse(days[0].date);
  const total = days.reduce((sum, day) => sum + day.contributionCount, 0);
  if (
    total !== calendar.totalContributions ||
    days.some((day, index) => Date.parse(day.date) !== start + index * 86_400_000)
  ) {
    throw new CalendarError("Inconsistent GitHub contribution dates or total");
  }

  return {
    total,
    days: days.map((day) => ({
      date: day.date,
      count: day.contributionCount,
      level: LEVELS.indexOf(day.contributionLevel),
    })),
  };
}

export type Contributions = Awaited<ReturnType<typeof fetchContributions>>;

// Revalidate on demand after six hours. A failed refresh preserves the last successful calendar.
const cachedContributions = unstable_cache(fetchContributions, ["github-contributions", QUERY], {
  revalidate: 6 * 60 * 60,
});

export async function getContributions(): Promise<Contributions | null> {
  if (!getGitHubToken()) return null;
  try {
    return await cachedContributions(site.owner);
  } catch (error) {
    console.error(
      "GitHub contribution calendar unavailable",
      error instanceof CalendarError ? error.message : "Request or response parsing failed",
    );
    return null;
  }
}
