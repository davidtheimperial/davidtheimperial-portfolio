"use client";

import { useEffect, useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeout.current) clearTimeout(timeout.current);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timeout.current) clearTimeout(timeout.current);
      timeout.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      className={`copy-btn${copied ? " is-copied" : ""}`}
      type="button"
      onClick={copy}
      aria-live="polite"
    >
      <span className="copy-icon" aria-hidden="true">
        {copied ? (
          <svg viewBox="0 0 24 24"><path d="m5 12 4.5 4.5L19 7" /></svg>
        ) : (
          <svg viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="11" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>
        )}
      </span>
      {copied ? "Copied to clipboard" : "Copy email"}
    </button>
  );
}
