import "server-only";
import { icons as logos } from "@iconify-json/logos";
import type { ProjectStory } from "@/data/projects";
import { cn } from "@/lib/utils";

type ToolRow = ProjectStory["roles"][number];

// An empty list means the logo set has no mark for that tool, so the row shows its initials.
const ROW_LOGOS = {
  "Next.js, TypeScript": ["nextjs-icon", "typescript-icon"],
  "Next.js, React": ["nextjs-icon", "react"],
  "Tailwind CSS": ["tailwindcss-icon"],
  Supabase: ["supabase-icon"],
  Python: ["python"],
  MongoDB: ["mongodb-icon"],
  OpenRouter: ["openrouter-icon"],
  Cloudinary: ["cloudinary-icon"],
  Convex: [],
  Clerk: ["clerk-icon"],
  "Python and OpenCV": ["python", "opencv"],
  YOLOv8: [],
  cvzone: [],
  "Node.js and Express": ["nodejs-icon", "express"],
  EJS: [],
} satisfies Record<ToolRow[0], readonly string[]>;

const TILE = "grid h-10 place-items-center rounded-lg border border-rule bg-mist text-carbon";

function ToolLogo({ name }: { name: string }) {
  const logo = logos.icons[name];
  const width = logo.width ?? logos.width ?? 256;
  const height = logo.height ?? logos.height ?? 256;
  // A wordmark (Express has no square mark) needs a wider tile to stay readable.
  const isWordmark = width > height * 2;
  return (
    <span className={cn(TILE, isWordmark ? "w-16" : "w-10")}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={isWordmark ? "h-6 w-14" : "size-6"}
        // Trusted markup: it comes from the installed icon package, never from user input.
        dangerouslySetInnerHTML={{ __html: logo.body }}
      />
    </span>
  );
}

export function ToolList({ roles }: Pick<ProjectStory, "roles">): React.JSX.Element {
  return (
    <ul className="grid grid-cols-1 gap-x-4 border-t border-rule opening:grid-cols-[auto_10em_1fr]">
      {roles.map(([tool, purpose]) => (
        <li
          key={tool}
          className="col-span-full grid grid-cols-subgrid items-center gap-y-0.5 border-b border-rule py-3"
        >
          <span aria-hidden="true" className="mb-1.5 flex gap-1.5 opening:mb-0">
            {ROW_LOGOS[tool].length > 0 ? (
              ROW_LOGOS[tool].map((name) => <ToolLogo key={name} name={name} />)
            ) : (
              <span className={cn(TILE, "w-10 text-sm font-semibold")}>{tool.slice(0, 2)}</span>
            )}
          </span>
          <b>{tool}</b>
          <span className="text-tone">{purpose}</span>
        </li>
      ))}
    </ul>
  );
}
