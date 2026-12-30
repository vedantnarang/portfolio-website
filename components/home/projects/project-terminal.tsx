import { useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Project } from "@/data/projects";
import { site } from "@/data/site";
import { parseCommand } from "./commands";

const SHORTCUTS = ["ls", "next", "help", "clear"];
const LOG_LIMIT = 60;

export function ProjectTerminal({
  projects,
  active,
  onLoad,
  visible,
}: {
  projects: readonly Project[];
  active: Project;
  onLoad: (project: Project) => void;
  visible: boolean;
}): React.JSX.Element {
  const [lines, setLines] = useState([
    { id: 0, text: "Type help for commands or read for the case study." },
  ]);
  const router = useRouter();
  const nextId = useRef(1);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    if (visible && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [lines, visible]);

  function run(raw: string) {
    const intent = parseCommand(raw, projects, active);
    if (intent.kind === "empty") return;
    if (intent.kind === "clear") {
      setLines([]);
      return;
    }
    const output = [`❯ ${raw}`];
    switch (intent.kind) {
      case "read":
        output.push(`✓ Opening the ${active.name} case study.`);
        const request = new CustomEvent("portfolio:navigate", { detail: intent.href, cancelable: true });
        if (window.dispatchEvent(request)) router.push(intent.href);
        break;
      case "print":
        output.push(...intent.lines);
        break;
      case "load":
        onLoad(intent.project);
        output.push(`✓ ${intent.project.name} loaded`);
        break;
      case "contact":
        if (document.getElementById("contact")) {
          output.push("✓ Jumping to the contact form.");
          window.location.hash = "contact";
        } else output.push(`Email Vedant at ${site.email}`);
        break;
    }
    const entries = output.map((text) => ({ id: nextId.current++, text }));
    setLines((previous) => [...previous, ...entries].slice(-LOG_LIMIT));
  }

  return (
    <div hidden={!visible} className="flex min-h-0 flex-1 flex-col gap-3">
      <div
        role="log"
        tabIndex={0}
        aria-label="Terminal output"
        ref={log}
        className="portfolio-focus min-h-16 flex-1 overflow-auto pt-1.5 wrap-anywhere whitespace-pre-wrap text-mist [scrollbar-color:var(--disk)_var(--color-screen)]"
      >
        {lines.map(({ id, text: line }) => (
          <div
            key={id}
            className={line.startsWith("❯") || line.startsWith("✓") ? "text-phosphor" : undefined}
          >
            {line}
          </div>
        ))}
      </div>
      <form
        autoComplete="off"
        className="flex items-center gap-2 border-t border-steel pt-2.5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!input.current) return;
          run(input.current.value);
          input.current.value = "";
        }}
      >
        <label htmlFor="project-command">
          &gt;_<span className="sr-only"> Project command</span>
        </label>
        <input
          ref={input}
          id="project-command"
          maxLength={120}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="Type help"
          className="portfolio-focus min-h-hit w-0 flex-1 text-base text-mist placeholder:text-tone"
        />
        <button className="portfolio-focus min-w-hit px-2" type="submit">
          Run
        </button>
      </form>
      <div className="flex gap-2 compact-tv:gap-1">
        {SHORTCUTS.map((command) => (
          <button
            type="button"
            key={command}
            className="portfolio-focus min-w-hit flex-1 px-2 compact-tv:px-0.75"
            onClick={() => run(command)}
          >
            {command}
          </button>
        ))}
      </div>
    </div>
  );
}
