"use client";

import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* UX4G case-study motion. <Move> is the element you would have written
   anyway (div, ul, ol): it never moves itself, it animates its children
   (or the descendants matching `select`) as it scrolls into view. The
   server HTML is the final, readable state, and nothing moves under
   prefers-reduced-motion. Don't target an element that carries a Tailwind
   transform class — GSAP would overwrite it. */

const P = 1400;
const side = (i: number) => (i % 2 ? 1 : -1);

type Fx = {
  from: (k: number) => gsap.TweenVars;
  to: gsap.TweenVars;
  stagger?: number;
};

const FX = {
  rise: { from: (k) => ({ y: 90 * k, opacity: 0 }), to: { y: 0, opacity: 1 }, stagger: 0.15 },
  mask: {
    from: (k) => ({ clipPath: "inset(0% 0% 100% 0%)", y: 50 * k }),
    to: { clipPath: "inset(-10% -10% -10% -10%)", y: 0 },
    stagger: 0.2,
  },
  pop: {
    from: (k) => ({ scale: 0.4, y: 70 * k, opacity: 0, rotate: (i: number) => 10 * side(i) }),
    to: { scale: 1, y: 0, opacity: 1, rotate: 0 },
    stagger: 0.08,
  },
  drop: {
    from: (k) => ({ y: -90 * k, opacity: 0, rotate: (i: number) => 9 * side(i) }),
    to: { y: 0, opacity: 1, rotate: 0 },
    stagger: 0.12,
  },
  slide: {
    from: (k) => ({ x: -90 * k, opacity: 0 }),
    to: { x: 0, opacity: 1 },
    stagger: 0.18,
  },
  side: { from: (k) => ({ x: 220 * k, opacity: 0 }), to: { x: 0, opacity: 1 } },
  flip: {
    from: (k) => ({
      rotateY: -70,
      y: 70 * k,
      opacity: 0,
      transformPerspective: P,
      transformOrigin: "0% 50%",
    }),
    to: { rotateY: 0, y: 0, opacity: 1 },
    stagger: 0.2,
  },
  tilt: {
    from: (k) => ({
      rotateX: 50,
      y: 120 * k,
      scale: 0.85,
      transformPerspective: P,
      transformOrigin: "50% 100%",
    }),
    to: { rotateX: 0, y: 0, scale: 1 },
  },
  swing: {
    from: (k) => ({
      xPercent: 40 * k,
      rotateY: -32,
      opacity: 0,
      transformPerspective: P,
      transformOrigin: "100% 50%",
    }),
    to: { xPercent: 0, rotateY: 0, opacity: 1 },
  },
  iris: {
    from: () => ({ clipPath: "inset(18% 22% 18% 22% round 64px)", scale: 1.08 }),
    to: { clipPath: "inset(0% 0% 0% 0% round 0px)", scale: 1 },
  },
  grow: { from: (k) => ({ scale: 1 - 0.18 * k, y: 60 * k }), to: { scale: 1, y: 0 } },
  wipe: {
    from: () => ({ clipPath: "inset(0% 100% 0% 0%)" }),
    to: { clipPath: "inset(0% 0% 0% 0%)" },
    stagger: 0.35,
  },
  fill: {
    from: () => ({ scaleX: 0, transformOrigin: "0% 50%" }),
    to: { scaleX: 1 },
    stagger: 0.15,
  },
  converge: {
    from: (k) => ({ xPercent: (i: number) => 45 * k * side(i), opacity: 0 }),
    to: { xPercent: 0, opacity: 1 },
  },
  assemble: {
    from: (k) => ({
      x: (i: number) => 160 * k * side(i),
      y: 120 * k,
      opacity: 0,
      scale: 0.9,
    }),
    to: { x: 0, y: 0, opacity: 1, scale: 1 },
    stagger: 0.16,
  },
  settle: { from: () => ({ scale: 1.7, opacity: 0 }), to: { scale: 1, opacity: 1 }, stagger: 0.2 },
} satisfies Record<string, Fx>;

export function Move({
  fx,
  children,
  as = "div",
  className,
  style,
  select,
  solo,
  load,
  end = "top 45%",
}: {
  fx: keyof typeof FX | "bento" | "columns";
  children: ReactNode;
  as?: "div" | "ul" | "ol";
  className?: string;
  style?: CSSProperties;
  /** Animate these descendants instead of the direct children. */
  select?: string;
  /** Each target triggers itself — for tall vertical stacks. */
  solo?: boolean;
  /** Play once on load — for what is already on screen. */
  load?: boolean;
  end?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let mm: gsap.MatchMedia | undefined;
    // Set up only as the section gets near. Creating every trigger at once
    // blocked the page for long enough to stall the navigation into it.
    const setUp = () => {
    mm = gsap.matchMedia();
    mm.add(
      { ok: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 768px)" },
      (context) => {
        const { ok, desktop } = context.conditions as { ok: boolean; desktop: boolean };
        if (!ok) return;
        const k = desktop ? 1 : 0.45;
        const targets: Element[] = Array.from(select ? el.querySelectorAll(select) : el.children);
        if (!targets.length) return;
        // [data-last] holds its place on the page but arrives after the rest.
        targets.sort((a, b) => Number(a.hasAttribute("data-last")) - Number(b.hasAttribute("data-last")));
        const through = { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 };

        if (fx === "columns") {
          gsap.fromTo(
            targets,
            { y: (i: number) => 70 * k * side(i) },
            { y: (i: number) => -70 * k * side(i), ease: "none", scrollTrigger: through }
          );
          return;
        }
        if (fx === "bento") {
          // No entrance: the board arrives with the page, then drifts apart.
          gsap.to(targets, {
            xPercent: (i: number) => [-5, 0, -5, 6][i % 4] * k,
            yPercent: (i: number) => [-6, -9, 6, 0][i % 4] * k,
            ease: "none",
            scrollTrigger: { trigger: el, start: "clamp(top 15%)", end: "bottom top", scrub: 0.8 },
          });
          return;
        }

        const { from, to, stagger }: Fx = FX[fx];
        if (load) {
          gsap.fromTo(targets, from(k), {
            ...to,
            duration: 1.1,
            stagger,
            delay: 0.15,
            ease: "expo.out",
          });
          return;
        }
        const play = (t: Element | Element[], trigger: Element) =>
          gsap.fromTo(t, from(k), {
            ...to,
            stagger,
            ease: "none",
            // clamp() lets the last sections on the page still finish.
            scrollTrigger: {
              trigger,
              start: "clamp(top 92%)",
              end: `clamp(${end})`,
              scrub: 0.8,
            },
          });
        if (solo) targets.forEach((t) => play(t, t.parentElement === el ? t : el));
        else play(targets, el);
      }
    );
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setUp();
      },
      { rootMargin: "100% 0px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      mm?.revert();
    };
  }, [fx, select, solo, load, end]);

  return createElement(as, { ref, className, style }, children);
}

/** Counts the first number in a string up from zero, keeping the rest. */
export function Count({ value }: { value: string }) {
  const match = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
  const target = match ? Number(match[2].replace(/,/g, "")) : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    if (reduced || !target) return;
    if (!inView) {
      setN(0);
      return;
    }
    const controls = animate(0, target, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [reduced, inView, target]);

  if (!match || !target) return <>{value}</>;
  const shown = n ?? target;
  return (
    <span ref={ref} className="tabular-nums">
      {match[1]}
      {match[2].includes(",") ? shown.toLocaleString("en-US") : shown}
      {match[3]}
    </span>
  );
}

/** Reading progress bar. Also re-measures the scroll triggers whenever the
    page changes height (the research explorers expand and collapse). */
export function PageProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    let timer = 0;
    // Re-measuring the whole page is expensive: never during a page reveal.
    const refresh = () => {
      if ("reveal" in document.documentElement.dataset) {
        timer = window.setTimeout(refresh, 200);
      } else {
        ScrollTrigger.refresh();
      }
    };
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(refresh, 200);
    });
    ro.observe(document.body);
    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[120] h-[3px] origin-left bg-cs-violet"
      style={{ scaleX }}
    />
  );
}
