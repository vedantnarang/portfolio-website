import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const PROFILES = [
  {
    label: "GitHub",
    href: site.githubProfileUrl,
    color: "text-action",
    path: "M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.14c-3.21.7-3.89-1.36-3.89-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.11-.75.41-1.26.74-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.42.36.78 1.06.78 2.14v3.15c0 .31.21.67.79.56A11.5 11.5 0 0 0 12 .7Z",
  },
  {
    label: "LinkedIn",
    href: site.linkedinUrl,
    color: "text-wallet",
    path: "M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2Zm1.4 8.4h3.2V20H4.4ZM6 4a1.9 1.9 0 1 0 0 3.8A1.9 1.9 0 0 0 6 4Zm4 5.4h3.1v1.45h.05A3.5 3.5 0 0 1 16.3 9.1c3.4 0 4 2.2 4 5.1V20H17v-5.2c0-1.25 0-2.85-1.75-2.85-1.8 0-2.05 1.36-2.05 2.76V20H10Z",
  },
  {
    label: "Instagram",
    href: site.instagramUrl,
    color: "text-camera",
    path: "M8 1h8q7 0 7 7v8q0 7-7 7H8q-7 0-7-7V8q0-7 7-7Zm0 2q-5 0-5 5v8q0 5 5 5h8q5 0 5-5V8q0-5-5-5Zm4 3.35a5.65 5.65 0 1 0 0 11.3 5.65 5.65 0 0 0 0-11.3Zm0 2a3.65 3.65 0 1 0 0 7.3 3.65 3.65 0 0 0 0-7.3Zm5.9-3.3a1.32 1.32 0 1 0 0 2.64 1.32 1.32 0 0 0 0-2.64Z",
  },
  {
    label: "YouTube",
    href: site.youtubeUrl,
    color: "text-study",
    path: "M4 4q8-.8 16 0 3 .3 3.5 3.6a32 32 0 0 1 0 8.8Q23 19.7 20 20q-8 .8-16 0-3-.3-3.5-3.6a32 32 0 0 1 0-8.8Q1 4.3 4 4Zm5.6 4.4v7.2L16 12Z",
  },
];

const ROLL = "pointer-events-none whitespace-nowrap motion-safe:transition motion-safe:duration-300 motion-safe:ease-portfolio";

export function SocialSignature(): React.JSX.Element {
  return (
    <nav
      aria-label="Social profiles"
      className="relative flex flex-wrap gap-y-5 text-signature cta:gap-y-10 opening:gap-y-5 opening:text-display"
    >
      {PROFILES.map(({ label, href, color, path }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} (opens in a new tab)`}
          className={cn(
            "portfolio-focus peer group grid h-hit w-12 place-items-center rounded-full first:-ml-3 opening:w-14 opening:first:-ml-4",
            color,
          )}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-6 fill-current text-chalk group-profile-active:text-inherit"
          >
            <path fillRule="evenodd" d={path} />
          </svg>
          <span
            aria-hidden="true"
            className={cn(
              ROLL,
              "absolute top-0 left-0 flex items-center gap-2 opacity-0 group-profile-active:opacity-100",
              "motion-safe:translate-y-1/3 motion-safe:-rotate-x-75 motion-safe:group-profile-active:translate-y-0 motion-safe:group-profile-active:rotate-x-0",
            )}
          >
            {label}
            <svg viewBox="0 0 24 24" className="size-period-arrow fill-none stroke-current" strokeWidth="2">
              <path d="M4 20 20 4M5 4h15v15" />
            </svg>
          </span>
        </a>
      ))}
      <span
        aria-hidden="true"
        className={cn(
          ROLL,
          "order-first basis-full peer-profile-active:opacity-0 motion-safe:peer-profile-active:-translate-y-1/3 motion-safe:peer-profile-active:rotate-x-75",
        )}
      >
        Vedant Narang<span className="ml-period-gap inline-block size-period bg-action" />
      </span>
    </nav>
  );
}
