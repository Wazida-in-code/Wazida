"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type {
  FormEvent,
  KeyboardEvent as ReactKeyboardEvent,
  ReactNode,
} from "react";
import type { IconType } from "react-icons";
import {
  FiAlertCircle,
  FiArrowUpRight,
  FiCheck,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiSend,
  FiX,
} from "react-icons/fi";
import {
  contactInfo,
  socialLinks,
  type SocialIconName,
} from "@/data/portfolio";

const HEADING_TOP = "LET'S CONNECT";
const HEADING_BOTTOM = "BEYOND THE ORDINARY.";

interface Channel {
  id: string;
  index: string;
  label: string;
  description: string;
  value: string;
  href: string | null;
  cta: string;
  Icon: IconType;
  /** Tooltip shown when no real value is configured yet. */
  hint: string;
  external: boolean;
  /** Set for rows that open UI (the message dialog) instead of navigating. */
  onAction?: () => void;
  /** DOM id so focus can return to the row after the dialog closes. */
  domId?: string;
}

/* ─── Signal core ─────────────────────────────────────────────────────────── */

// Blip coordinates live inside the radar circle (container is 100% x 100%).
const blipPositions: Record<string, string> = {
  email: "left-[68%] top-[28%]",
  message: "left-[30%] top-[70%]",
};

function SignalCore({ activeId }: { activeId: string | null }) {
  // Literal class strings so Tailwind can statically detect every token.
  const blipClasses = (id: string) =>
    activeId === id
      ? "scale-150 bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.9)]"
      : "scale-100 bg-blue-electric/60";

  return (
    <div className="relative h-56 w-56 sm:h-64 sm:w-64" aria-hidden="true">
      {/* Holographic glow disc */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(37, 99, 235, 0.18), transparent 70%)",
        }}
      />
      {/* Rotating radar sweep */}
      <div
        className="radar-sweep absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(103,232,249,0) 0deg, rgba(103,232,249,0) 300deg, rgba(59,130,246,0.18) 345deg, rgba(103,232,249,0.45) 360deg)",
        }}
      />
      {/* Outer dashed ring (slow spin) */}
      <div className="radar-spin absolute inset-0 rounded-full border border-dashed border-blue-electric/30" />
      {/* Middle range ring */}
      <div className="absolute inset-[14%] rounded-full border border-blue-electric/20" />
      {/* Sonar pings from the core */}
      <div className="radar-ping absolute inset-0 rounded-full border border-cyan-400/30" />
      <div className="radar-ping radar-ping-delay absolute inset-0 rounded-full border border-cyan-400/20" />
      {/* Crosshair ticks */}
      <span className="absolute left-1/2 top-0 h-2.5 w-px -translate-x-1/2 bg-blue-electric/50" />
      <span className="absolute bottom-0 left-1/2 h-2.5 w-px -translate-x-1/2 bg-blue-electric/50" />
      <span className="absolute left-0 top-1/2 h-px w-2.5 -translate-y-1/2 bg-blue-electric/50" />
      <span className="absolute right-0 top-1/2 h-px w-2.5 -translate-y-1/2 bg-blue-electric/50" />
      {/* Pulsing core */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="core-pulse h-3.5 w-3.5 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,0.85)]" />
      </div>
      {/* Channel blips — light up while their row is hovered/focused */}
      {Object.entries(blipPositions).map(([id, position]) => (
        <span
          key={id}
          className={`absolute ${position} h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${blipClasses(id)}`}
        />
      ))}
    </div>
  );
}

/* ─── Channel row ─────────────────────────────────────────────────────────── */

// Scattered signal dust drifting through the terminal background.
const particles = [
  { left: "6%", top: "12%", duration: 11, delay: 0 },
  { left: "15%", top: "45%", duration: 13, delay: -4 },
  { left: "24%", top: "78%", duration: 12, delay: -8 },
  { left: "33%", top: "20%", duration: 15, delay: -2 },
  { left: "42%", top: "58%", duration: 11, delay: -6 },
  { left: "52%", top: "88%", duration: 14, delay: -10 },
  { left: "61%", top: "34%", duration: 12, delay: -1 },
  { left: "70%", top: "70%", duration: 16, delay: -7 },
  { left: "79%", top: "16%", duration: 13, delay: -11 },
  { left: "87%", top: "52%", duration: 12, delay: -5 },
  { left: "93%", top: "84%", duration: 15, delay: -9 },
  { left: "47%", top: "8%", duration: 13, delay: -13 },
];

const rowBase =
  "channel-row group relative flex flex-wrap items-center gap-4 border-b border-blue-electric/10 px-4 py-4 sm:px-6";

function ChannelRow({
  channel,
  onActivate,
}: {
  channel: Channel;
  onActivate: (id: string | null) => void;
}) {
  const {
    id,
    index,
    label,
    description,
    value,
    href,
    cta,
    Icon,
    hint,
    external,
    onAction,
    domId,
  } = channel;

  const handlers = {
    onMouseEnter: () => onActivate(id),
    onMouseLeave: () => onActivate(null),
    onFocus: () => onActivate(id),
    onBlur: () => onActivate(null),
  };

  const content = (
    <>
      {(href || onAction) && (
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-gradient-to-b from-cyan-400 to-blue-electric transition-transform duration-300 group-hover:scale-y-100 group-focus:scale-y-100"
        />
      )}
      <span className="w-5 shrink-0 font-mono text-xs text-blue-bright/60">
        {index}
      </span>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-blue-electric/25 bg-navy-800/60 text-blue-bright transition-colors duration-300 group-hover:border-cyan-400/50 group-hover:text-cyan-300">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="channel-label block font-display text-sm font-semibold uppercase tracking-wide text-text-primary">
          {label}
        </span>
        <span className="mt-1 block text-xs leading-relaxed text-text-muted sm:text-sm">
          {description}
        </span>
      </span>
      {/* Contact details: always visible on touch, decoded on hover/focus with a
          pointer (see .channel-detail in globals.css). */}
      <span className="channel-detail flex w-full shrink-0 flex-col items-start gap-1.5 md:w-auto md:flex-row md:items-center md:gap-3">
        <span className="break-all font-mono text-xs text-blue-light sm:text-sm">
          {value}
        </span>
        <span className="inline-flex items-center gap-1 border border-blue-electric/40 bg-blue-primary/15 px-2.5 py-1 text-[11px] font-medium text-blue-bright transition-colors duration-300 group-hover:bg-blue-primary/30 group-hover:text-white">
          {cta}
          <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </span>
    </>
  );

  // Rows that open UI (the message dialog) keep the row look as a button.
  if (onAction) {
    return (
      <button
        type="button"
        id={domId}
        onClick={onAction}
        className={`${rowBase} w-full cursor-pointer text-left transition-colors duration-300 hover:bg-blue-primary/5 focus:bg-blue-primary/5`}
        {...handlers}
      >
        {content}
      </button>
    );
  }

  if (!href) {
    return (
      <div
        className={`${rowBase} cursor-not-allowed opacity-60`}
        title={hint}
        aria-label={`${label}: not configured yet`}
        {...handlers}
      >
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      className={`${rowBase} transition-colors duration-300 hover:bg-blue-primary/5 focus:bg-blue-primary/5`}
      aria-label={`${label}: ${value}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...handlers}
    >
      {content}
    </a>
  );
}

/* ─── Socials ─────────────────────────────────────────────────────────────── */

function SocialIcon({ icon }: { icon: SocialIconName }) {
  return icon === "github" ? (
    <FiGithub className="h-5 w-5" aria-hidden="true" />
  ) : (
    <FiLinkedin className="h-5 w-5" aria-hidden="true" />
  );
}

/* ─── Message console dialog ──────────────────────────────────────────────── */

const inputClasses =
  "mt-1.5 w-full border border-blue-electric/25 bg-navy-800/60 px-3 py-2.5 font-mono text-sm text-text-primary placeholder:text-text-muted/50 outline-none transition-colors duration-200 focus:border-cyan-400/70";

function FormField({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-mono text-[11px] font-medium tracking-[0.2em] text-cyan-400"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 font-mono text-[11px] text-red-400">{error}</p>
      )}
    </div>
  );
}

type FormStatus = "idle" | "sending" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function ContactModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const sendTimerRef = useRef(0);

  // Lock page scroll, close on Escape, and focus the first field.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    nameRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(sendTimerRef.current);
    };
  }, [onClose]);

  const resetForm = () => {
    setName("");
    setEmail("");
    setMessage("");
    setFieldErrors({});
    setFormError("");
    setStatus("idle");
    nameRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: typeof fieldErrors = {};
    if (!name.trim()) nextErrors.name = "Name is required.";
    if (!EMAIL_PATTERN.test(email.trim()))
      nextErrors.email = "Enter a valid email address.";
    if (message.trim().length < 10)
      nextErrors.message = "Message must be at least 10 characters.";
    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setFormError("Check the highlighted fields and try again.");
      return;
    }
    if (!contactInfo.email) {
      setStatus("error");
      setFormError(
        "No recipient configured — add your email in src/data/portfolio.ts.",
      );
      return;
    }

    setStatus("sending");
    setFormError("");

    // This project has no backend/email service, so the form composes a
    // pre-filled mailto: and opens the visitor's default email app.
    // Swap this block for a fetch() to your endpoint to send for real.
    sendTimerRef.current = window.setTimeout(() => {
      const subject = `Portfolio message from ${name.trim()}`;
      const body = `${message.trim()}\n\n— ${name.trim()}\nReply to: ${email.trim()}`;
      window.location.href = `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("success");
    }, 700);
  };

  // Keep Tab focus inside the dialog.
  const handlePanelKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab") return;
    const focusable = event.currentTarget.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), a[href]',
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="modal-backdrop absolute inset-0 bg-navy-950/85 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="message-modal-title"
        onKeyDown={handlePanelKeyDown}
        className="modal-panel relative max-w-lg overflow-hidden border border-blue-electric/30 bg-navy-900/95 shadow-[0_0_50px_rgba(37,99,235,0.25)]"
      >
        {/* Background layers — same terminal treatment as the section. */}
        <div
          className="terminal-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div
          className="scan-line pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
          aria-hidden="true"
        />

        <div className="relative max-h-[85vh] overflow-y-auto">
          {/* Technical header */}
          <div className="flex items-center justify-between gap-3 border-b border-blue-electric/15 px-4 py-3 sm:px-5">
            <p className="font-mono text-[11px] font-medium tracking-[0.25em] text-cyan-400">
              WAZIDA.NET // NEW MESSAGE
            </p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close message form"
              className="border border-border-subtle p-1.5 text-text-secondary transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <FiX className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="px-4 py-5 sm:px-5">
            <h2
              id="message-modal-title"
              className="is-glitching font-display text-xl font-bold uppercase tracking-wide text-text-primary sm:text-2xl"
            >
              Send a Message
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Fill in your details and transmit — it opens pre-filled in your
              email app.
            </p>

            {status === "success" ? (
              <div className="mt-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center border border-emerald-400/50 bg-emerald-400/10">
                  <FiCheck className="h-6 w-6 text-emerald-400" aria-hidden="true" />
                </span>
                <p className="mt-4 font-display text-base font-semibold uppercase tracking-wide text-text-primary">
                  Transmission Complete
                </p>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  Your email app should be opening with the message pre-filled —
                  press send to deliver it.
                </p>
                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 border border-blue-electric/40 bg-blue-primary/15 px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-blue-bright transition-colors hover:bg-blue-primary/30 hover:text-white"
                  >
                    Send Another
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 border border-cyan-400/50 bg-cyan-400/10 px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-cyan-300 transition-colors hover:bg-cyan-400/20"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <FormField id="cf-name" label="01 // NAME" error={fieldErrors.name}>
                  <input
                    id="cf-name"
                    ref={nameRef}
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className={`${inputClasses}${fieldErrors.name ? " border-red-400/60" : ""}`}
                  />
                </FormField>
                <FormField
                  id="cf-email"
                  label="02 // EMAIL"
                  error={fieldErrors.email}
                >
                  <input
                    id="cf-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`${inputClasses}${fieldErrors.email ? " border-red-400/60" : ""}`}
                  />
                </FormField>
                <FormField
                  id="cf-message"
                  label="03 // MESSAGE"
                  error={fieldErrors.message}
                >
                  <textarea
                    id="cf-message"
                    rows={4}
                    placeholder="Type your message..."
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={`${inputClasses} resize-y${fieldErrors.message ? " border-red-400/60" : ""}`}
                  />
                </FormField>

                <div className="border-t border-blue-electric/15 pt-4">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex w-full items-center justify-center gap-2 border border-cyan-400/40 bg-blue-primary/20 px-4 py-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300 transition-all duration-300 hover:border-cyan-300 hover:bg-blue-primary/35 hover:text-white disabled:cursor-wait disabled:opacity-60"
                  >
                    {status === "sending" ? (
                      <>
                        <span
                          className="modal-spin h-3.5 w-3.5 rounded-full border-2 border-cyan-400/30 border-t-cyan-300"
                          aria-hidden="true"
                        />
                        Transmitting
                      </>
                    ) : (
                      <>
                        Send Message
                        <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>

                  <div className="mt-3 flex items-center gap-2 font-mono text-[11px] tracking-wider">
                    {status === "sending" ? (
                      <span className="text-cyan-400">STATUS // TRANSMITTING</span>
                    ) : status === "error" ? (
                      <>
                        <FiAlertCircle
                          className="h-3.5 w-3.5 shrink-0 text-red-400"
                          aria-hidden="true"
                        />
                        <span className="text-red-400">{formError}</span>
                      </>
                    ) : (
                      <span className="text-text-muted">
                        STATUS // AWAITING INPUT
                      </span>
                    )}
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* HUD corner brackets */}
        <span
          className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-cyan-400/70"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-cyan-400/70"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-cyan-400/70"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-cyan-400/70"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

/* ─── Section ─────────────────────────────────────────────────────────────── */

export default function Contact() {
  const [activeChannel, setActiveChannel] = useState<string | null>(null);
  const [glitching, setGlitching] = useState(false);
  const [isMessageOpen, setIsMessageOpen] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Close the message dialog and return focus to its channel row.
  const closeMessageModal = useCallback(() => {
    setIsMessageOpen(false);
    window.requestAnimationFrame(() => {
      document.getElementById("channel-send-message")?.focus();
    });
  }, []);

  // One-shot blue glitch the first time the heading scrolls into view.
  useEffect(() => {
    const node = headingRef.current;
    if (!node) return;

    let timeoutId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setGlitching(true);
        observer.disconnect();
        timeoutId = window.setTimeout(() => setGlitching(false), 700);
      },
      { threshold: 0.5 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeoutId);
    };
  }, []);

  const emailHref = contactInfo.email ? `mailto:${contactInfo.email}` : null;

  const channels: Channel[] = [
    {
      id: "email",
      index: "01",
      label: "Email",
      description: "Best for detailed messages, opportunities, and collaborations.",
      value: contactInfo.email ?? contactInfo.emailPlaceholder,
      href: emailHref,
      cta: "Send Me an Email",
      Icon: FiMail,
      hint: "Add your email address in src/data/portfolio.ts to enable this.",
      external: false,
    },
    {
      id: "message",
      index: "02",
      label: "Send a Message",
      description: "Fill out a quick form — it opens pre-filled in your email app.",
      value: "FORM // READY",
      href: null,
      cta: "Send a Message",
      Icon: FiSend,
      hint: "Opens the message form dialog.",
      external: false,
      onAction: () => setIsMessageOpen(true),
      domId: "channel-send-message",
    },
  ];

  const activeLabel =
    channels.find((channel) => channel.id === activeChannel)?.label.toUpperCase() ??
    "";

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-4xl overflow-hidden border border-blue-electric/20 bg-navy-900/50">
          {/* Background layers */}
          <div
            className="terminal-grid pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          <div
            className="scan-line pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {particles.map((particle) => (
              <span
                key={`${particle.left}-${particle.top}`}
                className="terminal-particle"
                style={{
                  left: particle.left,
                  top: particle.top,
                  animationDuration: `${particle.duration}s`,
                  animationDelay: `${particle.delay}s`,
                }}
              />
            ))}
          </div>

          <div className="relative">
            {/* Technical header */}
            <div className="flex items-center justify-between gap-3 border-b border-blue-electric/15 px-4 py-3 sm:px-6">
              <p className="font-mono text-[11px] font-medium tracking-[0.25em] text-cyan-400">
                WAZIDA.NET // COMMUNICATION
              </p>
              <p className="hidden font-mono text-[11px] tracking-wider text-text-muted sm:block">
                22.36°N // 91.78°E
              </p>
            </div>

            {/* Heading + signal core */}
            <div className="grid items-center gap-10 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <h2
                  ref={headingRef}
                  className={`font-display text-3xl font-bold uppercase leading-[1.08] tracking-tight text-text-primary sm:text-4xl lg:text-5xl ${
                    glitching ? "is-glitching" : ""
                  }`}
                >
                  <span className="block">{HEADING_TOP}</span>
                  <span className="block">{HEADING_BOTTOM}</span>
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-text-secondary">
                  <span className="font-mono text-cyan-400">&gt;</span>{" "}
                  Open to projects, opportunities, and collaborations.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] tracking-widest text-text-muted sm:text-[11px]">
                  <span>CHANNELS // 02</span>
                  <span>UPLINK // ACTIVE</span>
                  <span>PROTOCOL // SECURE</span>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <SignalCore activeId={activeChannel} />
                <p className="mt-4 font-mono text-[11px] tracking-[0.2em] text-cyan-400/90">
                  {activeChannel
                    ? `TARGET // ${activeLabel}`
                    : "SCANNING // 2 CHANNELS"}
                </p>
              </div>
            </div>

            {/* Communication channels */}
            <ul className="border-t border-blue-electric/15">
              {channels.map((channel) => (
                <li key={channel.id}>
                  <ChannelRow
                    channel={channel}
                    onActivate={setActiveChannel}
                  />
                </li>
              ))}
            </ul>

            {/* System status bar */}
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:px-6">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] tracking-wider text-text-muted">
                <span className="flex items-center gap-2">
                  <span
                    className="status-blink h-1.5 w-1.5 rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  SYSTEM ONLINE
                </span>
                <span className="hidden text-blue-electric/40 sm:inline" aria-hidden="true">
                  {"//"}
                </span>
                <span className="flex items-center gap-1.5">
                  <FiMapPin className="h-3.5 w-3.5 text-blue-electric/70" aria-hidden="true" />
                  {contactInfo.location}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {socialLinks.map((social) =>
                  social.url ? (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="border border-border-subtle p-2 text-text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-electric/50 hover:text-blue-bright"
                    >
                      <SocialIcon icon={social.icon} />
                    </a>
                  ) : (
                    <span
                      key={social.name}
                      title={social.placeholder}
                      aria-label={`${social.name} profile not configured`}
                      className="border border-border-subtle p-2 text-text-secondary opacity-60"
                    >
                      <SocialIcon icon={social.icon} />
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* HUD corner brackets */}
          <span
            className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-cyan-400/70"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-cyan-400/70"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-cyan-400/70"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-cyan-400/70"
            aria-hidden="true"
          />
        </div>
      </div>

      {isMessageOpen && <ContactModal onClose={closeMessageModal} />}
    </section>
  );
}
