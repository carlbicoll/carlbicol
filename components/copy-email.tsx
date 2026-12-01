"use client";

import { useEffect, useRef, useState } from "react";

type CopyEmailProps = {
  email: string;
  className?: string;
  size?: "sm" | "lg";
};

export default function CopyEmail({
  email,
  className = "",
  size = "sm",
}: CopyEmailProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }

    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2200);
  };

  const shortLabel =
    state === "copied" ? "copied" : state === "failed" ? "failed" : "copy";
  const longLabel =
    state === "copied"
      ? "copied to clipboard"
      : state === "failed"
        ? "copy failed — select the address"
        : "click to copy";

  return (
    <button
      type="button"
      onClick={copy}
      className={`group inline-flex items-center gap-3 border border-line transition-colors hover:border-accent/60 hover:text-accent ${
        size === "lg"
          ? "px-4 py-3 text-base sm:text-lg"
          : "px-3 py-2 text-xs"
      } ${className}`}
      aria-label={`Copy email address ${email}`}
    >
      <span className="break-all">{email}</span>
      <span className="flex shrink-0 items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-accent">
        {state === "copied" ? "✓" : "⧉"}
        <span>{shortLabel}</span>
      </span>
      <span className="sr-only" aria-live="polite">
        {state === "idle" ? "" : longLabel}
      </span>
    </button>
  );
}
