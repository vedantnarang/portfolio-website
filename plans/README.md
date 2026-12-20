# Animation plans

Written by `improve-animations`. Each plan is self-contained and can be run by any agent.

| # | Plan | Severity | Status |
| --- | --- | --- | --- |
| 001 | [Card deck grows into the hero, then the terminal tile wipes open](001-deck-to-hero-intro.md) | MEDIUM | DONE |
| 002 | [Parsewave palette; hero scrubs from halftone portrait to Flickstat shot map](002-parsewave-portrait-to-shot-map.md) | MEDIUM | DONE |
| 003 | [Unwind the stack](003-unwind-stack.md) | MEDIUM | DONE |

## Execution order

1. 001 has no dependencies.
2. 002 builds on 001: the intro deck clones the new hero, so 002 copies the canvas into the clone.
3. 003 is independent of the intro and hero.
