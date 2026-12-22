interface SkillGroup {
  label: string;
  tools: readonly { name: string; isHighlighted: boolean }[];
}

export const SKILL_GROUPS = [
  {
    label: "Languages",
    tools: [
      { name: "JavaScript", isHighlighted: true },
      { name: "TypeScript", isHighlighted: true },
      { name: "Java", isHighlighted: false },
      { name: "Python", isHighlighted: false },
      { name: "SQL (MySQL)", isHighlighted: false },
      { name: "HTML/CSS", isHighlighted: false },
    ],
  },
  {
    label: "Frameworks",
    tools: [
      { name: "React.js", isHighlighted: true },
      { name: "Next.js", isHighlighted: true },
      { name: "Node.js", isHighlighted: true },
      { name: "Express.js", isHighlighted: true },
      { name: "Tailwind CSS", isHighlighted: true },
    ],
  },
  {
    label: "Databases and auth",
    tools: [
      { name: "MongoDB", isHighlighted: true },
      { name: "Convex", isHighlighted: true },
      { name: "Clerk", isHighlighted: true },
      { name: "Zod", isHighlighted: true },
      { name: "PostgreSQL", isHighlighted: false },
      { name: "Supabase", isHighlighted: false },
    ],
  },
  {
    label: "Developer tools",
    tools: [
      { name: "Git", isHighlighted: false },
      { name: "GitHub", isHighlighted: false },
      { name: "Docker", isHighlighted: false },
      { name: "VS Code", isHighlighted: false },
    ],
  },
  {
    label: "Platforms",
    tools: [
      { name: "Vercel", isHighlighted: true },
      { name: "Firebase", isHighlighted: false },
      { name: "AWS", isHighlighted: false },
      { name: "Power BI", isHighlighted: false },
      { name: "Excel", isHighlighted: false },
    ],
  },
] satisfies SkillGroup[];

// The illustration uses abbreviated labels and a different order from the full list.
export const HELIX_PAIRS = [
  ["JavaScript", "Python"],
  ["TypeScript", "Java"],
  ["React", "SQL"],
  ["Next.js", "MySQL"],
  ["Node.js", "PostgreSQL"],
  ["Express", "Supabase"],
  ["Tailwind CSS", "HTML/CSS"],
  ["MongoDB", "Git"],
  ["Convex", "Docker"],
  ["Clerk", "AWS"],
  ["Zod", "Firebase"],
  ["Vercel", "Power BI"],
] as const;
