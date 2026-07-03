"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type NavbarProps = Record<string, never>;

const NAV_LINKS = [
  { label: "Discover", href: "#discover" },
  { label: "Features", href: "#features" },
];

export function Navbar({}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`sticky top-0 z-100 h-14 border-b-2 border-[#0F0F0F] px-4 transition-colors duration-150 md:h-16 md:px-6 ${
          scrolled ? "bg-[rgb(255,214,0)]" : "bg-bg"
        }`}
      >
        <div className="mx-auto flex h-full max-w-6xl px-4 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <img
              src="/icons/icon-192.png"
              alt="SplitMate"
              className="h-15 w-15 rounded-lg"
            />
            <span className="font-display text-xl font-bold text-[#0F0F0F]">
              SplitMate
            </span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link, i) => (
              <span key={link.href} className="flex items-center gap-6">
                <a
                  href={link.href}
                  className="text-[15px] font-semibold text-ink/65 decoration-2 hover:text-ink hover:border-b-2 hover:border-[#0F0F0F]"
                >
                  {link.label}
                </a>
                {i < NAV_LINKS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mx-1 inline-block h-4.5 w-px bg-[#0F0F0F] opacity-25 align-middle"
                  />
                )}
              </span>
            ))}
            <a
              href="/login"
              className="rounded-lg border-2 border-[#0F0F0F] bg-[#ffb3d9] px-5 py-2 font-bold text-ink shadow-[3px_3px_0_rgba(0,0,0)] transition-transform duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_rgba(0,0,0,0.4)]"
            >
              Open App →
            </a>
          </div>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 md:hidden"
            onClick={() => setMenuOpen(true)}
          >
            <span className="block h-0.5 w-6 bg-[#0F0F0F]" />
            <span className="block h-0.5 w-6 bg-[#0F0F0F]" />
            <span className="block h-0.5 w-6 bg-[#0F0F0F]" />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-200 flex flex-col bg-[#FFD600] md:hidden">
          <div className="flex h-14 items-center justify-end px-4">
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMenu}
              className="font-display text-[32px] font-bold leading-none text-[#0F0F0F]"
            >
              ×
            </button>
          </div>
          <div className="flex flex-1 flex-col items-start justify-center gap-8 px-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="font-display text-[32px] font-bold text-[#0F0F0F]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/login"
              onClick={closeMenu}
              className="font-display text-[32px] font-bold text-[#0F0F0F]"
            >
              Open App →
            </a>
          </div>
        </div>
      )}
    </>
  );
}
