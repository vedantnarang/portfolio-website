import { Suspense } from "react";
import { connection } from "next/server";
import { getContributions } from "@/data/contributions";
import { site } from "@/data/site";
import { buildCalendar } from "./contribution-grid";
import { ContributionBoard } from "./contribution-board";

export function ContributionGraph(): React.JSX.Element {
  return (
    <div className="mt-graph-offset rounded-2xl border border-rule-soft bg-raised p-graph-inset">
      <Suspense fallback={<CalendarLoading />}>
        <GitHubCalendar />
      </Suspense>
    </div>
  );
}

function CalendarLoading(): React.JSX.Element {
  return (
    <div role="status" className="overflow-hidden">
      <span className="sr-only">Loading GitHub contributions</span>
      <div className="flex min-h-hit flex-wrap items-center justify-between gap-3">
        <div className="h-5 w-full max-w-sm rounded bg-raised-alt" />
        <div className="h-4 w-44 rounded bg-raised-alt" />
      </div>
      <div className="mt-7 min-w-calendar aspect-[53/7] rounded bg-raised-alt" />
    </div>
  );
}

async function GitHubCalendar(): Promise<React.JSX.Element> {
  const contributions = await getContributions();
  // Avoid baking an outage or a missing build-time secret into a static homepage.
  if (!contributions) await connection();
  const calendar = contributions ? buildCalendar(contributions) : null;
  const profile = new URL(site.githubProfileUrl);

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p id="contribution-summary" className="flex flex-wrap items-baseline gap-x-3 font-medium">
          {calendar ? (
            <>
              <span>
                <strong className="font-extrabold text-action">
                  {calendar.total.toLocaleString("en-US")}
                </strong>{" "}
                {calendar.total === 1 ? "contribution" : "contributions"} on GitHub
              </span>
              <span className="text-caption text-tone">{calendar.range}</span>
            </>
          ) : (
            "GitHub activity is unavailable. Refresh to retry or visit my profile."
          )}
        </p>
        <a
          href={site.githubProfileUrl}
          target="_blank"
          rel="noopener"
          className="portfolio-focus inline-flex min-h-hit items-center text-profile text-tone underline-offset-4 hover:underline"
        >
          {profile.host}
          {profile.pathname}
        </a>
      </div>
      {calendar && (
        <div
          role="region"
          aria-label="GitHub contribution calendar"
          aria-describedby="contribution-summary"
          tabIndex={0}
          className="portfolio-focus mt-2 overflow-x-auto pb-1"
        >
          <div className="min-w-calendar">
            <div
              aria-hidden="true"
              className="mb-1.5 grid gap-0.75 text-month leading-tight whitespace-nowrap text-quiet"
              style={{ gridTemplateColumns: `repeat(${calendar.weeks}, minmax(0, 1fr))` }}
            >
              {calendar.months.map(({ column, label }) => (
                <span key={column} style={{ gridColumn: column }}>
                  {label}
                </span>
              ))}
            </div>
            <ContributionBoard days={calendar.days} />
          </div>
        </div>
      )}
    </>
  );
}
