import Link from "next/link";

export function FlickstatStrip(): React.JSX.Element {
  return (
    <Link
      href="/pull/4/conversation"
      prefetch={false}
      className="portfolio-focus group flex flex-col items-start justify-between gap-2 border-y border-chalk/25 py-5.5 text-tone opening:flex-row opening:items-center opening:gap-5"
    >
      <span className="[&_strong]:font-[650] [&_strong]:text-chalk">
        <strong>Flickstat</strong>, my football analytics platform, is live and used by{" "}
        <strong>2,000+ people every week</strong>.
      </span>
      <span className="flex shrink-0 items-center gap-1 font-semibold text-action">
        Read the case study
        <svg
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
          className="motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-portfolio motion-safe:group-hover:translate-x-0.75 motion-safe:group-hover:-translate-y-0.75"
        >
          <path d="M3 15 15 3M4 3h11v11" />
        </svg>
      </span>
    </Link>
  );
}
