import { useEffect, useState } from "react";
import { useWatch } from "react-hook-form";
import type { ContactResult } from "@/app/actions/contact-actions";
import { contactTitle, type ContactDraft } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";
import { ContactPanel } from "./contact-panel";
import { GraphLines, type LogRow } from "./graph-lines";

const CAREER: LogRow[] = [
  {
    id: "f",
    hash: "9e4c1a7",
    title: "feat: ship Flickstat, now 2,000+ weekly users",
    by: "Vedant · Mar 2026",
    parents: ["s"],
  },
  {
    id: "s",
    hash: "51b0d3e",
    title: "feat: join Square Yards as software development intern",
    by: "Vedant · Mar 2026",
    parents: ["g"],
  },
  {
    id: "g",
    hash: "c27f9b4",
    title: "feat: ERP internship at Grant Thornton Bharat",
    by: "Vedant · Jun 2025",
    parents: ["m"],
  },
  {
    id: "m",
    hash: "0a3d6f2",
    title: "init: start B.Tech CSE at Manipal University Jaipur",
    by: "Vedant · Oct 2022",
    parents: [],
  },
];

type Receipt = Extract<ContactResult, { ok: true }>;

export function CommitGraph({ receipt }: { receipt: Receipt | null }): React.JSX.Element {
  const [name, message] = useWatch<ContactDraft, ["name", "message"]>({
    name: ["name", "message"],
  });
  const [stage, setStage] = useState(receipt ? "inbox" : "draft");
  useEffect(() => {
    if (!receipt) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const merge = window.setTimeout(() => setStage("merge"), reduced ? 0 : 750);
    const draft = window.setTimeout(() => setStage("draft"), reduced ? 0 : 750 + 900);
    return () => {
      window.clearTimeout(merge);
      window.clearTimeout(draft);
    };
  }, [receipt]);
  const rows = [...CAREER];
  const head = receipt && stage !== "inbox" ? "merge" : "f";
  if (receipt) {
    rows.unshift({
      id: "sent",
      hash: receipt.id.slice(0, 7),
      title: receipt.title,
      by: receipt.name + " · just now",
      parents: ["f"],
    });
    if (head === "merge")
      rows.unshift({
        id: "merge",
        hash: receipt.id.slice(-7),
        title: "Merge branch 'inbox': message from " + receipt.name,
        by: "Vedant · just now",
        parents: ["f", "sent"],
      });
  }
  if (stage === "draft")
    rows.unshift({
      id: "draft",
      hash: "·······",
      title: contactTitle(message || "") || "your message goes here",
      by: (name?.trim() || "you") + " · not committed yet",
      parents: [head],
    });
  return (
    <ContactPanel title="git log --graph" branch="inbox → main">
      <div
        className="relative mt-2 mb-3.5"
        aria-label="Illustration of the message and career history"
        role="group"
      >
        <GraphLines rows={rows} />
        {rows.map((row) => (
          <div
            key={row.id}
            className={cn(
              "flex h-log-row flex-col justify-center pr-4 pl-14.5",
              receipt &&
                ["draft", "sent", "merge"].includes(row.id) &&
                "motion-safe:animate-slide-up",
            )}
          >
            <div className="flex items-center gap-2">
              <span className="hidden font-mono text-xs text-quiet cta:inline">{row.hash}</span>
              {row.id === head && (
                <span className="shrink-0 rounded bg-action px-1.5 py-1 font-mono text-xs leading-none text-on-action">
                  HEAD → main
                </span>
              )}
              {(row.id === "draft" || (stage !== "draft" && row.id === "sent")) && (
                <span className="shrink-0 rounded border border-inbox px-1.5 py-1 font-mono text-xs leading-none text-inbox">
                  inbox
                </span>
              )}
              <span
                title={row.title}
                className={cn(
                  "truncate text-helix-key font-medium",
                  row.id === "draft" && "font-normal text-tone",
                )}
              >
                {row.title}
              </span>
            </div>
            <span className="mt-0.75 truncate text-hint text-tone">{row.by}</span>
          </div>
        ))}
      </div>
    </ContactPanel>
  );
}
