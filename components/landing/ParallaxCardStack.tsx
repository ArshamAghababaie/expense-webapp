"use client";

import { useEffect, useRef } from "react";
import { Users, UtensilsCrossed, Ticket } from "lucide-react";

type ParallaxCardStackProps = Record<string, never>;

export function ParallaxCardStack({}: ParallaxCardStackProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const MAX_OFFSET = 90; // px — hard cap

    const onScroll = () => {
      const mq = window.matchMedia("(max-width: 768px)");
      const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
      if (mq.matches || rm.matches) {
        el.style.transform = "";
        return;
      }
      const raw = window.scrollY * 0.35;
      const capped = Math.min(raw, MAX_OFFSET);
      el.style.transform = `translateY(${capped}px) rotate(-2deg)`;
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
  }, []);

  return (
    <div
      ref={ref}
      data-parallax="true"
      className="relative mx-auto h-[300px] w-70 -rotate-2 md:h-90 md:w-[320px]"
    >
      <div className="absolute z-1 w-60 rounded-lg border-2 border-[#0F0F0F] bg-(--l-green) p-5 shadow-[4px_4px_0_#0F0F0F] transform-[rotate(-6deg)_translate(-30px,20px)] md:w-70">
        <p className="text-lg font-bold text-[#0F0F0F]">
          <Users
            width={20}
            height={20}
            strokeWidth={2}
            className="mr-1.5 inline align-middle"
          />
          Weekend Trip
        </p>
        <div className="my-3 h-px bg-[rgba(15,15,15,0.15)]" />
        <p className="font-bold text-[#0F0F0F]">₺840,000 total</p>
        <p className="text-sm text-[#0F0F0F] opacity-70">6 people</p>
      </div>

      <div className="absolute z-2 w-60 rounded-lg border-2 border-[#0F0F0F] bg-(--l-blue) p-5 shadow-[4px_4px_0_#0F0F0F] transform-[rotate(3deg)_translate(10px,0px)] md:w-70">
        <p className="text-lg font-bold text-[#0F0F0F]">
          <UtensilsCrossed
            width={20}
            height={20}
            strokeWidth={2}
            className="mr-1.5 inline align-middle"
          />
          Pizza Night
        </p>
        <div className="my-3 h-px bg-[rgba(15,15,15,0.15)]" />
        <p className="font-bold text-[#0F0F0F]">₺240,000</p>
        <p className="text-sm font-semibold text-[#EF4444]">You owe: ₺80,000</p>
      </div>

      <div className="absolute z-3 w-60 rounded-lg border-2 border-[#0F0F0F] bg-bg p-5 shadow-[6px_6px_0_#0F0F0F] transform-[rotate(-1deg)_translate(-10px,-20px)] md:w-70">
        <p className="text-lg font-bold text-[#0F0F0F]">
          <Ticket
            width={20}
            height={20}
            strokeWidth={2}
            className="mr-1.5 inline align-middle"
          />
          Movie Tickets
        </p>
        <div className="my-3 h-px bg-[rgba(15,15,15,0.15)]" />
        <p className="font-bold text-[#0F0F0F]">₺120,000</p>
        <p className="text-sm font-semibold text-[#16A34A]">
          You&apos;re owed: ₺60,000
        </p>
        <button
          type="button"
          className="mt-3 rounded-lg border-2 border-[#0F0F0F] bg-[#FFD600] px-3 py-1 text-sm font-bold text-[#0F0F0F] shadow-[2px_2px_0_#0F0F0F]"
        >
          Settle Up
        </button>
      </div>
    </div>
  );
}
