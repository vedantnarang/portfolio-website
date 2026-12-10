# 002 — Re-skin the page in the Parsewave palette and scrub the hero from halftone portrait to Flickstat shot map

- **Status**: DONE (executed on branch `parsewave-portfolio-motion`, uncommitted)
- **Commit**: d9764a4
- **Severity**: MEDIUM
- **Category**: Missed opportunities (the hero → work handoff), Cohesion & tokens, Accessibility
- **Estimated scope**: 1 file — tokens + fonts, ~90 lines CSS, hero markup rewrite, ~230 lines of new JS, small edits to existing reveals

Target file (comma and spaces in the name; quote it in every shell command):
`Vedant Narang, backend-focused full-stack developer.html` (repo root). Source brief: `parsewave-motion.md`.

## Problem

The hero is a static block of text followed by a "now" strip linking to Flickstat. The visitor meets
the developer and is then *told* about the work; nothing shows it. The palette (paper + vermilion,
General Sans + Gambetta) shares nothing with the motion study, so a scrubbed scene dropped into
it would read as a foreign object.

## Target

### Tokens (keep the old role names so every existing rule follows)

| Role | Paper (`:root`) | Ink (`.dark`) | Sand (`.sand`) |
|---|---|---|---|
| `--board` | `#F2F1EB` paper | `#10110E` ink | `#E8E7DE` |
| `--raise` / `--raise2` | `#F8F7F2` / `#E5E4DA` | `#191C16` raised ink / `#23271F` | `#F2F1EB` / `#DAD9CE` |
| `--chalk` (text) | `#10110E` | `#F2F1EB` | inherit |
| `--electric` / `--lime` (accent) | `#496C21` print green | `#C2F34B` signal lime | `#42621D` |
| `--accent-ink` (text on accent) | `#F2F1EB` | `#10110E` | inherit |
| new `--signal` | `#C2F34B` everywhere — ink text on it, never paper text |

Primary action = solid inverse of the surface (ink on paper, paper on ink). Lime is reserved for the
selected data series, focus on ink, and one highlighted number. Fonts: Inter 400–800 (all text) and
JetBrains Mono 400–600 (units, coordinates, captions, code), both self-embedded as woff2 data URLs.

### Easing tokens

```css
--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
```

### Scene (desktop: `min-width: 961px` and `min-height: 600px`, no reduced motion → `html.pin`)

- `.story` is `170svh`; `.stage` is `position: sticky; top: 0; height: 100svh`.
- Three absolutely stacked layers sharing one grid (`minmax(0,1fr) var(--fw)`, `--fw: min(62svh, 40vw, 560px)`):
  `.ink` (z 0, `.dark`, Flickstat heading + case-study link + map labels), `.paper` (z 1, rounded
  lower corners 24px, headline + intro + CTAs + portrait labels), `.fx` (z 2, `pointer-events: none`,
  the single canvas). Frames align because the grid is identical.
- Progress `p = clamp(-storyRect.top / (storyRect.height - innerHeight), 0, 1)` — native scroll only.

| p | Canvas | DOM |
|---|---|---|
| 0–0.20 | 64×64 square-mark halftone in print green | first paint: name, role, CTAs |
| 0.20–0.57 | decorative marks fade + shrink, delay = 0.20 + 0.25 × distance from the cheek seed (0.30, 0.62) over 0.12 | portrait labels fade 0.25→0.45 |
| 0.20–0.66 | 17 carrier marks travel to pitch coordinates: start 0.20 + 0.16 × x, duration 0.30, `easeInOutCubic`, slight arc | — |
| 0.55–0.85 | pitch lines fade in 0.55→0.75; marks below the paper edge turn lime | paper `translateY(-lift × 100%)`, lift = `easeInOutCubic((p − .55) / .30)`; map labels 0.60→0.75; heading 0.70→0.80 |
| 0.85–1 | highlight ring + elbow leader line 0.86→0.96, other shots fall to 65% | caption + CTAs 0.86→0.95 |

Redraw only when `p` or the frame size changes. Reverse scroll retraces the same marks (pairing is
computed once from a fixed 64×64 grid, independent of viewport size).

### Small screens, reduced motion, no JS

No pin: paper (intro, portrait) then ink (Flickstat heading, copy, settled map) in reading order.
The map canvas crossfades in (opacity, 500ms `--ease-out`) when it enters view. Reduced motion /
no JS: still portrait + completed map, map has a visually hidden text summary, canvases are `aria-hidden`.

### Continuity

- Sections reorder to story → projects (dark, continuous with the ink layer) → about → experience → skills → certs → contact; nav order follows.
- The header adopts ink tokens whenever the surface under it is `.dark` (hit-tested per scroll frame).
- The GitHub graph cells become square marks (`border-radius: 1px`) on the green ramp.
- Workspace sticky notes become flat signal-lime mono labels (no rotation, no shadow, no `easeOutBack`).

## Boundaries

- The scrubbed scene owns `.paper`/`.ink`/canvas transforms. Remove the old hero `h1` scroll drift so two animations never write the same property.
- Do not add dependencies. anime.js stays for the below-fold reveals only.
- Portrait and match data are user assets. Ship the halftone with a "VN" monogram source and a
  `PORTRAIT_SRC` hook; label the shot data as a sample in visible copy.

## Verification

- At 320, 768 and 1280px: the halftone reads, the highlighted shot's caption is legible, the paper edge never strands a heading.
- Drag the scrollbar, reverse halfway, Page Down, follow `#flickstat` and `#projects`: every landing is a readable scene; Tab into the hidden layer scrolls the scene to the layer that owns the focus.
- Reload halfway down; repeat with reduced motion and with JavaScript disabled.
- DevTools Performance on a 4× CPU throttle: scrubbing stays under 16ms per frame. If not, lower N before touching the 17 real shots.
- **Done when**: all of the above hold and the console is clean.
