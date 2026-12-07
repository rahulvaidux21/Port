"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

/* The surveyor's flow playing inside the hero phone. The phone and its status
   bar stay put; each screen's content builds in block by block, the button is
   pressed, and the next screen takes over. The screen images are the app's
   screens cut out of their mockups, with no frame of their own. */

export type WalkthroughScreen = {
  src: string;
  /** Block edges, % of screen height, from under the status bar to 100. */
  cuts?: number[];
  /** The control pressed before moving on: left, top, width, height in %. */
  press?: [number, number, number, number];
  /** A small moment of its own once the screen has settled. */
  effect?: "locate" | "consent" | "success";
};

/** Where the screen sits inside the device image. */
const SCREEN: CSSProperties = {
  left: "3.42%",
  top: "1.6%",
  width: "93.16%",
  height: "96.93%",
  borderRadius: "11% / 5.1%",
};
const STATUS = 5.6;
const HOLD_MS = 3200;
const EASE = [0.22, 1, 0.36, 1] as const;

const band = (top: number, bottom: number) => `inset(${top}% 0% ${100 - bottom}% 0%)`;

function Layer({ src }: { src: string }) {
  return <Image src={src} alt="" fill sizes="330px" loading="eager" />;
}

function Screen({ screen, animate }: { screen: WalkthroughScreen; animate: boolean }) {
  const { src, cuts, press, effect } = screen;
  const from = <T,>(value: T) => (animate ? value : false);

  return (
    <motion.div
      className="absolute inset-0 bg-white"
      initial={from({ opacity: 0, scale: 1.035 })}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      {!cuts ? (
        <Layer src={src} />
      ) : (
        <>
          <div className="absolute inset-0" style={{ clipPath: band(0, STATUS) }}>
            <Layer src={src} />
          </div>
          {cuts.slice(0, -1).map((top, i) => {
            const bottom = cuts[i + 1];
            const hero = effect === "success" && i === 1;
            return (
              <motion.div
                key={top}
                className="absolute inset-0"
                // Each block is the whole screen, clipped to its own strip.
                style={{ clipPath: band(top, bottom), originY: `${(top + bottom) / 2}%` }}
                initial={from({ opacity: 0, y: hero ? 0 : 16, scale: hero ? 0.4 : 1 })}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={
                  hero
                    ? { type: "spring", stiffness: 260, damping: 15, delay: 0.3 }
                    : { duration: 0.55, ease: EASE, delay: 0.18 + i * 0.07 }
                }
              >
                <Layer src={src} />
              </motion.div>
            );
          })}
        </>
      )}

      {animate && effect === "locate" && (
        <motion.span
          className="absolute aspect-square w-[16%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#1a73e8] bg-[#1a73e8]/15"
          style={{ left: "48%", top: "41.4%" }}
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{ opacity: [0, 1, 0], scale: [0.2, 1, 1.7] }}
          transition={{ duration: 1.1, delay: 0.9, repeat: 1 }}
        />
      )}
      {animate && effect === "consent" && (
        // An empty box over the ticked one, lifted at the moment of consent.
        <motion.span
          className="absolute aspect-square w-[5%] rounded-[3px] border-2 border-[#6b6b6b] bg-white"
          style={{ left: "5.5%", top: "38%" }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.15, delay: 1.4 }}
        />
      )}

      {animate && press && (
        <motion.span
          className="absolute overflow-hidden rounded-lg"
          style={{ left: `${press[0]}%`, top: `${press[1]}%`, width: `${press[2]}%`, height: `${press[3]}%` }}
          initial={{ backgroundColor: "rgba(0,0,0,0)" }}
          animate={{ backgroundColor: ["rgba(0,0,0,0)", "rgba(0,0,0,0.12)", "rgba(0,0,0,0)"] }}
          transition={{ duration: 0.55, delay: HOLD_MS / 1000 - 0.6 }}
        >
          <motion.span
            className="absolute left-1/2 top-1/2 aspect-square w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/20"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1.4, 3] }}
            transition={{ duration: 0.55, delay: HOLD_MS / 1000 - 0.6 }}
          />
        </motion.span>
      )}
    </motion.div>
  );
}

export default function DeviceWalkthrough({
  device,
  screens,
}: {
  device: { src: string; alt: string; width: number; height: number };
  screens: WalkthroughScreen[];
}) {
  const box = useRef<HTMLDivElement>(null);
  // `count` only ever rises, so every visit to a screen mounts it afresh.
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(true);

  useEffect(() => {
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const playing = inView && !paused && !still;
  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setCount((c) => c + 1), HOLD_MS);
    return () => window.clearTimeout(id);
  }, [playing, count]);

  // The previous screen stays underneath while the next one fades in over it.
  const shown = count === 0 ? [0] : [count - 1, count];

  return (
    <div ref={box} className="relative">
      <Image
        src={device.src}
        alt={device.alt}
        width={device.width}
        height={device.height}
        priority
        sizes="330px"
        className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
      />
      {!still && (
        <>
          <div aria-hidden className="absolute isolate overflow-hidden" style={SCREEN}>
            {shown.map((n) => (
              <Screen key={n} screen={screens[n % screens.length]} animate={n > 0} />
            ))}
          </div>
          {/* Fetch every screen up front so none arrives mid-transition. */}
          <div aria-hidden className="pointer-events-none absolute opacity-0" style={SCREEN}>
            {screens.map((s) => (
              <Layer key={s.src} src={s.src} />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play app walkthrough" : "Pause app walkthrough"}
            className="absolute -right-12 bottom-10 grid h-9 w-9 place-items-center rounded-full bg-sv-card text-xs shadow-lg"
          >
            {paused ? "▶" : "❚❚"}
          </button>
        </>
      )}
    </div>
  );
}
