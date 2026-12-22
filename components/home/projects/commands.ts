import type { Project } from "@/data/projects";

type Intent =
  | { kind: "empty" | "clear" | "contact" }
  | { kind: "load"; project: Project }
  | { kind: "read"; href: NonNullable<Project["caseStudy"]> }
  | { kind: "print"; lines: string[] };

const HELP = [
  "ls          list the projects",
  "open <name> open a project, for example: open flickstat",
  "next        open the next project",
  "read        open the case study or show the project link",
  "whoami      a line about me",
  "contact     get in touch",
  "cls       clear this log",
];

export function parseCommand(raw: string, projects: readonly Project[], active: Project): Intent {
  const [command, ...args] = raw.trim().toLowerCase().split(/\s+/);
  const arg = args.join(" ");
  const print = (...lines: string[]): Intent => ({ kind: "print", lines });
  switch (command) {
    case "":
      return { kind: "empty" };
    case "clear":
      return { kind: "clear" };
    case "help":
      return print(...HELP);
    case "ls":
      return print(
        ...projects.map((p, i) => `${i + 1} ${p.slug}${p.slug === active.slug ? " ✓" : ""}`),
      );
    case "cd":
    case "open": {
      if (!arg) return print("open what? Try: ls");
      const key = args.join("-");
      const matches = projects.filter((p, i) => p.slug.startsWith(key) || String(i + 1) === key);
      if (matches.length === 0) return print(`no project called “${arg}”. Try: ls`);
      if (matches.length > 1)
        return print("More than one match. Try a longer name or a number from ls.");
      return { kind: "load", project: matches[0] };
    }
    case "next": {
      const index = projects.findIndex((p) => p.slug === active.slug);
      return { kind: "load", project: projects[(index + 1) % projects.length] };
    }
    case "cat":
    case "read":
      if (active.caseStudy) return { kind: "read", href: active.caseStudy };
      return print("No case study is available yet.", active.link.href);
    case "whoami":
      return print(
        "Vedant Narang, backend-focused full-stack developer, Gurugram. Open to remote.",
      );
    case "sudo":
      if (arg !== "hire") return print("nice try.");
      return { kind: "contact" };
    case "contact":
      return { kind: "contact" };
    default:
      return print(`command not found: ${command}. Type help.`);
  }
}
