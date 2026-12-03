"use client";

import { Moon, Sun } from "lucide-react";
import { useCallback, useSyncExternalStore } from "react";

import { THEME_STORAGE_KEY } from "./themeScript";

// Whether the page is dark, read from the class the theme script sets. On the
// server it is unknown, so aria-pressed arrives with hydration, not before.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const isDark = (): boolean | undefined => document.documentElement.classList.contains("dark");
const unknown = () => undefined;

/**
 * Two-state toggle. Defaults to the system preference on first visit and only
 * persists once an explicit choice is made.
 *
 * Both icons are always in the markup and CSS picks which one shows, so there
 * is no hydration mismatch, no `mounted` guard and no icon flicker.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, unknown);
  const toggle = useCallback(() => {
    const el = document.documentElement;
    const next = el.classList.contains("dark") ? "light" : "dark";
    el.classList.toggle("dark", next === "dark");
    el.style.colorScheme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* private mode, storage blocked: the toggle still works for this page */
    }
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Dark theme"
      aria-pressed={dark}
      className={`grid size-9 shrink-0 place-items-center rounded-full border border-current/20 text-current transition-colors hover:border-current/50 ${className}`}
    >
      <Sun aria-hidden strokeWidth={1.5} className="size-[17px] dark:hidden" />
      <Moon aria-hidden strokeWidth={1.5} className="hidden size-[17px] dark:block" />
    </button>
  );
}
