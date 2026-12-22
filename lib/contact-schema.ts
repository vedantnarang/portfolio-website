import { z } from "zod";

export const LIMITS = { name: 100, email: 254, message: 10_000 };
const singleLine = z.string().regex(/^[^\r\n\u2028\u2029]*$/, "Use a single line.");

export const contactSchema = z.object({
  name: singleLine.max(LIMITS.name, "Use up to 100 characters.").trim().min(1, "Enter your name."),
  email: singleLine
    .max(LIMITS.email, "Use up to 254 characters.")
    .trim()
    .pipe(z.email("Enter an email address like name@example.com.")),
  message: z
    .string()
    .max(LIMITS.message, "Use up to 10,000 characters.")
    .trim()
    .min(1, "Write a short message."),
});

export type ContactDraft = z.infer<typeof contactSchema>;

export function contactTitle(message: string): string {
  const first = message
    .trim()
    .split(/[\r\n\u2028\u2029]/, 1)[0]
    .trim();
  const characters = Array.from(first);
  return characters.length > 72 ? characters.slice(0, 71).join("") + "…" : first;
}
