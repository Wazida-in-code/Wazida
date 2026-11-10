"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { personalInfo } from "@/data/portfolio";
import { FiDownload, FiX } from "react-icons/fi";

type ToastPhase = "entering" | "exiting" | null;
type ToastVariant = "success" | "error" | "unavailable";

/** How long the toast stays visible before it starts fading out. */
const TOAST_DURATION = 3000;

/** Copy and accent styling for each toast variant. */
const TOAST_VARIANTS: Record<
  ToastVariant,
  { emoji: string; title: string; message: string; badge: string; accent: string }
> = {
  success: {
    emoji: "✅",
    title: "Resume Downloaded Successfully!",
    message: "Thanks for checking it out — hope it helps!",
    badge: "border-emerald-400/25 bg-emerald-400/10",
    accent: "to-emerald-400/80",
  },
  error: {
    emoji: "⚠️",
    title: "Couldn't Download Resume",
    message: "The file may be missing — please try again later.",
    badge: "border-red-400/25 bg-red-400/10",
    accent: "to-red-400/80",
  },
  unavailable: {
    emoji: "🍳",
    title: "Resume Is Not Cooked Yet!",
    message: "Still cooking up something awesome...",
    badge: "border-amber-400/25 bg-amber-400/10",
    accent: "to-amber-400/80",
  },
};

export default function ResumeButton() {
  const [toast, setToast] = useState<ToastPhase>(null);
  const [toastVariant, setToastVariant] = useState<ToastVariant>("unavailable");
  // Guards against double-clicks while the resume file is being fetched.
  const [isPreparing, setIsPreparing] = useState(false);
  // Re-keyed on every open so the entrance animation replays on repeat clicks.
  const [toastKey, setToastKey] = useState(0);
  const dismissTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearDismissTimer = useCallback(() => {
    if (dismissTimer.current !== null) {
      clearTimeout(dismissTimer.current);
      dismissTimer.current = null;
    }
  }, []);

  // Clean up any pending dismissal timer if the component unmounts.
  useEffect(() => clearDismissTimer, [clearDismissTimer]);

  const showToast = (variant: ToastVariant) => {
    clearDismissTimer();
    setToastVariant(variant);
    setToastKey((key) => key + 1);
    setToast("entering");
    dismissTimer.current = setTimeout(
      () => setToast("exiting"),
      TOAST_DURATION,
    );
  };

  // Fetch the resume first so a missing file shows the error toast instead of
  // pretending success, then hand the blob to the browser like a normal download.
  const handleDownload = async () => {
    const url = personalInfo.resumeUrl;
    if (!url || isPreparing) return;

    setIsPreparing(true);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = url.split("/").pop() || "resume.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      // Give the browser a moment to start saving before releasing the blob.
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);

      showToast("success");
    } catch {
      showToast("error");
    } finally {
      setIsPreparing(false);
    }
  };

  const dismissToast = () => {
    clearDismissTimer();
    setToast("exiting");
  };

  const handleToastAnimationEnd = () => {
    if (toast === "exiting") {
      setToast(null);
    }
  };

  const variant = TOAST_VARIANTS[toastVariant];

  return (
    <>
      <div className="animate-fade-in-up delay-500 flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
        {personalInfo.resumeUrl ? (
          <a
            href={personalInfo.resumeUrl}
            download
            onClick={(event) => {
              event.preventDefault();
              void handleDownload();
            }}
            aria-disabled={isPreparing || undefined}
            className={`inline-flex min-h-11 items-center gap-2 px-6 py-3 bg-blue-primary hover:bg-blue-electric text-white font-medium rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-blue-primary/25 hover:-translate-y-0.5 text-sm sm:text-base${
              isPreparing ? " pointer-events-none opacity-70" : ""
            }`}
          >
            <FiDownload className="w-4 h-4" />
            Download Resume
          </a>
        ) : (
          <button
            type="button"
            onClick={() => showToast("unavailable")}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 px-6 py-3 bg-blue-primary/50 text-white/75 font-medium rounded-lg text-sm sm:text-base transition-colors duration-300 hover:bg-blue-primary/70 hover:text-white"
          >
            <FiDownload className="w-4 h-4" />
            Download Resume
          </button>
        )}
      </div>

      {toast && (
        <div
          key={toastKey}
          role="status"
          onAnimationEnd={handleToastAnimationEnd}
          className={`fixed bottom-4 right-4 z-50 flex min-h-24 w-72 max-w-[calc(100vw-2rem)] items-center rounded-xl border border-border-medium bg-navy-900 py-4 pl-4 pr-2.5 shadow-xl shadow-black/40 ${
            toast === "exiting" ? "animate-toast-out" : "animate-toast-in"
          }`}
        >
          {/* Thin accent line */}
          <span
            aria-hidden="true"
            className={`absolute inset-y-3 left-0 w-px rounded-full bg-gradient-to-b from-blue-electric ${variant.accent}`}
          />

          <div className="flex w-full items-center gap-3">
            <span
              aria-hidden="true"
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm ${variant.badge}`}
            >
              {variant.emoji}
            </span>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-text-primary">
                {variant.title}
              </p>
              <p className="mt-1 text-xs text-text-secondary">
                {variant.message}
              </p>
            </div>

            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={dismissToast}
              className="ml-auto shrink-0 rounded-md p-1 text-text-muted transition-colors hover:bg-navy-700/60 hover:text-text-primary"
            >
              <FiX className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
