"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { FOLDERS, type ToolFolder } from "./skills-content";
import { Subfolders } from "./subfolders";

const TOOL_COUNT = FOLDERS.reduce((sum, folder) => sum + folder.tools.length, 0);

export function FolderBrowser({ sheets }: { sheets: React.ReactNode[] }): React.JSX.Element {
  const trigger = useRef<HTMLButtonElement>(null);
  const [isPreview, setPreview] = useState(false);
  const [isPinned, setPinned] = useState(false);
  const [selected, setSelected] = useState<ToolFolder | null>(null);
  const [hovered, setHovered] = useState<ToolFolder | null>(null);
  const isOpen = isPreview || isPinned;
  const current = isOpen ? hovered ?? selected : null;

  function handleClose() {
    setPinned(false);
    setPreview(false);
    setSelected(null);
    setHovered(null);
  }

  function handleSelect(folder: ToolFolder) {
    setSelected(folder);
    setPinned(true);
  }

  return (
    <div
      className="relative mx-auto h-106 max-w-files text-folder-ink opening:h-112"
      onPointerLeave={() => setPreview(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          handleClose();
          trigger.current?.focus();
        }
      }}
    >
      <button
        type="button"
        ref={trigger}
        aria-expanded={isOpen}
        aria-controls="tool-folders"
        aria-label={isPinned ? "Close tools folder" : "Open tools folder"}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setPreview(true);
        }}
        onClick={() => isPinned ? handleClose() : setPinned(true)}
        className="absolute inset-x-0 bottom-0 mx-auto h-80 w-full max-w-folder cursor-pointer rounded-3xl opening:h-88"
      >
        <span aria-hidden="true" className="absolute inset-x-2 bottom-0 h-60 rounded-2xl bg-folder-back shadow-folder">
          <span className="absolute -top-5 left-0 h-10 w-2/5 rounded-t-2xl bg-folder-back" />
          <span className="absolute inset-x-2 top-3 bottom-2 rounded-xl bg-folder-edge shadow-file" />
        </span>
      </button>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto h-56 max-w-folder perspective-distant opening:h-60">
        <div
          aria-live="polite"
          aria-atomic="true"
          className={cn(
            "absolute inset-x-3 bottom-14 h-44 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-portfolio cta:inset-x-6",
            !current && "translate-y-12",
          )}
        >
          {current && sheets[FOLDERS.indexOf(current)]}
        </div>
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 origin-bottom rounded-2xl bg-linear-to-b from-folder-edge via-wallet to-folder-face shadow-folder",
            "motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-portfolio",
            isOpen ? "-rotate-x-25" : "-rotate-x-6",
            current && "scale-y-25",
          )}
        />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-52 flex-col justify-between p-5 cta:px-7 opening:h-56">
          <span className={cn("flex items-center justify-between gap-2", current && "mt-auto")}>
            <span className="font-mono text-sm font-medium">{current ? `~/tools/${current.name.toLowerCase()}` : "~/tools"}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
              <path d="M4 12h16" />
              {!isPinned && <path d="M12 4v16" />}
            </svg>
          </span>
          {!current && (
            <span>
              <span className="block text-3xl font-semibold tracking-tight cta:text-4xl">
                {isOpen ? "Choose a folder" : "Open folder"}
              </span>
              <span className="mt-1 block text-sm">{FOLDERS.length} folders · {TOOL_COUNT} tools</span>
            </span>
          )}
        </div>
      </div>
      <Subfolders isOpen={isOpen} current={current} onPreview={setHovered} onSelect={handleSelect} />
    </div>
  );
}
