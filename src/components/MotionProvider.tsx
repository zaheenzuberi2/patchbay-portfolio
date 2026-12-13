"use client";

import { LazyMotion } from "motion/react";
import type { ReactNode } from "react";

// Every animated component uses `m.*`, which carries no animation code of its
// own. The features arrive in a separate chunk after the page is interactive,
// so the animation runtime is no longer part of the first JavaScript every
// page has to download, parse and run. `strict` makes a stray `motion.*`
// import fail loudly in development instead of silently re-bundling it.
const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
