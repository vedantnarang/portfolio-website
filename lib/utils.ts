import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Keep custom layout and type tokens overridable by component callers.
const mergeClasses = extendTailwindMerge({
  extend: {
    theme: {
      spacing: ["heading"],
      container: ["section-title", "career-title"],
      text: [
        "display-mobile",
        "display",
        "title-large",
        "title-small",
        "title-project",
        "title-job",
        "role",
        "intro",
        "body-large",
        "nav",
        "caption",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return mergeClasses(clsx(inputs));
}
