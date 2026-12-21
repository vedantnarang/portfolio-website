import { CURRENT_ROLE, GRADUATION } from "@/components/home/shared/profile";

const FACTS = [
  { label: "Based in", value: "Gurugram, India" },
  { label: "Open to", value: "Remote and on-site roles" },
  { label: "Currently", value: `${CURRENT_ROLE.title}, ${CURRENT_ROLE.company}` },
  { label: GRADUATION.label, value: `${GRADUATION.date}, ${GRADUATION.university}` },
  { label: "Looking for", value: "Full-stack and backend roles" },
] as const;

export function Facts(): React.JSX.Element {
  return (
    <dl data-reveal-group data-stagger-ms="60" className="border-t border-rule">
      {FACTS.map(({ label, value }) => (
        <div
          key={label}
          className="grid grid-cols-1 gap-0.5 border-b border-rule py-3.5 text-fact wrap-anywhere opening:grid-cols-[var(--spacing-fact-label)_minmax(0,1fr)] opening:gap-3"
        >
          <dt className="text-tone">{label}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
