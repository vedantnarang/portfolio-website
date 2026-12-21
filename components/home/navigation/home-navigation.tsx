"use client";

import { useEffect, useRef, useState } from "react";
import { action } from "@/components/home/shared/action";
import { cn } from "@/lib/utils";
import { useHomeScroll } from "./use-home-scroll";

// Enable each entry when its section ships in phases 04, 06, 07, 08 and 12.
const LINKS = [
  { id: "about", label: "About", ready: false },
  { id: "experience", label: "Experience", ready: false },
  { id: "projects", label: "Projects", ready: false },
  { id: "skills", label: "Skills", ready: false },
  { id: "contact", label: "Contact", ready: false },
].filter((link) => link.ready);

export function HomeNavigation({ resume }: { resume?: string }): React.JSX.Element {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const current = useHomeScroll(panel);

  useEffect(() => {
    if (!isOpen) return;
    const button = toggle.current;
    if (!button) return;
    function close() {
      setIsOpen(false);
    }
    function handleOutside(event: Event) {
      const target = event.target;
      if (target instanceof Node && !panel.current?.contains(target) && !toggle.current?.contains(target)) {
        close();
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    // Follow the CSS breakpoint when it hides the toggle.
    const resize = new ResizeObserver(() => {
      if (!button.offsetWidth) close();
    });
    resize.observe(button);
    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("focusin", handleOutside);
    return () => {
      resize.disconnect();
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("focusin", handleOutside);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        ref={toggle}
        aria-controls="home-nav"
        aria-expanded={isOpen}
        className={action({ intent: "outline", className: "wide:hidden [@media(scripting:none)]:hidden" })}
        onClick={() => setIsOpen(!isOpen)}
      >
        Menu
      </button>
      <nav
        ref={panel}
        id="home-nav"
        aria-label="Main"
        className={cn(
          "absolute inset-x-0 top-full max-h-menu flex-col overflow-y-auto border-b border-rule bg-board px-gutter pt-2 pb-4",
          "wide:static wide:flex wide:max-h-none wide:flex-row wide:items-center wide:gap-nav-gap wide:overflow-visible wide:border-0 wide:bg-transparent wide:p-0",
          isOpen ? "flex" : "hidden [@media(scripting:none)]:flex",
        )}
      >
        {LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={current === id ? "location" : undefined}
            onClick={() => setIsOpen(false)}
            className="portfolio-focus relative flex min-h-hit items-center border-b border-rule-soft py-3 text-brand font-medium text-tone hover:text-chalk aria-[current=location]:text-chalk wide:border-0 wide:py-0 wide:text-nav wide:aria-[current=location]:after:absolute wide:aria-[current=location]:after:bottom-0 wide:aria-[current=location]:after:left-1/2 wide:aria-[current=location]:after:size-1 wide:aria-[current=location]:after:-translate-x-1/2 wide:aria-[current=location]:after:rounded-full wide:aria-[current=location]:after:bg-action"
          >
            {label}
          </a>
        ))}
        {resume && (
          <a
            download
            href={resume}
            className={action({ className: "not-first:mt-3.5 wide:not-first:mt-0" })}
            onClick={() => setIsOpen(false)}
          >
            Download resume
          </a>
        )}
      </nav>
    </>
  );
}
