import { useState } from "react";
import type { ProjectSlug } from "@/data/projects";
import { DemoArt } from "./demo-art";
import { DEMOS } from "./demo-steps";

export function ProjectDemo({ slug }: { slug: ProjectSlug }): React.JSX.Element {
  const [turn, setTurn] = useState(0);
  const { art, title, detail, action } = DEMOS[slug](turn);
  return (
    <div className="flex flex-1 flex-col gap-3">
      <div aria-live="polite" aria-atomic="true" className="grid flex-1 content-center py-2">
        <div key={turn} className="grid gap-3 text-center text-balance motion-safe:animate-sample">
          <DemoArt art={art} coin={slug === "shared-wallet" && turn % 4 > 0} />
          <strong className="font-sans text-demo leading-[1.13] font-[640] tracking-tight">
            {title}
          </strong>
          <p className="max-w-demo justify-self-center text-mist">{detail}</p>
        </div>
      </div>
      <button className="portfolio-focus px-2" type="button" onClick={() => setTurn((t) => t + 1)}>
        {action}
      </button>
    </div>
  );
}
