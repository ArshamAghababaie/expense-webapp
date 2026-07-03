"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ParallaxVisualProps = {
  children: ReactNode;
  direction?: 1 | -1;
};

export function ParallaxVisual({
  children,
  direction = 1,
}: ParallaxVisualProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const MAX_OFFSET = 30; // px — hard cap

    const onScroll = () => {
      const mq = window.matchMedia("(max-width: 768px)");
      const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mq.matches || rm.matches) {
        el.style.transform = "";
        return;
      }
      const raw = window.scrollY * 0.2;
      const capped = Math.min(raw, MAX_OFFSET);
      el.style.transform = `translateY(${direction * capped}px)`;
    };

    const handleChange = () => {
      if (
        window.matchMedia("(max-width: 768px)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        el.style.transform = "";
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleChange, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleChange);
    };
  }, [direction]);

  return (
    <div ref={ref} data-parallax="true">
      {children}
    </div>
  );
}
