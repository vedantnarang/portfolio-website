import type { Frame } from "./demo-steps";
import { PixelGlyph } from "./pixel-glyph";
import { cn } from "@/lib/utils";

const SIZE = "mx-auto block h-art-height w-full max-w-circuit";
export function DemoArt({ art, coin }: { art: Frame["art"]; coin: boolean }): React.JSX.Element {
  if (art === "pass")
    return (
      <svg aria-hidden="true" viewBox="0 0 190 80" className={cn(SIZE, "motion-safe:animate-pass")}>
        <rect x="5" y="2" width="180" height="76" rx="4" fill="currentColor" />
        <g className="fill-current text-screen">
          <PixelGlyph name="face" x={14} y={12} />
          <text x="82" y="27" fontSize="16">
            VISITOR
          </text>
          <text x="82" y="43" fontSize="12">
            Asha
          </text>
          <path
            stroke="currentColor"
            strokeWidth="12"
            strokeDasharray="3 1 1 2 2 1"
            d="M82 60h86"
          />
        </g>
      </svg>
    );
  return (
    <svg aria-hidden="true" viewBox="0 0 240 70" fill="none" className={SIZE}>
      <path d="M61 35h42m34 0h42" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
      <PixelGlyph name={art[0]} x={0} y={8} className="motion-safe:animate-pixel" />
      <PixelGlyph
        name={art[2]}
        x={186}
        y={8}
        className="motion-safe:animate-pixel [animation-delay:250ms]"
      />
      <g
        className={
          coin ? "motion-safe:animate-coin" : "motion-safe:animate-pixel [animation-delay:125ms]"
        }
      >
        <PixelGlyph name={art[1]} x={106.5} y={21.5} scale={1.5} />
      </g>
    </svg>
  );
}
