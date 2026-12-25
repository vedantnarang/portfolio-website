import { isBelowFold } from "@/lib/gsap";

// Animate only on entry so an unavailable observer never leaves content hidden.
export function observeReveals(root: HTMLElement, motion: MediaQueryList): () => void {
  if (typeof IntersectionObserver === "undefined") return () => {};
  const running = new Set<Animation>();
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (!motion.matches) continue;
      const heading = target.matches("h2");
      const intro = target.hasAttribute("data-study-intro");
      const delay = intro && root.hasAttribute("data-switching") ? 420 : 0;
      const stagger = Number(target.getAttribute("data-stagger-ms") ?? 80);
      const items = heading ? [target] : Array.from(target.children);
      items.forEach((item, index) => {
        const animation = item.animate(
          [{ opacity: 0, transform: heading ? "translateY(26px)" : "translateY(24px)" },
           { opacity: 1, transform: "translateY(0)" }],
          { duration: heading ? 850 : 720, delay: delay + index * stagger, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
        );
        running.add(animation);
        animation.onfinish = () => running.delete(animation);
      });
    }
  });
  root.querySelectorAll("#home h2, #home [data-reveal-group], #home [data-study-intro]").forEach((element) => {
    if (element.hasAttribute("data-study-intro") || isBelowFold(element)) observer.observe(element);
  });

  function cancel() {
    running.forEach((animation) => animation.cancel());
    running.clear();
  }
  motion.addEventListener("change", cancel);
  return () => {
    observer.disconnect();
    motion.removeEventListener("change", cancel);
    cancel();
  };
}
