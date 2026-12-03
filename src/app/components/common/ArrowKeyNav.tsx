"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * ← and → as the page's own previous and next links. Renders nothing.
 *
 * Stands aside whenever the arrows mean something else: while typing, with a
 * modifier held (Alt+← is the browser's Back), and while the photo viewer or
 * any dialog is open, since the viewer pages its photographs with the same keys.
 */
export default function ArrowKeyNav({ left, right }: { left?: string; right?: string }) {
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const href = e.key === "ArrowLeft" ? left : e.key === "ArrowRight" ? right : undefined;
      if (!href) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      if (document.querySelector('.yarl__root, [role="dialog"]')) return;
      e.preventDefault();
      router.push(href);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [left, right, router]);

  return null;
}
