export function BackToTop(): React.JSX.Element {
  return (
    <a
      href="#top"
      aria-label="Back to top"
      className="portfolio-focus group absolute right-0 bottom-0 size-20 shrink-0 rounded-full text-action hover:text-action-hover active:text-chalk cta:size-24 opening:static opening:size-28 lg:size-36"
    >
      <svg viewBox="0 0 120 120" className="size-full fill-current" aria-hidden="true">
        <defs>
          <path id="footer-orbit" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
        </defs>
        <text
          fontSize="12"
          className="origin-center font-semibold motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-portfolio motion-safe:group-hover:rotate-90 motion-safe:group-focus-visible:rotate-90"
        >
          <textPath href="#footer-orbit" textLength="278" lengthAdjust="spacing">
            BACK TO TOP · BACK TO TOP ·
          </textPath>
        </text>
        <path
          d="M60 81V39M41 58l19-19 19 19"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-portfolio motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1"
        />
      </svg>
    </a>
  );
}
