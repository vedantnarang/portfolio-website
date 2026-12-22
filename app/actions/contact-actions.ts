"use server";

import { z } from "zod";
import { contactSchema, contactTitle, LIMITS, type ContactDraft } from "@/lib/contact-schema";
import { getTemplate } from "@/lib/contact-templates";
import { sendIssueEmail } from "@/lib/email";

export type ContactResult =
  | { ok: true; id: string; name: string; title: string }
  | {
      ok: false;
      error: "invalid";
      fields: Partial<Record<keyof ContactDraft, string[]>>;
      draft: ContactDraft;
    }
  | { ok: false; error: "blocked" | "delivery"; draft: ContactDraft };

const checks = z.object({
  website: z.literal(""),
  startedAt: z.union([
    z.literal(""),
    z
      .string()
      .regex(/^\d+$/)
      .refine((value) => {
        const elapsed = Date.now() - Number(value);
        return elapsed >= 3000 && elapsed <= 86_400_000;
      }),
  ]),
});

export async function submitContact(
  _previous: ContactResult | null,
  data: FormData,
): Promise<ContactResult> {
  const read = (key: string) => {
    const value = data instanceof FormData ? data.get(key) : null;
    return typeof value === "string" ? value : "";
  };
  const raw = { name: read("name"), email: read("email"), message: read("message") };
  // Bound the draft returned to non-JavaScript forms even for malformed requests.
  const draft = {
    name: raw.name.slice(0, LIMITS.name),
    email: raw.email.slice(0, LIMITS.email),
    message: raw.message.slice(0, LIMITS.message),
  };
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, error: "invalid", fields: z.flattenError(parsed.error).fieldErrors, draft };
  }
  // An empty timestamp is the non-JS path. These checks only deter simple bots.
  if (
    !checks.safeParse({ website: data.get("website"), startedAt: data.get("startedAt") }).success
  ) {
    return { ok: false, error: "blocked", draft };
  }
  const template = getTemplate("hello");
  if (!template) return { ok: false, error: "delivery", draft };
  const { name, email, message } = parsed.data;
  const title = contactTitle(message);
  const result = await sendIssueEmail({
    template,
    title,
    contact: email,
    body: `From: ${name}\n\n${message}`,
  });
  return result.ok
    ? { ok: true, id: crypto.randomUUID(), name, title }
    : { ok: false, error: "delivery", draft };
}
