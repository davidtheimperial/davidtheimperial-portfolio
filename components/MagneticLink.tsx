"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

type MagneticLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  strength?: number;
};

export function MagneticLink({
  href,
  children,
  className = "",
  strength = 0.24,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  function handleMove(event: MouseEvent<HTMLAnchorElement>) {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = node.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const limit = strength * 40;

    node.style.setProperty("--tx", `${Math.max(-limit, Math.min(limit, dx * strength))}px`);
    node.style.setProperty("--ty", `${Math.max(-limit, Math.min(limit, dy * strength))}px`);
    node.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    node.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  }

  function handleLeave() {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--tx", "0px");
    node.style.setProperty("--ty", "0px");
    node.style.setProperty("--mx", "50%");
    node.style.setProperty("--my", "50%");
  }

  return (
    <a
      ref={ref}
      href={href}
      className={`magnetic ${className}`.trim()}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <span className="magnetic-label">{children}</span>
    </a>
  );
}
