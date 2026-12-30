"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MOTION_OK } from "@/lib/gsap";
import { startCrt } from "./crt-motion";

function isPortfolio(path: string) {
  return path === "/" || /^\/project\/[\w-]+$/.test(path);
}

export function PageSwitch(): React.JSX.Element {
  const screen = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const path = usePathname();
  const current = useRef(path);
  const committed = useRef<(() => void) | null>(null);
  const restoreTop = useRef<number | null>(null);

  useLayoutEffect(() => {
    current.current = path;
    if (restoreTop.current !== null) window.scrollTo({ top: restoreTop.current, behavior: "instant" });
    restoreTop.current = null;
    committed.current?.();
  }, [path]);

  useLayoutEffect(() => {
    const overlay = screen.current;
    const root = overlay?.parentElement;
    if (!overlay || !root) return;
    const motion = window.matchMedia(MOTION_OK);
    let cancel: (() => void) | undefined;
    let replayed: PopStateEvent | undefined;

    function switchPage(url: URL, history?: PopStateEvent) {
      if (url.origin !== location.origin || !isPortfolio(url.pathname)) return false;
      if (history) cancel?.();
      if (url.pathname === current.current || !motion.matches || !root || !overlay) return false;
      if (cancel) return true;
      const href = url.pathname + url.search + url.hash;
      if (!history) router.prefetch(href);
      const top = window.scrollY;
      sessionStorage.setItem(`scroll:${current.current}`, String(top));
      // Next swaps pages as soon as it sees popstate, which would skip the collapse.
      // Hold the event until the screen is dark, if we know where to scroll back to.
      const savedTop = history ? sessionStorage.getItem(`scroll:${url.pathname}`) : null;
      if (savedTop !== null) history?.stopImmediatePropagation();
      const crt = startCrt(root, overlay, url.pathname);
      let pending = !history || savedTop !== null;
      let ready = false;
      // Don't strand the visitor behind the panels if navigation stalls.
      const timeout = window.setTimeout(skip, 6000);

      // Clip paths are measured once, so the outgoing page has to stay still.
      function pin() {
        if (pending && window.scrollY !== top) window.scrollTo({ top, behavior: "instant" });
      }
      function stop() {
        window.clearTimeout(timeout);
        window.removeEventListener("scroll", pin);
        motion.onchange = null;
        crt.dispose();
        committed.current = null;
        cancel = undefined;
      }
      function navigate() {
        pending = false;
        if (!history) {
          router.push(href);
          return;
        }
        restoreTop.current = Number(savedTop);
        replayed = new PopStateEvent("popstate", { state: history.state });
        window.dispatchEvent(replayed);
      }
      function skip() {
        if (cancel !== stop) return;
        stop();
        if (pending) navigate();
      }
      function reveal() {
        if (!ready || current.current !== url.pathname) return;
        committed.current = null;
        crt.reveal(stop);
      }
      cancel = stop;
      committed.current = () => {
        // A history entry we didn't hold can commit before the power-off finishes.
        crt.cover();
        reveal();
      };
      crt.flash.onfinish = () => {
        if (cancel !== stop) return;
        crt.cover();
        ready = true;
        if (pending) navigate();
        else reveal();
      };
      motion.onchange = skip;
      window.addEventListener("scroll", pin);
      // The browser restores history scroll after popstate. Undo that before it paints.
      requestAnimationFrame(pin);
      return true;
    }

    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!(link instanceof HTMLAnchorElement) || link.target || link.hasAttribute("download")) return;
      if (switchPage(new URL(link.href))) event.preventDefault();
    }
    function handleRequest(event: Event) {
      if (event instanceof CustomEvent && typeof event.detail === "string" &&
        switchPage(new URL(event.detail, location.href))) event.preventDefault();
    }
    function handleHistory(event: PopStateEvent) {
      if (event !== replayed) switchPage(new URL(location.href), event);
    }

    root.addEventListener("click", handleClick, true);
    window.addEventListener("portfolio:navigate", handleRequest);
    window.addEventListener("popstate", handleHistory, true);
    return () => {
      cancel?.();
      root.removeEventListener("click", handleClick, true);
      window.removeEventListener("portfolio:navigate", handleRequest);
      window.removeEventListener("popstate", handleHistory, true);
    };
  }, [router]);

  return (
    <div ref={screen} hidden aria-hidden="true"
      className="fixed inset-0 z-100 cursor-progress touch-none overflow-hidden">
      <div hidden className="absolute inset-0 grid grid-cols-5">
        {[0, 1, 2, 3, 4].map((index) => (
          <div key={index} className="relative -mr-px bg-carbon bg-crt after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-signal/75 after:shadow-crt-edge" />
        ))}
      </div>
      <div className="absolute inset-x-0 top-1/2 -mt-px h-0.5 bg-crt-light opacity-0 shadow-crt-line" />
      <div className="absolute top-1/2 left-1/2 -m-1.25 size-2.5 rounded-full bg-crt-light opacity-0 shadow-crt-dot" />
      <div className="absolute top-1/2 left-1/2 mt-9 -translate-x-1/2 font-mono text-[.8rem] leading-none whitespace-nowrap text-crt-label opacity-0">
        <span /><i className="ml-1 inline-block h-[1em] w-[.55em] bg-current align-[-.15em]" />
      </div>
    </div>
  );
}
