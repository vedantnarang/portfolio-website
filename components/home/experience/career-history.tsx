import { EXPERIENCE } from "@/data/experience";

export function CareerHistory(): React.JSX.Element {
  return (
    <ol className="relative isolate ps-7 stage:ps-12 stage:text-history">
      {EXPERIENCE.map(({ employer, role, paragraphs, source }, index) => (
        <li
          key={employer}
          aria-current={index === 0 ? "step" : undefined}
          className="group grid min-h-chapter content-center py-8.5 stage:min-h-chapter-large stage:py-17.5"
        >
          <article className="relative leading-history">
            <span
              aria-hidden="true"
              className="absolute top-2.5 -left-7 z-10 size-4 rounded-full border-2 border-tone bg-paper group-aria-[current=step]:border-chalk group-aria-[current=step]:bg-signal group-aria-[current=step]:ring-5 group-aria-[current=step]:ring-paper stage:top-job-dot stage:-left-12"
            />
            <h3 className="text-title-job text-balance">{employer}</h3>
            <p className="mt-2.5 mb-6 max-w-career-copy font-semibold text-action">{role}</p>
            {paragraphs.map(({ emphasis, text }) => (
              <p key={text} className="mt-3.5 max-w-career-copy">
                {emphasis && <strong>{emphasis}</strong>}
                {text}
              </p>
            ))}
            {source && (
              <a
                href={source}
                target="_blank"
                rel="noopener"
                className="portfolio-focus mt-2.5 inline-flex min-h-hit items-center gap-1.5 font-semibold underline underline-offset-4"
              >
                View the code on GitHub
                <svg
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <path d="M3 15 15 3M4 3h11v11" />
                </svg>
              </a>
            )}
          </article>
        </li>
      ))}
    </ol>
  );
}
