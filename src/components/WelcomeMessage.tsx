"use client";

import { useEffect, useState } from "react";

// Slightly longer than the 5.2s CSS animation so the fold finishes first.
const ANIMATED_DURATION_MS = 5300;
const REDUCED_MOTION_DURATION_MS = 4000;

/**
 * Greeting that drops down from the center of the navbar on a glowing stem
 * and sways gently, like a monkey hanging from a branch. Shows on every fresh
 * page load, rests for ~4 seconds, then folds back up into the navbar.
 * Purely decorative: it never blocks pointer events and respects
 * prefers-reduced-motion.
 */
export default function WelcomeMessage() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const durationMs = reducedMotion
      ? REDUCED_MOTION_DURATION_MS
      : ANIMATED_DURATION_MS;

    // Both updates run from timer callbacks rather than synchronously in the
    // effect body (keeps the React lint rules happy) — the show timer fires
    // on the next tick, so the card appears immediately in practice.
    const showTimer = window.setTimeout(() => setVisible(true), 0);
    const hideTimer = window.setTimeout(() => setVisible(false), durationMs);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      className="pointer-events-none fixed top-16 left-0 right-0 z-40 flex justify-center px-4"
    >
      {/* Hanger group: sways around its top edge, where it meets the navbar. */}
      <div className="welcome-hang relative mt-5 w-72 sm:w-80">
        {/* Glowing stem connecting the navbar to the card. */}
        <div
          aria-hidden="true"
          className="welcome-stem absolute left-0 right-0 -top-5 mx-auto h-5 w-0.5 rounded-full bg-blue-electric shadow-[0_0_8px_rgba(59,130,246,0.6)]"
        />

        {/* Dark navy panel with a subtle electric-blue glowing border. */}
        <div
          aria-hidden="true"
          className="welcome-surface absolute inset-0 rounded-2xl border border-blue-electric/40 bg-navy-950/95 shadow-[0_0_24px_rgba(59,130,246,0.25)]"
        />

        <div className="welcome-text relative p-4 sm:p-5">
          <p className="text-base font-semibold text-text-primary">
            Hey, welcome! 👋
          </p>
          <p className="mt-1 text-sm leading-relaxed text-text-secondary">
            Glad you&apos;re here. Take a look around and explore my work.
          </p>
          <p className="mt-2 text-sm font-medium text-blue-bright">
            — Wazida
          </p>

          {/* Tiny twinkling sparkles. */}
          <span
            aria-hidden="true"
            className="welcome-sparkle absolute left-1 top-1 text-[9px] text-blue-light"
            style={{ animationDelay: "0.4s" }}
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="welcome-sparkle absolute right-3 top-1.5 text-[10px] text-blue-bright"
            style={{ animationDelay: "0s" }}
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="welcome-sparkle absolute right-4 bottom-2 text-[9px] text-blue-light"
            style={{ animationDelay: "1s" }}
          >
            ✦
          </span>
        </div>
      </div>
    </div>
  );
}
