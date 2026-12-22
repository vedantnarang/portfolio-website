import { site } from "@/data/site";

const LINKS = [
  { label: "Email", href: `mailto:${site.email}`, handle: site.email },
  { label: "GitHub", href: site.githubProfileUrl, handle: site.owner },
  {
    label: "LinkedIn",
    href: site.linkedinUrl,
    handle: new URL(site.linkedinUrl).pathname.split("/").filter(Boolean).at(-1),
  },
];

export function ReachLinks(): React.JSX.Element {
  return (
    <div className="border-t border-rule">
      {LINKS.map(({ label, href, handle }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          className="portfolio-focus flex items-center justify-between gap-2 border-b border-rule py-4 text-sm hover:text-action cta:gap-4 cta:text-base"
        >
          <span className="text-tone">{label}</span>
          <span className="text-right font-medium wrap-anywhere">{handle}</span>
        </a>
      ))}
    </div>
  );
}
