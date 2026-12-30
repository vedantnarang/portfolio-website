import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { FOLDERS, type ToolFolder } from "./skills-content";

interface Props {
  isOpen: boolean;
  current: ToolFolder | null;
  onPreview: (folder: ToolFolder | null) => void;
  onSelect: (folder: ToolFolder) => void;
}

export function Subfolders({ isOpen, current, onPreview, onSelect }: Props): React.JSX.Element {
  return (
    <div
      id="tool-folders"
      inert={!isOpen}
      onPointerLeave={() => onPreview(null)}
      className={cn("absolute inset-x-0 top-0 grid grid-cols-3 gap-y-3 opening:grid-cols-6", !isOpen && "pointer-events-none")}
    >
      {FOLDERS.map((folder, index) => {
        const offset = index - (FOLDERS.length - 1) / 2;
        const pose = {
          "--stack-x": `${(1 - index % 3) * 112 + offset * 23}%`,
          "--stack-y": `${(index < 3 ? 132 : 40) + Math.abs(offset) * 6}px`,
          "--stack-wide": `${-offset * 85}%`,
          "--tilt": `${offset * 6}deg`,
          "--arc": `${offset * offset * 7}px`,
        } as CSSProperties;
        return (
          <div
            key={folder.name}
            style={pose}
            className={cn(
              "mx-auto w-11/12 origin-bottom motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-portfolio",
              isOpen
                ? "opening:translate-y-(--arc) opening:rotate-[calc(var(--tilt)/2)]"
                : "translate-x-(--stack-x) translate-y-(--stack-y) rotate-(--tilt) opening:translate-x-(--stack-wide) opening:translate-y-32",
            )}
          >
            <button
              type="button"
              aria-pressed={current === folder}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") onPreview(folder);
              }}
              onFocus={() => onPreview(folder)}
              onBlur={() => onPreview(null)}
              onClick={() => onSelect(folder)}
              className={cn(
                "relative flex h-20 w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-lg pt-3 text-xs font-semibold text-carbon shadow-file opening:h-28 opening:gap-2 opening:text-sm wide:text-base",
                "motion-safe:transition-transform motion-safe:duration-200 hover:-translate-y-1 focus-visible:-translate-y-1 aria-pressed:-translate-y-2 aria-pressed:ring-2 aria-pressed:ring-folder-ink",
                folder.color,
              )}
            >
              <span className={cn("absolute -top-1 left-0 h-4 w-2/5 rounded-t-md", folder.color)} />
              <span className="absolute inset-x-1.5 top-2 h-4 rounded-t bg-mist shadow-sm" />
              <span className={cn("absolute inset-x-0 top-3 bottom-0 rounded-lg bg-linear-to-b from-mist/40 to-transparent shadow-file", folder.color)} />
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" className="relative size-6 opening:size-8">
                <path d={folder.icon} />
              </svg>
              <span className={cn("relative motion-safe:transition-opacity", !isOpen && "opacity-0")}>{folder.name}</span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
