"use client";

import { useEffect, useRef, type ComponentProps, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

/* The page reveal: the next page opens in a circle from wherever the reader
   pressed. It runs on the View Transitions API, so the thing being revealed
   is the real page (nothing is laid over it); the motion is in globals.css.
   Browsers without the API, and reduced motion, navigate as usual. */

const EVENT = "page-reveal";
/** The screen holds still while the next route renders. Past this, give up
    on the animation and just show the page (the browser's own limit is 4s). */
const GIVE_UP_MS = 3000;
/** How long to wait for the first screen's images, so none pop in mid-reveal. */
const IMAGE_WAIT_MS = 60;

type Job = { href: string; x: number; y: number };

export function RevealLink({
  onClick,
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    // defaultPrevented: Swiper cancels the click that ends a drag.
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!document.startViewTransition) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    // A keyboard "click" has no pointer position: open from the link itself.
    const box = event.currentTarget.getBoundingClientRect();
    const detail: Job = {
      href,
      x: event.clientX || box.left + box.width / 2,
      y: event.clientY || box.top + box.height / 2,
    };
    window.dispatchEvent(new CustomEvent<Job>(EVENT, { detail }));
  }

  return <Link {...props} href={href} onClick={handleClick} />;
}

/** A link to a home-page section ("#work"). On the home page it is a plain
    anchor, which SmoothScroll eases to; anywhere else the section doesn't
    exist, so it has to go home first. */
export function SectionLink({
  href,
  ...props
}: Omit<ComponentProps<"a">, "href" | "ref"> & { href: string }) {
  const pathname = usePathname();
  return pathname !== "/" && href.startsWith("#") ? (
    <RevealLink {...props} href={`/${href}`} />
  ) : (
    <a {...props} href={href} />
  );
}

function firstScreenImages() {
  const waiting = Array.from(document.images)
    .filter((img) => {
      const r = img.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
    })
    .map((img) => img.decode().catch(() => {}));
  return Promise.race([
    Promise.all(waiting),
    new Promise((resolve) => window.setTimeout(resolve, IMAGE_WAIT_MS)),
  ]);
}

export function RevealTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const busy = useRef(false);
  const waiting = useRef<{ path: string; hash?: string; done: () => void } | null>(null);

  useEffect(() => {
    const start = (event: Event) => {
      const { href, x, y } = (event as CustomEvent<Job>).detail;
      if (busy.current) return;
      busy.current = true;

      const root = document.documentElement;
      root.style.setProperty("--reveal-x", `${x}px`);
      root.style.setProperty("--reveal-y", `${y}px`);
      root.dataset.reveal = "";

      const [path, hash] = href.split("#");
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            const timer = window.setTimeout(() => {
              waiting.current = null;
              transition.skipTransition();
              resolve();
            }, GIVE_UP_MS);
            waiting.current = {
              path,
              hash,
              done: () => {
                window.clearTimeout(timer);
                waiting.current = null;
                resolve();
              },
            };
            router.push(href);
          })
      );
      transition.ready.catch(() => {});
      transition.finished.finally(() => {
        delete root.dataset.reveal;
        busy.current = false;
      });
    };
    window.addEventListener(EVENT, start);
    return () => window.removeEventListener(EVENT, start);
  }, [router]);

  // The new route has committed: put it in position, then let the reveal run.
  useEffect(() => {
    const target = waiting.current;
    if (!target || target.path !== pathname) return;
    // Timers, not animation frames: frames are paused during the hold.
    const id = window.setTimeout(() => {
      if (target.hash) {
        document.getElementById(target.hash)?.scrollIntoView({ behavior: "instant" });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      void firstScreenImages().then(target.done);
    }, 20);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
