export const FOLDERS = [
  {
    name: "Languages",
    color: "bg-study",
    icon: "M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
    tools: ["HTML/CSS", "Java", "JavaScript", "Python", "SQL (MySQL)", "TypeScript"],
  },
  {
    name: "Frameworks",
    color: "bg-camera",
    icon: "M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5",
    tools: ["Express.js", "Next.js", "Node.js", "React.js", "Tailwind CSS", "Zod"],
  },
  {
    name: "Databases",
    color: "bg-field",
    icon: "M3 6a9 3.5 0 1 0 18 0 9 3.5 0 1 0-18 0m0 0v12a9 3.5 0 0 0 18 0V6M3 12a9 3.5 0 0 0 18 0",
    tools: ["Convex", "Firebase", "MongoDB", "PostgreSQL", "Supabase"],
  },
  {
    name: "Vision",
    color: "bg-folder-rose",
    icon: "M2 12q10-16 20 0-10 16-20 0M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
    tools: ["cvzone", "OpenCV", "YOLOv8"],
  },
  {
    name: "Dev tools",
    color: "bg-wallet",
    icon: "M3 5h18v14H3zM7 9l3 3-3 3m6 0h4",
    tools: ["Docker", "Git", "GitHub", "VS Code"],
  },
  {
    name: "Platforms",
    color: "bg-peach",
    icon: "M6 19a4.5 4.5 0 0 1 0-9 6.5 6.5 0 0 1 13 1 4 4 0 0 1-1 8z",
    tools: ["AWS", "Clerk", "Excel", "Power BI", "Vercel"],
  },
] as const;

export type ToolFolder = (typeof FOLDERS)[number];
