export function startCrt(root: HTMLElement, screen: HTMLElement, path: string): {
  flash: Animation;
  cover: () => void;
  reveal: (done: () => void) => void;
  dispose: () => void;
} {
  const [panels, line, dot, label] = Array.from(screen.children);
  const animations: Animation[] = [];
  function play(element: Element, frames: Keyframe[], duration: number, delay = 0) {
    const animation = element.animate(frames, { duration, delay, fill: "both" });
    animations.push(animation);
    return animation;
  }

  screen.hidden = false;
  root.setAttribute("data-switching", "");
  const command = label.querySelector("span");
  if (command) command.textContent = path === "/" ? "cd ~" : `cd ~/projects/${path.split("/")[2]}`;

  // Collapse around the viewport center even when the article is scrolled.
  const height = window.innerHeight;
  const collapse: Animation[] = [];
  for (const item of root.querySelectorAll(":scope > header, :scope > main, :scope > footer")) {
    const { top, bottom } = item.getBoundingClientRect();
    if (bottom <= 0 || top >= height) continue;
    const transformOrigin = `50% ${height / 2 - top}px`;
    const clipPath = `inset(${Math.max(0, -top)}px 0 ${Math.max(0, bottom - height)}px 0)`;
    const end = { transformOrigin, clipPath, transform: "scaleY(.005)", filter: "brightness(3)" };
    collapse.push(play(item, [
      { transformOrigin, clipPath, transform: "scaleY(1)", filter: "brightness(1)", opacity: 1, easing: "cubic-bezier(.55,0,.85,.35)" },
      { ...end, opacity: 1, offset: 260 / 300 },
      { ...end, opacity: 0 },
    ], 300));
  }
  play(line, [
    { opacity: 0, transform: "scaleX(1)" },
    { opacity: 1, transform: "scaleX(1)", offset: .2, easing: "cubic-bezier(.7,0,.9,.5)" },
    { opacity: 1, transform: "scaleX(0)" },
  ], 300, 200);
  const flash = play(dot, [
    { opacity: 0, transform: "scale(.4)" },
    { opacity: 1, transform: "scale(1)", offset: 70 / 490, easing: "cubic-bezier(.25,.46,.45,.94)" },
    { opacity: 0, transform: "scale(.2)" },
  ], 490, 450);
  play(label, [{ opacity: 0 }, { opacity: 1 }], 160, 560);
  const cursor = label.lastElementChild;
  if (cursor) animations.push(cursor.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 500, easing: "steps(1)", iterations: Infinity, direction: "alternate",
  }));

  function cover() {
    panels.removeAttribute("hidden");
    collapse.forEach((animation) => animation.cancel());
  }

  function reveal(done: () => void) {
    play(label, [{ opacity: 1 }, { opacity: 0 }], 140, 120);
    Array.from(panels.children).forEach((panel, index) => {
      const slide = play(panel, [
        { transform: "translateY(0)", easing: "cubic-bezier(.76,0,.24,1)" },
        { transform: "translateY(100%)" },
      ], 660, 180 + (4 - index) * 70);
      if (index === 0) slide.onfinish = done;
    });
  }

  function dispose() {
    animations.forEach((animation) => {
      animation.onfinish = null;
      animation.cancel();
    });
    panels.setAttribute("hidden", "");
    screen.hidden = true;
    root.removeAttribute("data-switching");
  }

  return { flash, cover, reveal, dispose };
}
