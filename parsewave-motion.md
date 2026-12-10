# Portfolio motion study

## What the reference does

Two green halftone hands reach in from opposite edges of a warm white field. A single dark square sits in the gap between the fingertips. At a distance you see a gesture. Up close you see individual marks. Small corner labels identify the model and human sides. The large black headline and solid black action sit outside the illustration, so neither competes with the point of contact. [Parsewave homepage](https://parsewave.ai/)

Scrolling down exposes a nearly black section beneath the rounded lower edge of the light hero. Partway through the transition, the light panel still covers part of the incoming heading. Farther down, the navigation adopts the dark surface. The histogram repeats the hero’s square marks at a smaller scale. Its brightest lime columns identify the accepted range, while surrounding columns remain subdued. The chart’s task marker changes between views. This visual continuity makes the chart feel like the destination of the opening gesture. [Calibration section](https://parsewave.ai/#calibration)

## Palette for the portfolio

These are proposed working values. The existing portfolio design system lives in [design.md](./design.md). Scope this treatment to the homepage story so issue states and diff colours retain their established meanings.

| Proposed semantic role | Value | Placement |
|---|---|---|
| Paper | `#F2F1EB` | Light hero, text on ink |
| Ink | `#10110E` | Headline, primary button, project chapter background |
| Raised ink | `#191C16` | Chart or project preview on the dark chapter |
| Print green | `#496C21` | Dense portrait dots and small labels on paper |
| Signal lime | `#C2F34B` | Selected data series, focus on dark surfaces, one highlighted number |

Use ink text on lime for a highlight on paper. Give focus on paper a dark green outline. Use Inter for the introduction and project title, and JetBrains Mono for units, coordinates and captions. A one-pixel rule and generous empty space around the illustration do more here than a glow on every accent.

## Proposed sequence for Vedant’s homepage

Use a portrait dissolving into a Flickstat shot map. The visitor first meets the developer, then sees a recognizable piece of his work. Prepare a high-contrast portrait and a shot map from one actual match. Pick out a single shot and label it with its real match context. Decorative transition dots disappear before the chart becomes readable, so the settled graphic represents actual shots.

| Progress through the hero transition | Picture | Reading and interaction |
|---|---|---|
| 0–20% | Hold the portrait in dark green halftone on paper. Keep the eye and jaw contours dense enough to read at thumbnail size. | Name, role and project link are present on first paint. |
| 20–55% | Starting at one cheek, progressively release groups of dots. Points destined for shots travel toward their pitch coordinates. Remaining portrait dots fade in place. | Keep the artwork frame still. The eye can follow a point without chasing a moving camera. |
| 55–85% | Bring in pitch lines behind the arriving points. Lift the paper panel to expose ink underneath. Change point colour to lime as the dark surface reaches the plot. | Align the preview to the same horizontal inset as the portrait. Hold the project heading clear of the moving edge. |
| 85–100% | Settle the points, highlight one shot and release the scene into normal flow. | Show the shot caption and Flickstat case-study link. Subsequent projects scroll normally. |

### How to build the handoff

1. Render the heading, links and a sized static illustration on the server. Put the artwork in a shared frame with a consistent aspect ratio. Keep its portrait and pitch coordinates in the same normalized space.
2. On desktop, start with a 170svh section containing a 100svh sticky stage. The extra 70svh is the scroll distance available for the transition. Place the ink layer underneath and the paper layer above with roughly 24px lower corner radii. Keep text in semantic document order and interactive links outside clipped artwork.
3. Use the existing scoped GSAP setup in [lib/gsap.ts](./lib/gsap.ts). Map section progress directly to one reversible timeline, from the section top meeting the viewport top to its bottom meeting the viewport bottom. Keep native wheel, touch and keyboard scrolling. The perceived smoothness comes from a continuous position mapping and overlapping surfaces.
4. Precompute a stable point pairing once. For each moving point, interpolate from portrait to pitch using its local progress after a small stagger based on horizontal position. Draw the decorative field on one canvas. Move the paper with a transform and crossfade the captions with opacity. Redraw only when progress or frame size changes. Reverse scrolling should retrace the same points.
5. Keep the existing [RevealProvider](./components/motion/reveal-provider.tsx) for independent below-fold reveals. Give the scrubbed scene its own scope so two animations never write the same transform. The progress ranges above are prototype settings, independent of Parsewave’s timing or rendering technology.

### Small screens and reduced motion

At 320px, stack the introduction, portrait and project preview in reading order. Use a short crossfade as the preview enters and let each section take its natural height. A long pinned scene can bury the case-study link on a short phone. Under reduced motion, show the still portrait and completed shot map with a plain section boundary. Give the map a text summary and hide the decorative point layer from assistive technology.

### Prototype acceptance checks

- At 320, 768 and 1280px, check that the face reads, the highlighted shot has a legible caption, and the rounded panel never strands a heading behind it.
- Drag the scrollbar, reverse halfway, press Page Down and follow the project anchor. Each path should land on a readable scene with the link reachable by keyboard.
- Reload halfway down and repeat with reduced motion and JavaScript disabled. The introduction and case study should both be accessible immediately.
- Profile the transition on a phone. If frames drop, first lower the decorative point count and canvas resolution. Preserve every real shot in the final plot.
