"use client";

import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";

// The native form must also work when the browser cannot reveal streamed HTML.
const ServerEditor =
  typeof window === "undefined" ? (await import("./contact-editor")).ContactEditor : null;

function createEditor() {
  let activate: () => void = () => undefined;
  const ready = new Promise<void>((resolve) => {
    activate = resolve;
  });
  const Editor = ServerEditor ?? lazy(async () => {
    await ready;
    return { default: (await import("./contact-editor")).ContactEditor };
  });
  return { Editor, activate };
}

export function DeferredEditor({ children }: { children: ReactNode }): React.JSX.Element {
  const [{ Editor, activate }] = useState(createEditor);

  useEffect(() => {
    const section = document.getElementById("contact");
    if (!section || !("IntersectionObserver" in window) || section.matches(":focus-within")) {
      activate();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          activate();
        }
      },
      { rootMargin: "800px 0px" },
    );
    section.addEventListener("focusin", activate, { once: true });
    observer.observe(section);
    return () => {
      observer.disconnect();
      section.removeEventListener("focusin", activate);
    };
  }, [activate]);

  return (
    <Suspense fallback={ServerEditor && <noscript><ServerEditor>{children}</ServerEditor></noscript>}>
      <Editor>{children}</Editor>
    </Suspense>
  );
}
