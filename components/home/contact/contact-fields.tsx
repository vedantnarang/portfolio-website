import { useFormContext } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { LIMITS, type ContactDraft } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

const INPUT =
  "portfolio-focus w-full min-w-0 rounded-field border border-rule bg-board px-3.5 py-3.25 text-base hover:border-quiet focus-visible:border-action aria-invalid:border-action";
const FIELDS = [
  { name: "name", label: "Your name", description: "Enter your name." },
  { name: "email", label: "Your email", description: "Where Vedant can reply." },
  { name: "message", label: "Message", description: "# The first line becomes the commit title." },
] as const;

export function ContactFields({ pending }: { pending: boolean }): React.JSX.Element {
  const { control } = useFormContext<ContactDraft>();
  return (
    <div className="grid grid-cols-1 gap-x-3.5 opening:grid-cols-2">
      {FIELDS.map(({ name, label, description }) => (
        <FormField
          key={name}
          name={name}
          control={control}
          render={({ field }) => (
            <FormItem
              className={cn("min-w-0 content-start", name === "message" && "col-span-full")}
            >
              <FormLabel className="text-base">{label}</FormLabel>
              <FormControl>
                {name === "message" ? (
                  <textarea
                    {...field}
                    required
                    readOnly={pending}
                    maxLength={LIMITS.message}
                    placeholder="Hi Vedant, we’re hiring for…"
                    className={cn(INPUT, "min-h-message resize-y leading-normal")}
                  />
                ) : (
                  <input
                    {...field}
                    required
                    readOnly={pending}
                    type={name === "email" ? "email" : "text"}
                    autoComplete={name}
                    maxLength={LIMITS[name]}
                    className={INPUT}
                  />
                )}
              </FormControl>
              <FormDescription
                className={name === "message" ? "font-mono text-xs text-quiet" : "sr-only"}
              >
                {description}
              </FormDescription>
              <div className="min-h-5">
                <FormMessage role="alert" className="text-action" />
              </div>
            </FormItem>
          )}
        />
      ))}
    </div>
  );
}
