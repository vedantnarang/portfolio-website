import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Distinguish the portfolio's text sizes from text colors when merging overrides.
const mergeClasses = extendTailwindMerge({
  extend: {
    theme: {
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
