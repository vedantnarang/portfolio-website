# 001 — Replace the hero intro with a card deck that grows into the hero, then wipe the terminal tile open

- **Status**: DONE (executed and reviewed 2026-12-03; headless-Chrome frame captures at 1280/375/320px)
- **Commit**: 10cd6a1 (the target file is untracked; line numbers below are from the working copy on 2026-12-03)
- **Severity**: MEDIUM
- **Category**: Missed opportunities (first-load delight moment), Easing & duration
- **Estimated scope**: 1 file, 3 edits (~15 lines CSS, 1 line markup, ~95 lines JS replacing ~45)

Target file (note the comma and spaces in the name; quote it in every shell command):

`Vedant Narang, backend-focused full-stack developer.html` (repo root)

## Problem

The page currently opens with a full-screen dark surface that shrinks straight into the small
`.hero-terminal` tile in the heading. The owner wants the first-load sequence used on ochi.design,
which goes like this:

1. A dark screen holds a **scaled-down card showing the hero** (75% size), with two "back cards"
   fanned out behind it to the right, and a `00%` → `100%` counter.
2. The card **grows to full size and becomes the hero**; the overlay fades away.
3. In the heading, a **small block wipes open left to right** while the words on that line slide
   right to make room.

Measured from ochi.design's GSAP bundle and CSS (reference only; values below are adapted):
- card: starts `scale(.75)`, `y: innerHeight/4`, `opacity: 0`; rises in 0.5s; back cards slide
  `x: 25px` / `x: 45px` with `scale(.9)` / `scale(.8)`, `transform-origin: right`, over 1.25s `power3.out`;
  then `scale: 1` over 0.75s `power2.inOut`; then the overlay fades out.
- heading pill: `clip-path` wipe from zero width plus `translateX` of the line's text,
  1.2s `cubic-bezier(.86,0,.07,.995)`.

This page already has the perfect element for step 3: the dark `>_` terminal tile at the start of
the second heading line. It only needs a different on-load sequence.

Current code, all three places:

```css
/* line 96-98 — current */
.intro-surface,.intro-glyph{position:fixed;left:0;top:0;pointer-events:none;z-index:120}
.intro-surface{width:100%;height:100%;background:var(--term);transform-origin:0 0}
.intro-glyph{margin:0;transform-origin:center}
```

```html
<!-- line 442 — current -->
      <span class="ln tone"><span class="ln-i"><span class="hero-terminal" aria-hidden="true"><span class="prompt-glyph">&gt;</span></span>full-stack developer.</span></span>
```

```html
<!-- lines 463-508 — current (the whole inline <script> right after </section> of .hero) -->
  <script>
  (() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const navigation = performance.getEntriesByType('navigation')[0];
    if (location.hash || reduced.matches || scrollY || navigation?.type === 'back_forward' || !Element.prototype.animate) return;

    const tile = document.querySelector('.hero-terminal');
    ...                                  (surface + cursor clone, two WAAPI animations)
    settle.onfinish = finish;
  })();
  </script>
```

## Target

Timeline (ms from when fonts are ready). Every value is final; do not tune.

| t (ms) | What | Duration | Easing |
| --- | --- | --- | --- |
| 0 → 500 | deck rises `translateY(25vh) scale(.75)` → `translateY(0) scale(.75)`, opacity 0 → 1 | 500 | `cubic-bezier(.23,1,.32,1)` |
| 500 → 1300 | near card `translateX(0)`→`translateX(25px)` at `scale(.9)`; far card →`translateX(45px)` at `scale(.8)`; both opacity 0 → 1 | 800 | `cubic-bezier(.23,1,.32,1)` |
| 0 → 1300 | counter `00%` → `100%` (rAF, linear) | 1300 | linear |
| 1300 → 1450 | hold at 100% | 150 | — |
| 1450 → 2150 | deck `scale(.75)` → `scale(1)` (the card becomes the hero) | 700 | `cubic-bezier(.77,0,.175,1)` |
| 1450 → 1700 | counter row fades out | 250 | `cubic-bezier(.23,1,.32,1)` |
| 2150 → 2450 | whole overlay opacity 1 → 0, reveals the identical real hero (header fades in) | 300 | `cubic-bezier(.23,1,.32,1)` |
| 2550 → 3550 | tile `clip-path: inset(0 100% 0 0)` → `inset(0 0% 0 0)`; words on the tile's line `translateX(-1.52em)` → `none` | 1000 (100 delay) | `cubic-bezier(.77,0,.175,1)` |

Why these curves: entering and fading use the strong ease-out `cubic-bezier(.23,1,.32,1)`;
on-screen morphs (the grow, the wipe and slide) use the strong ease-in-out `cubic-bezier(.77,0,.175,1)`,
which is the same family as the curve this script already uses (`cubic-bezier(.76,0,.18,1)`).
`1.52em` = tile width `1.38em` + tile `margin-right .14em` (line 93), so the words start exactly
where the tile will be and finish in their natural place.

Rules carried over unchanged from the current script:
- Skip entirely on: deep link (`location.hash`), reduced motion, page already scrolled,
  back/forward navigation, no WAAPI.
- Any `resize`, `scroll`, `pointerdown`, `keydown`, `pagehide`, `hashchange`, or a reduced-motion
  change ends the intro immediately and leaves the hero in its final state.
- Animations use WAAPI (`Element.animate`), not anime.js: this script runs before the anime.js
  `<script src>` at the end of `<body>` has loaded.

## Repo conventions to follow

- Single-file page: CSS lives in the one `<style>` block, minified one-rule-per-line style
  (`.sel{prop:val;prop:val}`); use the existing palette tokens only (`--term`, `--board`, `--line`,
  `--dim`, `--mist`, `--mono`, `--sans`). No hex values in new rules.
- Exemplar to imitate for the JS shape: the current intro script (lines 463-508): an IIFE with
  `const`, the same early-return guard, `AbortController`-scoped listeners, `Element.animate` with
  `fill`, and an idempotent `finish()`.

## Steps

### Step 1 — CSS: replace lines 96-98

Replace exactly these three lines:

```css
.intro-surface,.intro-glyph{position:fixed;left:0;top:0;pointer-events:none;z-index:120}
.intro-surface{width:100%;height:100%;background:var(--term);transform-origin:0 0}
.intro-glyph{margin:0;transform-origin:center}
```

with:

```css
/* first-load intro: a card deck grows into the hero, then the terminal tile wipes open */
.hw{display:inline-block}
.intro-pending .hero-terminal{clip-path:inset(0 100% 0 0)}
.intro-pending .hw-shift{transform:translateX(-1.52em)}
.intro{position:fixed;inset:0;z-index:120;overflow:hidden;pointer-events:none;background:var(--term)}
.intro-deck,.intro-card,.intro-face{position:absolute;inset:0}
.intro-deck{opacity:0;transform:translateY(25vh) scale(.75)}
.intro-card{border-radius:16px;opacity:0;transform-origin:100% 50%}
.intro-card.near{background:var(--line);transform:scale(.9)}
.intro-card.far{background:var(--dim);transform:scale(.8)}
.intro-face{overflow:hidden;border-radius:16px;background:var(--board);padding-top:env(safe-area-inset-top,0px)}
.intro-meter{position:absolute;left:12.5%;right:12.5%;bottom:0;height:12.5%;display:flex;align-items:center;justify-content:space-between;gap:16px;font:400 .8rem/1 var(--mono);color:var(--dim)}
.intro-meter b{font:600 clamp(1.4rem,3vw,2.4rem)/1 var(--sans);letter-spacing:-.04em;color:var(--mist);font-variant-numeric:tabular-nums}
```

Leave lines 91-95 (`.ln`, `.ln-i`, `.hero-terminal`, `.prompt-glyph`) untouched.

### Step 2 — Markup: wrap the two words on line 442

Replace line 442:

```html
      <span class="ln tone"><span class="ln-i"><span class="hero-terminal" aria-hidden="true"><span class="prompt-glyph">&gt;</span></span>full-stack developer.</span></span>
```

with:

```html
      <span class="ln tone"><span class="ln-i"><span class="hero-terminal" aria-hidden="true"><span class="prompt-glyph">&gt;</span></span><span class="hw">full-stack</span> <span class="hw">developer.</span></span></span>
```

Keep the single space between the two `.hw` spans: it is the line-break opportunity on narrow
screens, where "developer." wraps to its own line. Transforms need `inline-block`, which is why
each word gets its own span instead of one span around both words.

### Step 3 — JS: replace the whole intro `<script>` (lines 463-508)

Replace everything from the `  <script>` on line 463 through the `  </script>` on line 508
(inclusive; it is the script directly after `</div></section>` of the hero and directly before
`<section class="sec sand" id="about">`) with:

```html
  <script>
  /* First-load intro. A dark screen holds a 75% card deck showing a copy of the hero; the deck
     rises, fans out while a counter runs, then grows into the real hero and the overlay fades.
     After that the terminal tile wipes open left to right and the words on its line slide over.
     Skipped on deep links, back/forward, reduced motion or an already-scrolled page; any input
     ends it immediately in the final state. */
  (() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const navigation = performance.getEntriesByType('navigation')[0];
    if (location.hash || reduced.matches || scrollY || navigation?.type === 'back_forward' || !Element.prototype.animate) return;

    const root = document.documentElement;
    const hero = document.querySelector('.hero');
    const tile = hero?.querySelector('.hero-terminal');
    const words = hero ? [...hero.querySelectorAll('.hw')] : [];
    if (!tile || !words.length) return;

    const EASE_OUT = 'cubic-bezier(.23,1,.32,1)';
    const EASE_IN_OUT = 'cubic-bezier(.77,0,.175,1)';
    const RISE = 500, FAN = 800, HOLD = 150, GROW = 700, FADE = 300, BEAT = 100, WIPE = 1000;
    const GROW_AT = RISE + FAN + HOLD;
    const DECK_TOTAL = GROW_AT + GROW;

    root.classList.add('intro-pending');
    const intro = document.createElement('div');
    intro.className = 'intro';
    intro.setAttribute('aria-hidden', 'true');
    intro.innerHTML =
      '<div class="intro-meter"><span>loading portfolio</span><b>00%</b></div>' +
      '<div class="intro-deck"><div class="intro-card far"></div><div class="intro-card near"></div><div class="intro-face"></div></div>';
    document.body.append(intro);
    const meter = intro.querySelector('.intro-meter');
    const count = meter.querySelector('b');
    const deck = intro.querySelector('.intro-deck');
    const far = intro.querySelector('.intro-card.far');
    const near = intro.querySelector('.intro-card.near');
    const face = intro.querySelector('.intro-face');

    const running = [];
    const listeners = new AbortController();
    let done = false;
    let frame = 0;

    function play(el, keyframes, timing) {
      const animation = el.animate(keyframes, { fill: 'both', ...timing });
      running.push(animation);
      return animation;
    }

    function finish() {
      if (done) return;
      done = true;
      listeners.abort();
      cancelAnimationFrame(frame);
      for (const animation of running) animation.cancel();
      intro.remove();
      root.classList.remove('intro-pending');
    }
    for (const event of ['resize', 'scroll', 'pointerdown', 'keydown', 'pagehide', 'hashchange']) {
      window.addEventListener(event, finish, { passive: true, signal: listeners.signal });
    }
    reduced.addEventListener('change', finish, { signal: listeners.signal });

    function reveal() {
      intro.remove();
      root.classList.remove('intro-pending');
      const timing = { duration: WIPE, delay: BEAT, easing: EASE_IN_OUT, fill: 'backwards' };
      const wipe = play(tile, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], timing);
      for (const word of words) {
        if (word.classList.contains('hw-shift')) {
          play(word, [{ transform: 'translateX(-1.52em)' }, { transform: 'none' }], timing);
        }
      }
      wipe.onfinish = finish;
    }

    function start() {
      if (done) return;
      const lineTop = words[0].getBoundingClientRect().top;
      for (const word of words) {
        if (Math.abs(word.getBoundingClientRect().top - lineTop) < 2) word.classList.add('hw-shift');
      }
      const copy = hero.cloneNode(true);
      copy.removeAttribute('id');
      for (const node of copy.querySelectorAll('[id]')) node.removeAttribute('id');
      copy.inert = true;
      face.append(copy);

      const rise = play(deck, [
        { offset: 0, opacity: 0, transform: 'translateY(25vh) scale(.75)', easing: EASE_OUT },
        { offset: RISE / DECK_TOTAL, opacity: 1, transform: 'translateY(0) scale(.75)' },
        { offset: GROW_AT / DECK_TOTAL, opacity: 1, transform: 'translateY(0) scale(.75)', easing: EASE_IN_OUT },
        { offset: 1, opacity: 1, transform: 'translateY(0) scale(1)' }
      ], { duration: DECK_TOTAL });
      const tick = () => {
        const progress = Math.min(1, (rise.currentTime ?? 0) / (RISE + FAN));
        count.textContent = String(Math.round(progress * 100)).padStart(2, '0') + '%';
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
      play(near, [
        { opacity: 0, transform: 'translateX(0) scale(.9)' },
        { opacity: 1, transform: 'translateX(25px) scale(.9)' }
      ], { duration: FAN, delay: RISE, easing: EASE_OUT });
      play(far, [
        { opacity: 0, transform: 'translateX(0) scale(.8)' },
        { opacity: 1, transform: 'translateX(45px) scale(.8)' }
      ], { duration: FAN, delay: RISE, easing: EASE_OUT });
      play(meter, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, delay: GROW_AT, easing: EASE_OUT });
      play(intro, [{ opacity: 1 }, { opacity: 0 }], { duration: FADE, delay: DECK_TOTAL, easing: EASE_OUT }).onfinish = reveal;
    }

    const fontsLoaded = document.fonts
      ? Promise.all([document.fonts.load('600 1em "General Sans"'), document.fonts.ready])
      : Promise.resolve();
    Promise.race([fontsLoaded, new Promise(resolve => setTimeout(resolve, 800))]).then(start, start);
  })();
  </script>
```

Notes for the executor (do not change these behaviours):
- The deck uses ONE animation with per-keyframe `easing` (rise, hold, grow). Do not split it
  into separate animations on the same element: with `fill: 'both'` a later delayed animation
  would apply its first keyframe during its delay and override the rise.
- `.hw-shift` classes must be added BEFORE `hero.cloneNode(true)` so the copy inside the card
  matches the real hero pixel for pixel.
- The counter reads the deck animation's `currentTime`, not `performance.now()`, so it stays in
  sync with the cards when the timeline is slowed (DevTools Animations panel) or throttled.
  (Revision 2026-12-03: the first version used `performance.now()` and stalled at `00%` under
  a 10% playback rate.)
- The tile and the words use the same duration, delay and curve so the gap between them grows
  evenly and they never overlap.

## Boundaries

- Edit ONLY `Vedant Narang, backend-focused full-stack developer.html`. Do NOT touch
  `Hero color options · Vedant Narang.html` or anything under `src/`.
- Do NOT change lines 91-95 or any other CSS rule, the page-transition (`.tv`) code, `scrollFx`,
  `headings()`, or the anime.js script.
- Do NOT add dependencies, external fonts, or images.
- Do NOT reformat the file; it contains two ~50KB base64 font lines (11 and 18) that must stay
  byte-identical.
- If any "current" excerpt above does not match what you find, STOP and report instead of improvising.

## Verification

- **Mechanical**:
  - `grep -c "intro-surface\|intro-glyph" "<file>"` → `0`.
  - `grep -c 'class="hw"' "<file>"` → `1` (one line containing both spans).
  - Extract the inline intro script and syntax-check it: `node --check` on the extracted JS → no errors.
  - Open the file in Chrome: the console shows no errors on load.
- **Feel check** (Chrome, hard reload with the page scrolled to top and no `#hash` in the URL):
  - First paint is the dark screen with `loading portfolio … 00%` along the bottom; there is never a
    flash of the hero before the dark screen.
  - The card rises from below and fades in at 75% size, showing the hero copy; two back cards
    peek out on the right, the far one darker and further out.
  - Counter reaches `100%` and holds briefly; then the card grows to fill the screen with no jump:
    the heading in the card lands exactly where the real heading is.
  - The overlay fades; the header appears; nothing in the hero moves or reflows at that moment.
  - The terminal tile then opens left to right while "full-stack developer." slides right; at no
    frame does the tile overlap the word.
  - DevTools → Animations panel → set playback to 10%, reload, and confirm the above in slow motion,
    especially the grow-to-hero handoff and the gap between tile and word.
  - Click or press a key mid-intro: the overlay vanishes immediately and the hero is in its final
    state (tile visible, words in place).
  - Rendering panel → emulate `prefers-reduced-motion: reduce` → reload: no overlay, tile visible.
  - Load with `#projects` in the URL: no overlay.
  - Device toolbar at 320px and 375px: the deck fits, the back cards stay on screen, and
    "developer." on the second line does NOT slide (only words on the tile's line move).
- **Done when**: all feel checks above hold at 320px, 768px and 1280px, with no console errors.
