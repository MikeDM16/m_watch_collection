"use client";

import { useEffect, type RefObject } from "react";

const FOCUSABLE =
  "a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex='-1'])";

/**
 * For a modal (the phone menu, the search dialog): while `active`, Tab and
 * Shift-Tab cycle inside `container` instead of walking into the page behind
 * it, and when it closes, however it closes, focus goes back to `returnTo`,
 * the button that opened it.
 */
export function useFocusTrap(
  active: boolean,
  container: RefObject<HTMLElement | null>,
  returnTo: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!active) return;

    const onKey = (e: KeyboardEvent) => {
      const box = container.current;
      if (e.key !== "Tab" || !box) return;

      // tabIndex -1 is out of the Tab order even on a link: the search
      // results are reached with the arrow keys, not Tab.
      const focusable = Array.from(box.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.tabIndex >= 0,
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const outside = !box.contains(document.activeElement);

      if (e.shiftKey && (document.activeElement === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || outside)) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const opener = returnTo.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [active, container, returnTo]);
}
