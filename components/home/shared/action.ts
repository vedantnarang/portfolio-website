import { cva } from "class-variance-authority";

export const action = cva(
  "portfolio-focus inline-flex min-h-hit items-center justify-center gap-2 rounded-button border px-3.5 py-1.5 text-sm font-medium motion-safe:active:scale-97",
  {
    variants: {
      intent: {
        primary: "border-primary bg-primary text-on-primary hover:opacity-85",
        outline: "border-action text-chalk hover:bg-action hover:text-on-action",
      },
    },
    defaultVariants: { intent: "primary" },
  },
);
