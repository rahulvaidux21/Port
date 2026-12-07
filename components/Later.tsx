"use client";

import { startTransition, useEffect, useState, type ReactNode } from "react";

const revealing = () =>
  typeof document !== "undefined" && "reveal" in document.documentElement.dataset;

/** Everything below the first screen. Arriving through the page reveal, it
    is built just after the animation, so the click answers sooner. A direct
    load or a refresh renders it all as usual, server HTML included. */
export function Later({ children }: { children: ReactNode }) {
  const [show, setShow] = useState(() => !revealing());

  useEffect(() => {
    if (show) return;
    const id = window.setInterval(() => {
      if (revealing()) return;
      window.clearInterval(id);
      startTransition(() => setShow(true));
    }, 50);
    return () => window.clearInterval(id);
  }, [show]);

  return show ? <>{children}</> : <div className="min-h-screen" />;
}
