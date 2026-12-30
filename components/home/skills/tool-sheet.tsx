import "server-only";
import { icons as logos } from "@iconify-json/logos";
import type { ToolFolder } from "./skills-content";

type Tool = ToolFolder["tools"][number];

const MARKS = {
  "HTML/CSS": ["html-5", "css-3"],
  Java: ["java"],
  JavaScript: ["javascript"],
  Python: ["python"],
  "SQL (MySQL)": ["mysql-icon"],
  TypeScript: ["typescript-icon"],
  "Express.js": ["express"],
  "Next.js": ["nextjs-icon"],
  "Node.js": ["nodejs-icon"],
  "React.js": ["react"],
  "Tailwind CSS": ["tailwindcss-icon"],
  Zod: ["zod"],
  Firebase: ["firebase-icon"],
  MongoDB: ["mongodb-icon"],
  PostgreSQL: ["postgresql"],
  Supabase: ["supabase-icon"],
  OpenCV: ["opencv"],
  Docker: ["docker-icon"],
  Git: ["git-icon"],
  GitHub: ["github-icon"],
  "VS Code": ["visual-studio-code"],
  AWS: ["aws"],
  Clerk: ["clerk-icon"],
  "Power BI": ["microsoft-power-bi"],
  Vercel: ["vercel-icon"],
  // The installed set has no logos for these tools. Show their function instead.
  Convex: "M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0",
  cvzone: "M2 6h5l2-3h6l2 3h5v14H2zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
  YOLOv8: "M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M8 8h8v8H8z",
  Excel: "M3 3h18v18H3zM3 9h18M3 15h18M9 9v12m6-12v12",
} satisfies Record<Tool, string[] | string>;

function ToolMark({ name }: { name: Tool }): React.JSX.Element {
  const mark = MARKS[name];
  if (typeof mark === "string") {
    return (
      <svg viewBox="0 0 24 24" className="size-8 text-folder-ink" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" fill="none">
        <path d={mark} />
      </svg>
    );
  }
  return (
    <>
      {mark.map((id) => {
        const logo = logos.icons[id];
        const width = logo.width ?? logos.width ?? 256;
        const height = logo.height ?? logos.height ?? 256;
        return (
          <svg
            key={id}
            viewBox={`0 0 ${width} ${height}`}
            className={width > height * 2 ? "h-8 w-14" : "size-8"}
            // Only trusted SVG paths from the installed logo package are rendered.
            dangerouslySetInnerHTML={{ __html: logo.body }}
          />
        );
      })}
    </>
  );
}

export function ToolSheet({ folder }: { folder: ToolFolder }): React.JSX.Element {
  return (
    <ul className="flex h-full flex-wrap content-center justify-center gap-y-3 rounded-xl bg-crt-light px-1 text-carbon shadow-file cta:px-4">
      {folder.tools.map((tool) => (
        <li key={tool} className="flex w-1/3 flex-col items-center gap-1 text-xs leading-tight font-medium cta:text-sm">
          <span aria-hidden="true" className="flex h-8 items-center justify-center">
            <ToolMark name={tool} />
          </span>
          {tool}
        </li>
      ))}
    </ul>
  );
}
