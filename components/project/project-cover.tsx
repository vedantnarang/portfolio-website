import { PAINT } from "@/components/home/projects/disk-library";
import type { ProjectSlug, ProjectStory } from "@/data/projects";
import { cn } from "@/lib/utils";

const ART = {
  flickstat: (
    <>
      <path d="M20 20v200h200" />
      <path strokeWidth="24" d="M56 200v-54m44 54V86m44 114v-80m44 80V36" />
      <path d="m46 100 53-66 45 36 48-58" />
    </>
  ),
  "ai-study-buddy": [-30, -15, 0, 15].map((angle) => (
    <g key={angle} transform={`rotate(${angle} 100 190)`}>
      <rect x="56" y="36" width="136" height="164" rx="10" className="fill-peach" />
      <path d="M76 145h96m-96 20h58m-32-75q22 0 22-25 0 25 22 25-22 0-22 25 0-25-22-25Z" />
    </g>
  )),
  "shared-wallet": Array.from({ length: 8 }, (_, i) => (
    <ellipse key={i} cx="120" cy={188 - i * 19} rx="90" ry="34" className="fill-sky" />
  )),
  "face-attendance": (
    <>
      <path d="M20 80V20h60m80 0h60v60m0 80v60h-60m-80 0H20v-60" />
      <circle cx="120" cy="120" r="76" />
      <path d="M90 86v24m60-24v24m-65 26q35 46 70 0M0 121h240" />
    </>
  ),
  "visitor-management": (
    <>
      <rect x="13" y="44" width="214" height="152" rx="12" />
      <circle cx="72" cy="105" r="25" />
      <path d="M35 168q36-68 74 0Zm87-68h82m-82 23h68m-68 23h52M92 56h56" />
    </>
  ),
} satisfies Record<ProjectSlug, React.ReactNode>;

export function ProjectCover({ slug, name }: Pick<ProjectStory, "slug" | "name">): React.JSX.Element {
  const long = slug === "face-attendance" || slug === "visitor-management";
  return (
    <div
      aria-hidden="true"
      className={cn(
        "group relative @container mb-[clamp(40px,7vw,96px)] flex aspect-video items-center overflow-hidden rounded-xl bg-phosphor text-carbon",
        PAINT[slug],
      )}
    >
      <svg viewBox="0 0 240 240" fill="none" stroke="currentColor" strokeWidth="4"
        className="absolute -right-[5%] w-[46%] -rotate-18 motion-safe:transition-transform motion-safe:duration-600 motion-safe:ease-portfolio motion-safe:group-hover:rotate-0">
        {ART[slug]}
      </svg>
      <strong className={cn("ml-[6%] max-w-[53%] leading-[.97] tracking-[-.04em] text-balance",
        long ? "text-[min(7.25cqw,5.4rem)]" : "text-[min(9cqw,6rem)]")}>
        {name}
      </strong>
    </div>
  );
}
