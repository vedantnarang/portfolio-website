"use client";

import { useActionState, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitContact, type ContactResult } from "@/app/actions/contact-actions";
import { contactSchema, type ContactDraft } from "@/lib/contact-schema";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { action } from "@/components/home/shared/action";
import { ContactFields } from "./contact-fields";
import { ContactPanel } from "./contact-panel";
import { CommitGraph } from "./commit-graph";

const EMPTY = { name: "", email: "", message: "" };

function initialErrors(result: ContactResult | null): FieldErrors<ContactDraft> {
  if (!result || result.ok || result.error !== "invalid") return {};
  return Object.fromEntries(
    Object.entries(result.fields).map(([name, messages]) => [
      name,
      { type: "server", message: messages[0] },
    ]),
  );
}

function feedback(result: ContactResult | null) {
  if (!result) return "";
  if (result.ok)
    return "Message accepted for sending. The graph is a local illustration. Nothing was published.";
  if (result.error === "invalid") return "Check the highlighted fields and try again.";
  if (result.error === "blocked")
    return "Submission blocked. Wait a few seconds and retry, or use the Email link.";
  return "Couldn’t send your message. Try again or use the Email link.";
}

export function ContactEditor({ children }: { children: ReactNode }): React.JSX.Element {
  // A native form action keeps validation and inline feedback available without JavaScript.
  const [initial, nativeAction, nativePending] = useActionState(submitContact, null);
  const [errors] = useState(() => initialErrors(initial));
  const form = useForm<ContactDraft>({
    resolver: zodResolver(contactSchema),
    defaultValues: initial && !initial.ok ? initial.draft : EMPTY,
    errors,
  });
  const [status, setStatus] = useState(() => feedback(initial));
  const [receipt, setReceipt] = useState(initial?.ok ? initial : null);
  const sending = useRef(false);
  const pending = form.formState.isSubmitting || nativePending;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    sending.current = true;
    const data = new FormData(event.currentTarget);
    return form
      .handleSubmit(
        async (values) => {
          try {
            for (const [key, value] of Object.entries(values)) data.set(key, value);
            const result = await submitContact(null, data);
            setStatus(feedback(result));
            if (result.ok) {
              form.reset(EMPTY);
              setReceipt(result);
            } else if (result.error === "invalid") {
              let first = true;
              for (const [name, messages] of Object.entries(result.fields)) {
                if (name === "name" || name === "email" || name === "message") {
                  form.setError(name, { message: messages[0] }, { shouldFocus: first });
                  first = false;
                }
              }
            }
          } catch {
            setStatus(
              "Couldn’t confirm submission. Check your connection and retry, or use the Email link.",
            );
          }
        },
        () => setStatus(""),
      )(event)
      .finally(() => {
        sending.current = false;
      });
  }

  return (
    <Form {...form}>
      <div className="grid grid-cols-1 items-start gap-contact-gap wide:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <ContactPanel title="COMMIT_EDITMSG" branch="on branch inbox">
          <form action={nativeAction} onSubmit={handleSubmit} noValidate className="p-editor">
            <input
              type="hidden"
              name="startedAt"
              ref={(node) => {
                if (node && !node.value) node.value = String(Date.now());
              }}
            />
            <label hidden>
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <ContactFields pending={pending} />
            <Button
              type="submit"
              disabled={pending}
              className={action({ className: "focus-visible:ring-action" })}
            >
              {pending ? "Sending…" : "Commit and send"}
            </Button>
            <p
              role="status"
              className="mt-4 border-t border-dashed border-rule pt-4 text-sm text-tone empty:hidden"
            >
              {pending ? "" : status}
            </p>
          </form>
        </ContactPanel>
        <div className="grid min-w-0 gap-9">
          {children}
          <CommitGraph key={receipt?.id ?? "draft"} receipt={receipt} />
        </div>
      </div>
    </Form>
  );
}
