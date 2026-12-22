import type { ReactNode } from "react";

export function ContactPanel({
  title,
  branch,
  children,
}: {
  title: string;
  branch: string;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <div className="min-w-0 overflow-hidden rounded-card border border-rule bg-raised">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule bg-raised-alt px-4 py-2.5 font-mono text-xs text-tone">
        <b className="font-medium text-chalk">{title}</b>
        <span>{branch}</span>
      </div>
      {children}
    </div>
  );
}
