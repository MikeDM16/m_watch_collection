"use client";

import { useEffect, useMemo, useState } from "react";

/**
 * The id of the section the reader is in: the last of `ids` whose element's
 * top has passed `line` pixels below the top of the viewport (under the 64px
 * site header, where `scroll-mt-28` lands a jump). At the very bottom of the
 * page the last id wins, since the last sections can never reach the line.
 *
 * One update per animation frame, on scroll and resize. The ids are compared by
 * value, so a re-render with the same list keeps the listener.
 */
export function useScrollSpy(ids: string[], line = 120): string | undefined {
  const idsKey = ids.join(" ");
  const list = useMemo(() => idsKey.split(" ").filter(Boolean), [idsKey]);
  const [active, setActive] = useState<string | undefined>(list[0]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
        setActive(list[list.length - 1]);
        return;
      }
      let current = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [list, line]);

  return active;
}
