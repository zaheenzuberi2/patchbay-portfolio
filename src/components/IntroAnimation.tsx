"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";

// One-time brand intro on a fresh session: the signal bars power on, amber
// against the near-black canvas, then resolve into the logo mark and
// wordmark before the whole overlay clears. Reuses the same visual language
// as SignalBars.tsx and the OG image template rather than inventing a new
// one — this is "the signal chain" the hero copy already talks about,
// animated once at the door.
//
// Session-gated, not page-gated: mounted once in the root layout, so it
// naturally does not replay on client-side navigation between pages (layouts
// persist across route changes in the App Router, only page content swaps).
// A hard reload or a fresh tab is a new session and plays it again.
//
// It is pure CSS (see .intro-* in globals.css), not the animation library:
// the overlay fades itself out on a CSS timer, so it clears on schedule even
// while the page is still hydrating, and a returning visitor in the same
// session never sees it because THEME_INIT_SCRIPT puts `intro-seen` on <html>
// before the first paint. The effects below only remove the node afterwards.
//
// Home page only. A visitor who lands on a service page from search or an ad
// came for that page, and a full-screen overlay over it for two seconds is
// two seconds of nothing to read (and it left Lighthouse nothing to measure).
// Landing anywhere still counts as the session having started, so the intro
// does not play later when they browse to the home page.
const SHOWN_SESSION_KEY = "patchbay_intro_shown";
const BAR_HEIGHTS = [16, 30, 44, 24, 38, 20, 34, 18];
// Matches the CSS: 1.9s delay plus the 0.45s fade, with a little slack.
const REMOVE_AFTER_MS = 2500;

export function IntroAnimation() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(pathname === "/");

  useLayoutEffect(() => {
    let alreadyShown = false;
    try {
      alreadyShown = window.sessionStorage.getItem(SHOWN_SESSION_KEY) === "1";
    } catch {
      // sessionStorage unavailable (private browsing etc.): treat as fresh.
    }
    if (alreadyShown) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- default-then-effect hydration pattern: the server cannot know sessionStorage
      setVisible(false);
      return;
    }
    try {
      window.sessionStorage.setItem(SHOWN_SESSION_KEY, "1");
    } catch {
      // non-fatal
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), REMOVE_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      onClick={() => setVisible(false)}
      role="presentation"
      aria-hidden="true"
      className="intro-overlay fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center gap-6 bg-ink"
    >
      <div className="flex items-end gap-1.5">
        {BAR_HEIGHTS.map((h, i) => (
          <span
            key={i}
            style={{ height: h, animationDelay: `${0.15 + i * 0.05}s` }}
            className="intro-bar w-[5px] rounded-full bg-signal"
          />
        ))}
      </div>

      <div className="intro-logo flex items-center gap-2.5">
        {/* Plain <img>, not next/image: this overlay unmounts within ~2.5s
            and next/image's responsive-loading machinery is pointless
            overhead for something shown once and thrown away. The source is the
        same 48 px resize the nav requests (about 1 KiB, already cached), not
        the 196 KiB original. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/_next/image?url=%2Flogo-mark.png&w=48&q=75"
          alt=""
          width={32}
          height={32}
          className="h-8 w-8 rounded-full"
        />
        <span className="font-mono text-lg tracking-tight text-paper">
          {siteConfig.name.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
