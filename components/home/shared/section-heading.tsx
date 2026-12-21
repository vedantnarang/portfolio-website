import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id: string;
  lead: string;
  muted: string;
  className?: string;
}

export function SectionHeading({ id, lead, muted, className }: SectionHeadingProps): React.JSX.Element {
  return (
    <h2
      id={id}
      className={cn("mb-heading max-w-section-title text-title-large text-balance", className)}
    >
      {lead} <span className="text-tone">{muted}</span>
    </h2>
  );
}
