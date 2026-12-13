"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Variant = "up" | "left" | "right" | "scale" | "blur";

// Start states per variant. Everything animates to the same resting state, so
// mixing variants down a page still feels like one system.
const FROM: Record<Variant, string> = {
  up: "translateY(22px)",
  left: "translateX(-26px)",
  right: "translateX(26px)",
  scale: "scale(0.94)",
  blur: "translateY(14px)",
};

// The server renders every block fully visible, and nothing here changes that
// during hydration. That matters twice: content above the fold paints with the
// HTML instead of waiting for JavaScript (that wait used to be the page's LCP),
// and it works with scripts off.
//
// After hydration, a block that starts below the fold is hidden and then
// animated in when it scrolls into view. All of that is done by writing styles
// straight onto the element, not through React state: a page has well over a
// hundred of these, and a state update per block re-rendered every one of them
// right after hydration (about a second of blocking time on a phone).
export function Reveal({
  children,
  delay = 0,
  variant = "up",
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  variant?: Variant;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // Reduced motion: leave it visible, no travel.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen at hydration: leave it painted, do not hide and replay.
    if (node.getBoundingClientRect().top < window.innerHeight * 0.94) return;

    const style = node.style;
    style.transitionProperty = "none";
    style.opacity = "0";
    style.transform = FROM[variant];
    if (variant === "blur") style.filter = "blur(10px)";
    style.willChange = "opacity, transform";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        style.transitionProperty = "opacity, transform, filter";
        style.transitionDuration = "0.75s";
        style.transitionTimingFunction = "cubic-bezier(0.16, 1, 0.3, 1)";
        style.transitionDelay = `${delay}ms`;
        style.opacity = "1";
        style.transform = "none";
        style.filter = "none";
        window.setTimeout(() => {
          style.willChange = "auto";
        }, 750 + delay);
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [delay, variant]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
